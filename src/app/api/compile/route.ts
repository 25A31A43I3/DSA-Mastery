import { NextRequest, NextResponse } from "next/server";
import { spawn } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { z } from "zod";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export const runtime = "nodejs";

const DEFAULT_MSYS2_GPP = "C:\\msys64\\ucrt64\\bin\\g++.exe";
const MAX_OUTPUT_BYTES = 1024 * 1024; // 1 MB safety cap

const TestCaseSchema = z.object({
  input: z.string().max(16384),
  expectedOutput: z.string().max(16384).optional(),
});

const CompileRequestSchema = z.object({
  sourceCode: z
    .string()
    .min(1, "Source code is required")
    .max(65536, "Source code exceeds 64 KB limit"),
  standard: z.enum(["cpp17", "cpp20"]).default("cpp17"),
  stdin: z.string().max(32768).default(""),
  testCases: z.array(TestCaseSchema).max(10).optional(),
});

interface ExecutionResult {
  status: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  time?: string | null;
  memory?: number | null;
  passed?: boolean;
  provider: string;
  input?: string;
  expectedOutput?: string;
}

function normalizeOutput(val: string): string {
  return val.replace(/\r\n/g, "\n").trimEnd();
}

function getLocalCompilerPath(): string | null {
  // Never run arbitrary local binaries on hosted serverless platforms (e.g. Vercel)
  if (process.env.VERCEL || process.env.ENABLE_LOCAL_COMPILER === "false") {
    return null;
  }
  const configured = process.env.LOCAL_CPP_COMPILER_PATH?.trim() || DEFAULT_MSYS2_GPP;
  try {
    if (fs.existsSync(configured)) return configured;
  } catch {
    return null;
  }
  return null;
}

function getCompilerLimits() {
  return {
    timeoutMs: Math.min(20000, Math.max(2000, Number(process.env.COMPILER_TIMEOUT_MS || 12000))),
    cpuLimit: Math.min(10, Math.max(1, Number(process.env.COMPILER_CPU_TIME_LIMIT_SEC || 5))),
    memoryLimitKb: Math.min(524288, Math.max(65536, Number(process.env.COMPILER_MEMORY_LIMIT_KB || 262144))),
  };
}

function spawnWithLimits(
  command: string,
  args: string[],
  options: {
    cwd: string;
    stdin?: string;
    timeoutMs: number;
    env?: NodeJS.ProcessEnv;
  }
): Promise<{
  code: number | null;
  signal: NodeJS.Signals | null;
  stdout: string;
  stderr: string;
  timedOut: boolean;
  truncated: boolean;
  elapsedMs: number;
}> {
  return new Promise((resolve, reject) => {
    const start = performance.now();
    let stdout = "";
    let stderr = "";
    let stdoutBytes = 0;
    let stderrBytes = 0;
    let timedOut = false;
    let truncated = false;
    let settled = false;

    const child = spawn(command, args, {
      cwd: options.cwd,
      env: options.env,
      shell: false,
      windowsHide: true,
    });

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill("SIGKILL");
      } catch {
        // ignore if already exited
      }
    }, options.timeoutMs);

    child.stdout.on("data", (chunk: Buffer) => {
      if (stdoutBytes >= MAX_OUTPUT_BYTES) {
        truncated = true;
        return;
      }
      const remaining = MAX_OUTPUT_BYTES - stdoutBytes;
      const slice = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
      stdoutBytes += slice.length;
      stdout += slice.toString("utf8");
      if (chunk.length > remaining) {
        truncated = true;
        try {
          child.kill("SIGKILL");
        } catch {
          // ignore
        }
      }
    });

    child.stderr.on("data", (chunk: Buffer) => {
      if (stderrBytes >= MAX_OUTPUT_BYTES) {
        truncated = true;
        return;
      }
      const remaining = MAX_OUTPUT_BYTES - stderrBytes;
      const slice = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
      stderrBytes += slice.length;
      stderr += slice.toString("utf8");
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        reject(err);
      }
    });

    child.on("close", (code, signal) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        resolve({
          code,
          signal,
          stdout,
          stderr,
          timedOut,
          truncated,
          elapsedMs: Math.round(performance.now() - start),
        });
      }
    });

    if (options.stdin !== undefined) {
      child.stdin.on("error", () => {
        // Ignore EPIPE when program exits before consuming stdin
      });
      child.stdin.write(options.stdin);
      child.stdin.end();
    }
  });
}

