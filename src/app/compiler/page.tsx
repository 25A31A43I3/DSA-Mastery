"use client";

import { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Play,
  Plus,
  RotateCcw,
  Save,
  ServerCrash,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { getProblemById } from "@/data/problems";
import { cn } from "@/lib/utils";
import type { CppStandard } from "@/types/dsa";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center bg-[#0b1020] text-sm text-slate-400">
      Loading Monaco C++ Editor...
    </div>
  ),
});

const DEFAULT_TEMPLATE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) {
        cout << "Hello from DSA Mastery C++ Compiler!\\n";
        return 0;
    }

    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        sum += x;
    }
    cout << "Sum = " << sum << "\\n";
    return 0;
}`;

interface EditorTab {
  id: string;
  name: string;
  code: string;
}

interface SingleResult {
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

function CompilerContent() {
  const searchParams = useSearchParams();
  const problemId = searchParams.get("problem");
  const codeParam = searchParams.get("code");
  const linkedProblem = problemId ? getProblemById(problemId) : undefined;

  const { store, updateSettings, saveProblemCodeDraft, recordCompilerRun, pushToast } = useApp();

  const [tabs, setTabs] = useState<EditorTab[]>(() => {
    const initialCode =
      codeParam ||
      (linkedProblem
        ? store.problemAttempts[linkedProblem.id]?.lastCodeCpp || linkedProblem.starterCodeCpp
        : DEFAULT_TEMPLATE);
    return [{ id: "tab-1", name: linkedProblem ? `lc_${linkedProblem.leetcodeNumber}.cpp` : "main.cpp", code: initialCode }];
  });
  const [activeTabId, setActiveTabId] = useState("tab-1");
  const [standard, setStandard] = useState<CppStandard>(store.settings.cppStandard);
  const [fontSize, setFontSize] = useState(store.settings.editorFontSize);
  const [fullscreen, setFullscreen] = useState(false);
  const [stdin, setStdin] = useState("4\n10 20 30 40");
  const [mode, setMode] = useState<"custom" | "tests">("custom");
  const [testCases, setTestCases] = useState([
    { input: "4\n10 20 30 40", expectedOutput: "Sum = 100" },
    { input: "3\n5 -2 7", expectedOutput: "Sum = 10" },
  ]);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<SingleResult | null>(null);
  const [testResults, setTestResults] = useState<SingleResult[] | null>(null);
  const [serviceError, setServiceError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [health, setHealth] = useState<{ available: boolean; provider: string } | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setHealth(d?.services?.compiler ?? null))
      .catch(() => setHealth(null));
  }, []);

  // Sync editor when navigating between ?problem= / ?code= links, or restore saved local draft
  useEffect(() => {
    if (codeParam) {
      setTabs([{ id: "tab-1", name: "example.cpp", code: codeParam }]);
      setActiveTabId("tab-1");
      return;
    }
    if (linkedProblem) {
      const saved =
        store.problemAttempts[linkedProblem.id]?.lastCodeCpp || linkedProblem.starterCodeCpp;
      setTabs([{ id: "tab-1", name: `lc_${linkedProblem.leetcodeNumber}.cpp`, code: saved }]);
      setActiveTabId("tab-1");
      return;
    }
    try {
      const draft = window.localStorage.getItem("dsa_mastery_compiler_draft");
      if (draft && draft.trim()) {
        setTabs([{ id: "tab-1", name: "main.cpp", code: draft }]);
        setActiveTabId("tab-1");
      }
    } catch {
      // ignore storage restrictions
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problemId, codeParam]);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const updateActiveCode = (newCode: string) => {
    setTabs((prev) => prev.map((t) => (t.id === activeTab.id ? { ...t, code: newCode } : t)));
  };

  const handleRun = async (runMode: "custom" | "tests") => {
    setRunning(true);
    setServiceError(null);
    setOutput(null);
    setTestResults(null);
    try {
      const payload =
        runMode === "tests"
          ? { sourceCode: activeTab.code, standard, testCases }
          : { sourceCode: activeTab.code, standard, stdin };

      const res = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setServiceError(data.message || data.error || "Compiler service unavailable.");
        return;
      }

      if (data.mode === "test_cases") {
        setTestResults(data.results || []);
      } else {
        setOutput(data.result);
      }
      recordCompilerRun(3);
    } catch (err) {
      setServiceError(err instanceof Error ? err.message : "Network error reaching compiler API.");
    } finally {
      setRunning(false);
    }
  };

  const handleSaveDraft = () => {
    if (linkedProblem) {
      saveProblemCodeDraft(linkedProblem.id, activeTab.code);
    } else {
      window.localStorage.setItem("dsa_mastery_compiler_draft", activeTab.code);
    }
    pushToast("Draft saved!", linkedProblem ? `Saved for LC #${linkedProblem.leetcodeNumber}` : "Saved locally");
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("space-y-4", fullscreen && "fixed inset-0 z-50 overflow-auto bg-[var(--bg-app)] p-4")}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {linkedProblem
              ? `C++ Studio — LC #${linkedProblem.leetcodeNumber}: ${linkedProblem.title}`
              : "Online C++ Compiler"}
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Monaco Editor • Secure server-side execution via Local MSYS2 g++ / Judge0 / Piston
            {health && (
              <span className={cn("ml-2 font-semibold", health.available ? "text-emerald-500" : "text-amber-500")}>
                ({health.available ? `Connected: ${health.provider}` : "Service not configured yet"})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={standard}
            onChange={(e) => {
              const s = e.target.value as CppStandard;
              setStandard(s);
              updateSettings({ cppStandard: s });
            }}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold"
          >
            <option value="cpp17">C++17</option>
            <option value="cpp20">C++20</option>
          </select>

          <select
            value={fontSize}
            onChange={(e) => {
              const fs = Number(e.target.value);
              setFontSize(fs);
              updateSettings({ editorFontSize: fs });
            }}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold"
          >
            {[12, 13, 14, 15, 16, 18, 20].map((s) => (
              <option key={s} value={s}>{s}px</option>
            ))}
          </select>

          <button
            onClick={() => setFullscreen((v) => !v)}
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 hover:bg-[var(--bg-surface-muted)]"
            title="Toggle full-screen"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {health && !health.available && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-5 text-amber-800 dark:text-amber-200">
          <ServerCrash className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <strong>Compiler execution service not configured yet.</strong> Your Monaco editor, drafts, and starter templates work fully right now. To compile and execute C++ safely, add{" "}
            <code className="rounded bg-black/10 px-1 py-0.5 font-mono">JUDGE0_API_URL</code> +{" "}
            <code className="rounded bg-black/10 px-1 py-0.5 font-mono">JUDGE0_API_KEY</code> (or{" "}
            <code className="rounded bg-black/10 px-1 py-0.5 font-mono">COMPILER_PROVIDER=piston</code>) to{" "}
            <code className="rounded bg-black/10 px-1 py-0.5 font-mono">.env.local</code>.
          </div>
        </div>
      )}

      {/* Action Toolbar & Tabs */}
      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2">
          {/* Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <div
                key={t.id}
                onClick={() => setActiveTabId(t.id)}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition",
                  t.id === activeTab.id
                    ? "bg-[var(--bg-surface)] font-semibold shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>{t.name}</span>
                {tabs.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const next = tabs.filter((x) => x.id !== t.id);
                      setTabs(next);
                      if (activeTabId === t.id) setActiveTabId(next[0].id);
                    }}
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => {
                const nid = `tab-${Date.now()}`;
                setTabs((p) => [...p, { id: nid, name: `scratch_${p.length + 1}.cpp`, code: DEFAULT_TEMPLATE }]);
                setActiveTabId(nid);
              }}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
              title="New tab"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium hover:opacity-80"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              Copy
            </button>
            <button
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium hover:opacity-80"
            >
              <Save className="h-3.5 w-3.5" /> Save Draft
            </button>
            <button
              onClick={() => updateActiveCode(linkedProblem ? linkedProblem.starterCodeCpp : DEFAULT_TEMPLATE)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium hover:opacity-80"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Starter
            </button>
            <button
              disabled={running}
              onClick={() => handleRun("custom")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              {running ? "Running..." : "Run Code"}
            </button>
            <button
              disabled={running}
              onClick={() => {
                setMode("tests");
                handleRun("tests");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5" /> Test Cases
            </button>
          </div>
        </div>

        {/* Monaco Code Surface */}
        <div className="h-[460px] w-full">
          <MonacoEditor
            height="100%"
            language="cpp"
            theme={store.settings.theme === "dark" ? "vs-dark" : "light"}
            value={activeTab.code}
            onChange={(val) => updateActiveCode(val ?? "")}
            options={{
              fontSize,
              fontFamily: "JetBrains Mono, ui-monospace, monospace",
              minimap: { enabled: false },
              automaticLayout: true,
              autoIndent: "full",
              lineNumbers: "on",
              tabSize: 4,
              scrollBeyondLastLine: false,
              wordWrap: "on",
            }}
          />
        </div>
      </div>

      {/* Input / Output Split */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card-surface rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex gap-1.5 rounded-lg bg-[var(--bg-surface-muted)] p-1 text-xs">
              <button
                onClick={() => setMode("custom")}
                className={cn("rounded-md px-3 py-1 font-semibold", mode === "custom" && "bg-[var(--bg-surface)] shadow-sm")}
              >
                Custom Input
              </button>
              <button
                onClick={() => setMode("tests")}
                className={cn("rounded-md px-3 py-1 font-semibold", mode === "tests" && "bg-[var(--bg-surface)] shadow-sm")}
              >
                Multiple Test Cases ({testCases.length})
              </button>
            </div>
            {mode === "tests" && (
              <button
                onClick={() => setTestCases((p) => [...p, { input: "", expectedOutput: "" }])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-500 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Case
              </button>
            )}
          </div>

          {mode === "custom" ? (
            <textarea
              rows={7}
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              placeholder="Enter custom stdin here..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 font-mono text-xs outline-none focus:border-indigo-500"
            />
          ) : (
            <div className="max-h-64 space-y-2.5 overflow-y-auto">
              {testCases.map((tc, i) => (
                <div key={i} className="card-muted rounded-xl p-3 text-xs">
                  <div className="mb-1.5 flex items-center justify-between font-semibold">
                    <span>Case #{i + 1}</span>
                    {testCases.length > 1 && (
                      <button
                        onClick={() => setTestCases((p) => p.filter((_, idx) => idx !== i))}
                        className="text-[var(--text-muted)] hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <textarea
                      rows={2}
                      value={tc.input}
                      onChange={(e) =>
                        setTestCases((p) => p.map((x, idx) => (idx === i ? { ...x, input: e.target.value } : x)))
                      }
                      placeholder="stdin"
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 font-mono outline-none"
                    />
                    <textarea
                      rows={2}
                      value={tc.expectedOutput}
                      onChange={(e) =>
                        setTestCases((p) =>
                          p.map((x, idx) => (idx === i ? { ...x, expectedOutput: e.target.value } : x))
                        )
                      }
                      placeholder="Expected stdout"
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 font-mono outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Execution Output Panel */}
        <div className="card-surface rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold">Execution Output</h2>
            {output && (
              <div className="flex items-center gap-2 text-[11px] font-semibold">
                <span className={output.status === "Accepted" ? "text-emerald-500" : "text-rose-500"}>
                  {output.status}
                </span>
                {output.time && <span className="text-[var(--text-muted)]">{output.time}s</span>}
                {output.memory && <span className="text-[var(--text-muted)]">{Math.round(output.memory / 1024)} MB</span>}
              </div>
            )}
          </div>

          {serviceError && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs leading-5 text-rose-600 dark:text-rose-300">
              {serviceError}
            </div>
          )}

          {!serviceError && !output && !testResults && (
            <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] text-xs text-[var(--text-muted)]">
              Click &ldquo;Run Code&rdquo; or &ldquo;Test Cases&rdquo; to execute your C++ program.
            </div>
          )}

          {output && (
            <div className="space-y-2 font-mono text-xs">
              {output.compileOutput && (
                <div
                  className={cn(
                    "rounded-xl p-3",
                    output.status === "Compilation Error"
                      ? "bg-rose-950/60 text-rose-200"
                      : "bg-amber-950/40 text-amber-200"
                  )}
                >
                  <div
                    className={cn(
                      "mb-1 font-sans text-[10px] font-bold uppercase",
                      output.status === "Compilation Error" ? "text-rose-400" : "text-amber-400"
                    )}
                  >
                    {output.status === "Compilation Error" ? "Compilation Error" : "Compiler Warnings"}
                  </div>
                  <pre className="whitespace-pre-wrap">{output.compileOutput}</pre>
                </div>
              )}
              {output.stderr && (
                <div className="rounded-xl bg-amber-950/50 p-3 text-amber-200">
                  <div className="mb-1 font-sans text-[10px] font-bold uppercase text-amber-400">Standard Error</div>
                  <pre className="whitespace-pre-wrap">{output.stderr}</pre>
                </div>
              )}
              <div className="rounded-xl bg-[#0b1020] p-3 text-emerald-300">
                <div className="mb-1 font-sans text-[10px] font-bold uppercase text-slate-400">Standard Output</div>
                <pre className="whitespace-pre-wrap">{output.stdout || "(empty output)"}</pre>
              </div>
            </div>
          )}

          {testResults && (
            <div className="max-h-64 space-y-2 overflow-y-auto text-xs">
              {testResults.map((res, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-xl border p-3 font-mono",
                    res.passed
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-rose-500/40 bg-rose-500/10"
                  )}
                >
                  <div className="mb-1 flex items-center justify-between font-sans font-bold">
                    <span>Test Case #{i + 1}</span>
                    <span className={res.passed ? "text-emerald-500" : "text-rose-500"}>
                      {res.passed ? "PASSED" : res.status}
                    </span>
                  </div>
                  {res.compileOutput && <pre className="whitespace-pre-wrap text-[11px]">{res.compileOutput}</pre>}
                  {!res.compileOutput && (
                    <div className="space-y-0.5 text-[11px]">
                      <div>Got: {res.stdout.trim() || "(empty)"}</div>
                      {res.expectedOutput !== undefined && <div>Expected: {res.expectedOutput.trim()}</div>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CompilerPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--text-muted)]">Loading C++ Compiler...</div>}>
      <CompilerContent />
    </Suspense>
  );
}
