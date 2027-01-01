import fs from "node:fs";
import path from "node:path";

const DEFAULT_MSYS2_GPP = "C:\\msys64\\ucrt64\\bin\\g++.exe";
const LINUX_CANDIDATES = ["/usr/bin/g++", "/usr/local/bin/g++"];

export interface LocalCompilerInfo {
  path: string;
  label: "local-msys2" | "local-g++";
}

function findInPath(binaryName: string): string | null {
  const pathEnv = process.env.PATH || "";
  for (const dir of pathEnv.split(path.delimiter)) {
    if (!dir) continue;
    const candidate = path.join(dir, binaryName);
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // ignore unreadable PATH entries
    }
  }
  return null;
}

export function detectLocalCompiler(): LocalCompilerInfo | null {
  // Never run local binaries on serverless platforms (e.g. Vercel) or when explicitly disabled
  if (process.env.VERCEL || process.env.ENABLE_LOCAL_COMPILER === "false") {
    return null;
  }

  // 1. Explicit env override takes top priority
  const configured = process.env.LOCAL_CPP_COMPILER_PATH?.trim();
  if (configured) {
    try {
      if (fs.existsSync(configured)) {
        return {
          path: configured,
          label: process.platform === "win32" && configured.toLowerCase().includes("msys64")
            ? "local-msys2"
            : "local-g++",
        };
      }
    } catch {
      // fall through to platform defaults
    }
  }

  // 2. Windows: prefer MSYS2 UCRT64 g++, then g++.exe on PATH
  if (process.platform === "win32") {
    try {
      if (fs.existsSync(DEFAULT_MSYS2_GPP)) {
        return { path: DEFAULT_MSYS2_GPP, label: "local-msys2" };
      }
    } catch {
      // ignore
    }
    const winPathGpp = findInPath("g++.exe");
    if (winPathGpp) {
      return { path: winPathGpp, label: "local-g++" };
    }
    return null;
  }

  // 3. Linux / Docker / macOS: check standard g++ paths, then PATH
  for (const candidate of LINUX_CANDIDATES) {
    try {
      if (fs.existsSync(candidate)) {
        return { path: candidate, label: "local-g++" };
      }
    } catch {
      // ignore
    }
  }
  const unixPathGpp = findInPath("g++");
  if (unixPathGpp) {
    return { path: unixPathGpp, label: "local-g++" };
  }

  return null;
}