async function runWithLocalGpp(
  gppPath: string,
  sourceCode: string,
  standard: "cpp17" | "cpp20",
  inputs: string[]
): Promise<ExecutionResult[]> {
  const { cpuLimit } = getCompilerLimits();
  const runTimeoutMs = Math.min(5000, cpuLimit * 1000); // strict 5-second max execution timeout
  const stdFlag = standard === "cpp20" ? "-std=c++20" : "-std=c++17";
  const binDir = path.dirname(gppPath);
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    PATH: `${binDir}${path.delimiter}${process.env.PATH || ""}`,
  };

  const tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), "dsa-mastery-cpp-"));
  const srcPath = path.join(tmpDir, "main.cpp");
  const exePath = path.join(tmpDir, process.platform === "win32" ? "main.exe" : "main");
  const providerLabel = `local-msys2 (${standard.toUpperCase()})`;

  try {
    await fsp.writeFile(srcPath, sourceCode, "utf8");

    // 1. Compile once using explicit argument array (no shell interpolation).
    //    Use -O0 for fast compilation (especially with <bits/stdc++.h> on Windows GCC).
    const compileTimeoutMs = 30000;
    const compileRes = await spawnWithLimits(
      gppPath,
      [stdFlag, "-O0", "-Wall", "-Wextra", srcPath, "-o", exePath],
      {
        cwd: tmpDir,
        timeoutMs: compileTimeoutMs,
        env: childEnv,
      }
    );

    if (compileRes.timedOut) {
      return [
        {
          status: "Compilation Timeout",
          stdout: "",
          stderr: "",
          compileOutput: "Compilation exceeded the 30-second limit.",
          provider: providerLabel,
        },
      ];
    }

    if (compileRes.code !== 0) {
      return [
        {
          status: "Compilation Error",
          stdout: "",
          stderr: "",
          compileOutput: compileRes.stderr || compileRes.stdout || "Compilation failed.",
          provider: providerLabel,
        },
      ];
    }

    // 2. Run compiled executable for each stdin input
    const results: ExecutionResult[] = [];
    for (const stdin of inputs) {
      const runRes = await spawnWithLimits(exePath, [], {
        cwd: tmpDir,
        stdin,
        timeoutMs: runTimeoutMs,
        env: childEnv,
      });

      if (runRes.timedOut) {
        results.push({
          status: "Time Limit Exceeded",
          stdout: runRes.stdout,
          stderr:
            (runRes.stderr ? `${runRes.stderr}\n` : "") +
            `Program exceeded the ${runTimeoutMs / 1000}-second execution timeout and was stopped.`,
          compileOutput: compileRes.stderr, // include any compiler warnings
          time: (runRes.elapsedMs / 1000).toFixed(3),
          memory: null,
          provider: providerLabel,
        });
        continue;
      }

      if (runRes.truncated) {
        results.push({
          status: "Output Limit Exceeded",
          stdout: `${runRes.stdout}\n[Output truncated at 1 MB limit]`,
          stderr: runRes.stderr,
          compileOutput: compileRes.stderr,
          time: (runRes.elapsedMs / 1000).toFixed(3),
          memory: null,
          provider: providerLabel,
        });
        continue;
      }

      const status = runRes.code === 0 ? "Accepted" : "Runtime Error";
      results.push({
        status,
        stdout: runRes.stdout,
        stderr:
          runRes.stderr ||
          (runRes.code !== 0 ? `Process exited with code ${runRes.code ?? "unknown"}.` : ""),
        compileOutput: compileRes.stderr, // surface helpful -Wall warnings if any
        time: (runRes.elapsedMs / 1000).toFixed(3),
        memory: null,
        provider: providerLabel,
      });
    }

    return results;
  } finally {
    await fsp.rm(tmpDir, { recursive: true, force: true }).catch(() => {
      // Ignore transient Windows file-lock cleanup delays
    });
  }
}

