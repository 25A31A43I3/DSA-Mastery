"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookmarkPlus,
  Bot,
  Bug,
  GraduationCap,
  Lightbulb,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { PATTERN_META } from "@/data/catalog-meta";
import { cn } from "@/lib/utils";
import type { AiConversationRecord, AiMessageRecord, AiTutorMode, LanguagePref } from "@/types/dsa";

const QUICK_PROMPTS = [
  "Explain this pattern in simple English and simple Telugu with a tiny example.",
  "Give me Hint #1 without revealing the solution code.",
  "Walk through a step-by-step dry-run iteration table.",
  "Compare Time and Space complexity of Brute Force vs Optimized approach.",
];

function AiTutorContent() {
  const searchParams = useSearchParams();
  const {
    store,
    upsertAiConversation,
    deleteAiConversation,
    markAiMessageSaved,
    addNote,
    pushToast,
  } = useApp();

  const [activeConvId, setActiveConvId] = useState<string | null>(
    store.aiConversations[0]?.id ?? null
  );
  const [mode, setMode] = useState<AiTutorMode>(
    (searchParams.get("mode") as AiTutorMode) || store.settings.aiDefaultMode || "hint"
  );
  const [language, setLanguage] = useState<LanguagePref>("bilingual");
  const [contextPattern, setContextPattern] = useState(searchParams.get("pattern") || "");
  const [contextProblem, setContextProblem] = useState(searchParams.get("problem") || "");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiStatus, setAiStatus] = useState<{ available: boolean; model: string; provider: string } | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setAiStatus(d?.services?.aiTutor ?? null))
      .catch(() => setAiStatus(null));
  }, []);

  const activeConv = store.aiConversations.find((c) => c.id === activeConvId) ?? null;

  const startNewChat = () => {
    setActiveConvId(null);
    setError(null);
    setPrompt("");
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? prompt).trim();
    if (!text || loading) return;
    setError(null);
    setPrompt("");

    const now = new Date().toISOString();
    const userMsg: AiMessageRecord = {
      id: `msg_${Date.now()}_u`,
      role: "user",
      content: text,
      createdAt: now,
    };

    const convId = activeConv?.id ?? `conv_${Date.now()}`;
    const updatedMessages = [...(activeConv?.messages ?? []), userMsg];

    const draftConv: AiConversationRecord = {
      id: convId,
      title: activeConv?.title ?? text.slice(0, 42),
      mode,
      language,
      contextPatternSlug: contextPattern || undefined,
      contextProblemId: contextProblem || undefined,
      messages: updatedMessages,
      createdAt: activeConv?.createdAt ?? now,
      updatedAt: now,
    };

    upsertAiConversation(draftConv);
    setActiveConvId(convId);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          mode,
          language,
          model:
            store.settings.aiPreferredModel?.trim() &&
            store.settings.aiPreferredModel.trim() !== "gemini-2.5-flash"
              ? store.settings.aiPreferredModel.trim()
              : undefined,
          contextPattern: contextPattern || undefined,
          contextProblem: contextProblem || undefined,
          codeSnippet: codeSnippet.trim() || undefined,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || "AI Tutor unavailable.");
        return;
      }

      const assistantMsg: AiMessageRecord = {
        id: `msg_${Date.now()}_a`,
        role: "assistant",
        content: data.reply,
        createdAt: new Date().toISOString(),
      };

      upsertAiConversation({
        ...draftConv,
        messages: [...updatedMessages, assistantMsg],
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error reaching AI Tutor API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <Bot className="h-6 w-6 text-indigo-500" /> AI DSA Tutor
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Bilingual C++ mentor with Learn, Hint (no spoilers!), and Debug modes.
            {aiStatus && (
              <span className={cn("ml-2 font-semibold", aiStatus.available ? "text-emerald-500" : "text-amber-500")}>
                ({aiStatus.available ? `${aiStatus.provider}: ${aiStatus.model}` : "API key not configured"})
              </span>
            )}
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
          {([
            { id: "learn", label: "Learn Mode", icon: GraduationCap },
            { id: "hint", label: "Hint Mode", icon: Lightbulb },
            { id: "debug", label: "Debug Mode", icon: Bug },
          ] as const).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition",
                mode === id ? "bg-indigo-600 text-white" : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>

      {aiStatus && !aiStatus.available && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-5 text-amber-800 dark:text-amber-200">
          <strong>AI API Key not configured yet.</strong> Add{" "}
          <code className="rounded bg-black/10 px-1 py-0.5 font-mono">AI_API_KEY</code> (supports Gemini, OpenAI, or any OpenAI-compatible provider) inside{" "}
          <code className="rounded bg-black/10 px-1 py-0.5 font-mono">.env.local</code>. Keys stay strictly server-side.
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* History + Context Sidebar */}
        <aside className="space-y-4 lg:col-span-3">
          <button
            onClick={startNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" /> New Tutor Session
          </button>

          <div className="card-surface space-y-3 rounded-2xl p-4 text-xs">
            <div className="font-bold">Session Context</div>
            <div>
              <label className="mb-1 block text-[var(--text-muted)]">Explanation Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguagePref)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5"
              >
                <option value="bilingual">English + Simple Telugu</option>
                <option value="en">English Only</option>
                <option value="te">Simple Telugu (తెలుగు)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[var(--text-muted)]">Pattern Context</label>
              <select
                value={contextPattern}
                onChange={(e) => setContextPattern(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5"
              >
                <option value="">General DSA</option>
                {PATTERN_META.map((p) => (
                  <option key={p.slug} value={p.title}>{p.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[var(--text-muted)]">Problem Context</label>
              <input
                value={contextProblem}
                onChange={(e) => setContextProblem(e.target.value)}
                placeholder="e.g. LC #560 Subarray Sum"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5 outline-none"
              />
            </div>
          </div>

          <div className="card-surface max-h-72 overflow-y-auto rounded-2xl p-3 text-xs">
            <div className="mb-2 px-1 font-bold text-[var(--text-muted)]">Conversation History</div>
            {store.aiConversations.length === 0 ? (
              <p className="px-2 py-4 text-center text-[var(--text-muted)]">No saved sessions yet.</p>
            ) : (
              <div className="space-y-1">
                {store.aiConversations.map((c) => (
                  <div
                    key={c.id}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition",
                      c.id === activeConvId ? "bg-indigo-500/15 font-semibold text-indigo-500" : "hover:bg-[var(--bg-surface-muted)]"
                    )}
                  >
                    <button onClick={() => setActiveConvId(c.id)} className="min-w-0 flex-1 truncate text-left">
                      {c.title}
                    </button>
                    <button
                      onClick={() => {
                        deleteAiConversation(c.id);
                        if (activeConvId === c.id) setActiveConvId(null);
                      }}
                      className="text-[var(--text-muted)] hover:text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Chat Area */}
        <section className="card-surface flex min-h-[600px] flex-col rounded-2xl lg:col-span-9">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {!activeConv || activeConv.messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-500">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h2 className="text-lg font-bold">How can I help you master DSA today?</h2>
                <p className="mt-1 max-w-md text-xs text-[var(--text-muted)]">
                  Hint Mode never reveals final solutions automatically — ask for progressive clues, dry-run iteration tables, compiler error fixes, or Telugu explanations.
                </p>
                <div className="mt-6 grid max-w-2xl gap-2 sm:grid-cols-2">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp}
                      onClick={() => sendMessage(qp)}
                      className="card-muted rounded-xl p-3 text-left text-xs transition hover:border-indigo-500/50"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              activeConv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-3xl rounded-2xl p-4 text-sm leading-6",
                    msg.role === "user"
                      ? "ml-auto bg-indigo-600 text-white"
                      : "card-muted mr-auto text-[var(--text-primary)]"
                  )}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  {msg.role === "assistant" && (
                    <div className="mt-3 flex items-center justify-end border-t border-[var(--border-subtle)] pt-2">
                      <button
                        disabled={msg.savedToNotes}
                        onClick={() => {
                          addNote({
                            title: `AI Tutor: ${activeConv.title}`,
                            content: msg.content,
                            source: "ai_tutor",
                          });
                          markAiMessageSaved(activeConv.id, msg.id);
                          pushToast("Saved AI explanation to your notes!");
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-500 hover:underline disabled:text-emerald-500"
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        {msg.savedToNotes ? "Saved to Notes" : "Save Explanation to Notes"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="card-muted max-w-xs rounded-2xl p-4 text-xs text-[var(--text-muted)]">
                Thinking through your C++ question...
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-500">
                {error}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="space-y-2 border-t border-[var(--border-subtle)] p-4">
            {mode === "debug" && (
              <textarea
                rows={4}
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                placeholder="Paste your C++ code here for Debug Mode analysis..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 font-mono text-xs outline-none focus:border-indigo-500"
              />
            )}
            <div className="flex gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={
                  mode === "hint"
                    ? "Describe where you're stuck (Hint Mode won't spoil the full code)..."
                    : mode === "debug"
                    ? "Paste your compiler error or wrong output question..."
                    : "Ask any C++ or DSA concept in English or Telugu..."
                }
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
              <button
                disabled={loading || !prompt.trim()}
                onClick={() => sendMessage()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
              >
                <Send className="h-4 w-4" /> Send
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--text-muted)]">Loading AI Tutor...</div>}>
      <AiTutorContent />
    </Suspense>
  );
}