async function runWithJudge0(
  sourceCode: string,
  standard: "cpp17" | "cpp20",
  stdin: string
): Promise<ExecutionResult> {
  const apiUrl = (process.env.JUDGE0_API_URL || "").replace(/\/$/, "");
  const apiKey = process.env.JUDGE0_API_KEY || "";
  const apiHost = process.env.JUDGE0_API_HOST || "";
  const langId = Number(
    standard === "cpp20"
      ? process.env.JUDGE0_CPP20_LANGUAGE_ID || process.env.JUDGE0_CPP17_LANGUAGE_ID || 54
      : process.env.JUDGE0_CPP17_LANGUAGE_ID || 54
  );
  const { timeoutMs, cpuLimit, memoryLimitKb } = getCompilerLimits();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (apiKey && !apiKey.includes("your-rapidapi")) {
    headers["X-RapidAPI-Key"] = apiKey;
    if (apiHost) headers["X-RapidAPI-Host"] = apiHost;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${apiUrl}/submissions?base64_encoded=false&wait=true`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: langId,
        stdin,
        cpu_time_limit: cpuLimit,
        memory_limit: memoryLimitKb,
      }),
      signal: controller.signal,
    });

    if (res.status === 401 || res.status === 403) {
      throw new Error("AUTH_ERROR: Judge0 rejected your API key. Check JUDGE0_API_KEY and JUDGE0_API_HOST in .env.local.");
    }
    if (res.status === 429) {
      throw new Error("RATE_LIMIT: Judge0 rate limit reached. Wait a moment or check your RapidAPI quota.");
    }
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Judge0 returned HTTP ${res.status}: ${errText.slice(0, 300)}`);
    }

    const data = await res.json();
    return {
      status: data?.status?.description || "Completed",
      stdout: data?.stdout || "",
      stderr: data?.stderr || data?.message || "",
      compileOutput: data?.compile_output || "",
      time: data?.time ?? null,
      memory: data?.memory ?? null,
      provider: "judge0",
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runWithPiston(
  sourceCode: string,
  standard: "cpp17" | "cpp20",
  stdin: string
): Promise<ExecutionResult> {
  const baseUrl = (process.env.PISTON_API_URL || "").replace(/\/$/, "");
  const { timeoutMs, cpuLimit, memoryLimitKb } = getCompilerLimits();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${baseUrl}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: "c++",
        version: "*",
        files: [{ name: "main.cpp", content: sourceCode }],
        stdin,
        compile_timeout: Math.min(timeoutMs, 10000),
        run_timeout: cpuLimit * 1000,
        run_memory_limit: memoryLimitKb * 1024,
      }),
      signal: controller.signal,
    });

    if (res.status === 401 || res.status === 403) {
      throw new Error("AUTH_ERROR: Piston endpoint rejected access. Verify PISTON_API_URL in .env.local.");
    }
    if (res.status === 429) {
      throw new Error("RATE_LIMIT: Piston rate limit reached. Wait a moment and try again.");
    }
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Piston returned HTTP ${res.status}: ${errText.slice(0, 300)}`);
    }

    const data = await res.json();
    const compileStderr = data?.compile?.stderr || data?.compile?.output || "";
    const compileFailed = typeof data?.compile?.code === "number" && data.compile.code !== 0;

    if (compileFailed) {
      return {
        status: "Compilation Error",
        stdout: "",
        stderr: "",
        compileOutput: compileStderr,
        provider: `piston (${standard})`,
      };
    }

    const run = data?.run || {};
    const status =
      run.signal === "SIGKILL"
        ? "Time Limit Exceeded"
        : run.code === 0
        ? "Accepted"
        : "Runtime Error";

    return {
      status,
      stdout: run.stdout || "",
      stderr: run.stderr || "",
      compileOutput: "",
      time: typeof run.wall_time === "number" ? String((run.wall_time / 1000).toFixed(3)) : null,
      memory: typeof run.memory === "number" ? Math.round(run.memory / 1024) : null,
      provider: `piston (${standard})`,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest) {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = CompileRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { sourceCode, standard, stdin, testCases } = parsed.data;

  const preferred = (process.env.COMPILER_PROVIDER || "auto").toLowerCase();
  const localGppPath = getLocalCompilerPath();
  const judge0Ready = Boolean(
    process.env.JUDGE0_API_URL &&
      !process.env.JUDGE0_API_URL.includes("your-") &&
      (process.env.JUDGE0_API_KEY
        ? !process.env.JUDGE0_API_KEY.includes("your-rapidapi")
        : !process.env.JUDGE0_API_URL.includes("rapidapi.com"))
  );
  const pistonReady = Boolean(
    process.env.PISTON_API_URL &&
      process.env.PISTON_API_URL.startsWith("http") &&
      !process.env.PISTON_API_URL.includes("your-")
  );

  // Pick backend: honor explicit preference, otherwise prefer local MSYS2 g++ -> Judge0 -> Piston
  const activeBackend: "local" | "judge0" | "piston" | null =
    preferred === "local" && localGppPath
      ? "local"
      : preferred === "judge0" && judge0Ready
      ? "judge0"
      : preferred === "piston" && pistonReady
      ? "piston"
      : localGppPath
      ? "local"
      : judge0Ready
      ? "judge0"
      : pistonReady
      ? "piston"
      : null;

  if (!activeBackend) {
    return NextResponse.json(
      {
        error: "Compiler service is not configured yet.",
        code: "COMPILER_UNCONFIGURED",
        message:
          "Install MSYS2 g++ at C:\\msys64\\ucrt64\\bin\\g++.exe (or set LOCAL_CPP_COMPILER_PATH / JUDGE0_API_URL / PISTON_API_URL in .env.local).",
      },
      { status: 503 }
    );
  }

  try {
    // Local MSYS2 g++ path: compiles once and executes all requested stdin inputs
    if (activeBackend === "local" && localGppPath) {
      if (testCases && testCases.length > 0) {
        const rawResults = await runWithLocalGpp(
          localGppPath,
          sourceCode,
          standard,
          testCases.map((tc) => tc.input)
        );
        const results = rawResults.map((res, idx) => {
          const tc = testCases[idx];
          const passed =
            tc && typeof tc.expectedOutput === "string"
              ? res.status === "Accepted" &&
                normalizeOutput(res.stdout) === normalizeOutput(tc.expectedOutput)
              : undefined;
          return {
            ...res,
            input: tc?.input,
            expectedOutput: tc?.expectedOutput,
            passed,
          };
        });
        return NextResponse.json({ mode: "test_cases", results });
      }

      const [result] = await runWithLocalGpp(localGppPath, sourceCode, standard, [stdin]);
      return NextResponse.json({ mode: "single", result });
    }

    const executeSingle = async (input: string): Promise<ExecutionResult> => {
      if (activeBackend === "judge0") return runWithJudge0(sourceCode, standard, input);
      return runWithPiston(sourceCode, standard, input);
    };

    if (testCases && testCases.length > 0) {
      const results: ExecutionResult[] = [];
      for (const tc of testCases) {
        const res = await executeSingle(tc.input);
        const passed =
          typeof tc.expectedOutput === "string"
            ? res.status === "Accepted" &&
              normalizeOutput(res.stdout) === normalizeOutput(tc.expectedOutput)
            : undefined;
        results.push({ ...res, input: tc.input, expectedOutput: tc.expectedOutput, passed });
        if (res.status === "Compilation Error") break;
      }
      return NextResponse.json({ mode: "test_cases", results });
    }

    const result = await executeSingle(stdin);
    return NextResponse.json({ mode: "single", result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown execution error";

    if (
      activeBackend === "local" &&
      (message.includes("UNKNOWN") || message.includes("EACCES") || message.includes("EPERM"))
    ) {
      return NextResponse.json(
        {
          error: "Windows Application Control blocked the compiled executable.",
          code: "LOCAL_EXECUTION_BLOCKED",
          message:
            "MSYS2 g++ compiled your code, but Windows Smart App Control / Application Control policy blocked running the newly generated unsigned main.exe. Review Windows Security → App & browser control → Smart App Control, or configure Judge0/Piston in .env.local for remote sandboxed execution.",
        },
        { status: 403 }
      );
    }

    if (message.startsWith("AUTH_ERROR:")) {
      return NextResponse.json(
        { error: "Compiler authentication failed.", code: "AUTH_ERROR", message },
        { status: 401 }
      );
    }

    if (message.startsWith("RATE_LIMIT:")) {
      return NextResponse.json(
        { error: "Compiler rate limit exceeded.", code: "RATE_LIMIT", message },
        { status: 429 }
      );
    }

    if (message.includes("aborted")) {
      return NextResponse.json(
        {
          error: "Execution timed out.",
          code: "TIMEOUT",
          message: "The compiler execution service did not respond within the configured time limit.",
        },
        { status: 504 }
      );
    }

    return NextResponse.json(
      { error: "Compiler service unavailable.", code: "UPSTREAM_ERROR", message },
      { status: 502 }
    );
  }
}
