"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  Bot,
  Code2,
  ExternalLink,
  Filter,
  NotebookPen,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { PATTERN_META } from "@/data/catalog-meta";
import { ALL_PROBLEMS, CORE_PROBLEMS } from "@/data/problems";
import { cn } from "@/lib/utils";
import type { DsaProblem, ProblemStatus } from "@/types/dsa";

function DsaSheetContent() {
  const searchParams = useSearchParams();
  const {
    store,
    updateProblemStatus,
    toggleProblemBookmark,
    addNote,
    deleteNote,
  } = useApp();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [patternFilter, setPatternFilter] = useState(searchParams.get("pattern") || "all");
  const [diffFilter, setDiffFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sectionFilter, setSectionFilter] = useState<"all" | "core" | "extra">("all");
  const [activeNoteProblem, setActiveNoteProblem] = useState<DsaProblem | null>(null);
  const [noteText, setNoteText] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_PROBLEMS.filter((p) => {
      if (patternFilter !== "all" && p.primaryPatternSlug !== patternFilter && !p.secondaryPatterns.includes(patternFilter)) {
        return false;
      }
      if (diffFilter !== "all" && p.difficulty !== diffFilter) return false;
      if (sectionFilter === "core" && !p.isCompulsory) return false;
      if (sectionFilter === "extra" && p.isCompulsory) return false;

      const att = store.problemAttempts[p.id];
      const st = att?.status ?? "not_started";
      if (statusFilter === "bookmarked" && !att?.isBookmarked) return false;
      if (statusFilter === "unsolved" && st === "solved") return false;
      if (["not_started", "attempted", "solved", "needs_revision"].includes(statusFilter) && st !== statusFilter) {
        return false;
      }

      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          String(p.leetcodeNumber).includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.primaryPatternSlug.includes(q)
        );
      }
      return true;
    });
  }, [diffFilter, patternFilter, search, sectionFilter, statusFilter, store.problemAttempts]);

  const solvedCoreCount = CORE_PROBLEMS.filter(
    (p) => store.problemAttempts[p.id]?.status === "solved"
  ).length;

  const patternMap = useMemo(
    () => new Map(PATTERN_META.map((p) => [p.slug, p.title])),
    []
  );

  const problemNotes = activeNoteProblem
    ? store.notes.filter((n) => n.problemId === activeNoteProblem.id)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
            Verified Practice Tracker • No Hidden Solutions
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            LeetCode DSA Sheet
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {CORE_PROBLEMS.length} compulsory problems (6 Easy / 3 Medium / 1 Hard per pattern) +{" "}
            {ALL_PROBLEMS.length - CORE_PROBLEMS.length} extra challenges.
          </p>
        </div>
        <div className="card-surface rounded-xl px-4 py-2.5 text-sm font-bold">
          <span className="text-emerald-500">{solvedCoreCount}</span> / {CORE_PROBLEMS.length} core solved
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="card-surface grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search #number, title, tag..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={patternFilter}
          onChange={(e) => setPatternFilter(e.target.value)}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="all">All 20 Patterns</option>
          {PATTERN_META.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.patternNumber}. {p.title}
            </option>
          ))}
        </select>

        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value)}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="unsolved">Unsolved</option>
          <option value="not_started">Not Started</option>
          <option value="attempted">Attempted</option>
          <option value="solved">Solved</option>
          <option value="needs_revision">Needs Revision</option>
          <option value="bookmarked">Bookmarked</option>
        </select>

        <select
          value={sectionFilter}
          onChange={(e) => setSectionFilter(e.target.value as "all" | "core" | "extra")}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="all">Core + Extra</option>
          <option value="core">Compulsory Core (200)</option>
          <option value="extra">Extra Practice</option>
        </select>
      </div>

      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Showing {filtered.length} of {ALL_PROBLEMS.length} problems
        </span>
        {(search || patternFilter !== "all" || diffFilter !== "all" || statusFilter !== "all" || sectionFilter !== "all") && (
          <button
            onClick={() => {
              setSearch("");
              setPatternFilter("all");
              setDiffFilter("all");
              setStatusFilter("all");
              setSectionFilter("all");
            }}
            className="font-semibold text-indigo-500 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3 w-10">★</th>
                <th className="px-4 py-3">Problem</th>
                <th className="px-4 py-3">Pattern</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((prob) => {
                const att = store.problemAttempts[prob.id];
                const status: ProblemStatus = att?.status ?? "not_started";
                const bookmarked = Boolean(att?.isBookmarked);
                const noteCount = store.notes.filter((n) => n.problemId === prob.id).length;

                return (
                  <tr key={prob.id} className="transition hover:bg-[var(--bg-surface-muted)]/60">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleProblemBookmark(prob.id)}
                        aria-label="Bookmark problem"
                        className="text-[var(--text-muted)] hover:text-amber-500"
                      >
                        <Bookmark className={cn("h-4 w-4", bookmarked && "fill-amber-500 text-amber-500")} />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">
                          #{prob.leetcodeNumber}. {prob.title}
                        </span>
                        {!prob.isCompulsory && (
                          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                            Extra
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {prob.shortDescription}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {prob.tags.map((t) => (
                          <span key={t} className="rounded bg-[var(--bg-surface-muted)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/patterns/${prob.primaryPatternSlug}`}
                        className="font-semibold text-indigo-500 hover:underline"
                      >
                        {patternMap.get(prob.primaryPatternSlug) ?? prob.primaryPatternSlug}
                      </Link>
                      {prob.secondaryPatterns.length > 0 && (
                        <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                          +{prob.secondaryPatterns.join(", ")}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          prob.difficulty === "Easy"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : prob.difficulty === "Medium"
                            ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                            : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                        )}
                      >
                        {prob.difficulty}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={status}
                        onChange={(e) =>
                          updateProblemStatus(prob.id, e.target.value as ProblemStatus)
                        }
                        className={cn(
                          "rounded-lg border px-2 py-1 text-xs font-medium outline-none",
                          status === "solved"
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : status === "needs_revision"
                            ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : status === "attempted"
                            ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-500"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]"
                        )}
                      >
                        <option value="not_started">Not Started</option>
                        <option value="attempted">Attempted</option>
                        <option value="solved">Solved</option>
                        <option value="needs_revision">Needs Revision</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setActiveNoteProblem(prob);
                            setNoteText("");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-1 hover:bg-[var(--bg-surface-muted)]"
                          title="Personal notes"
                        >
                          <NotebookPen className="h-3.5 w-3.5" />
                          {noteCount > 0 && <span>{noteCount}</span>}
                        </button>
                        <Link
                          href={`/ai-tutor?mode=hint&pattern=${encodeURIComponent(patternMap.get(prob.primaryPatternSlug) ?? "")}&problem=${encodeURIComponent(`#${prob.leetcodeNumber} ${prob.title}`)}`}
                          className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] p-1.5 hover:bg-[var(--bg-surface-muted)]"
                          title="Ask AI Tutor for Hints"
                        >
                          <Bot className="h-3.5 w-3.5 text-indigo-500" />
                        </Link>
                        <Link
                          href={`/compiler?problem=${prob.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 font-semibold text-white hover:bg-indigo-700"
                        >
                          <Code2 className="h-3.5 w-3.5" /> Code
                        </Link>
                        <a
                          href={prob.leetcodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-1 font-semibold hover:bg-[var(--bg-surface-muted)]"
                        >
                          LC <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-sm text-[var(--text-muted)]">
            No problems match your current filters.
          </div>
        )}
      </div>

      {/* Personal Notes Modal */}
      {activeNoteProblem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveNoteProblem(null)}
        >
          <div
            className="card-surface w-full max-w-lg rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">
                  Notes: #{activeNoteProblem.leetcodeNumber} {activeNoteProblem.title}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Capture key observations, complexity, and edge cases.
                </p>
              </div>
              <button onClick={() => setActiveNoteProblem(null)}>
                <X className="h-5 w-5 text-[var(--text-muted)]" />
              </button>
            </div>

            <textarea
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write your personal takeaway or mistake to avoid..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 text-sm outline-none focus:border-indigo-500"
            />
            <div className="mt-3 flex justify-end">
              <button
                disabled={!noteText.trim()}
                onClick={() => {
                  addNote({
                    problemId: activeNoteProblem.id,
                    patternSlug: activeNoteProblem.primaryPatternSlug,
                    title: activeNoteProblem.title,
                    content: noteText.trim(),
                    source: "user",
                  });
                  setNoteText("");
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                Save Note
              </button>
            </div>

            <div className="mt-4 max-h-56 space-y-2 overflow-y-auto">
              {problemNotes.length === 0 ? (
                <p className="text-center text-xs text-[var(--text-muted)]">No notes saved yet.</p>
              ) : (
                problemNotes.map((n) => (
                  <div key={n.id} className="card-muted rounded-xl p-3 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase text-indigo-500">
                        {n.source === "ai_tutor" ? "Saved from AI Tutor" : "Personal Note"}
                      </span>
                      <button onClick={() => deleteNote(n.id)} className="text-[var(--text-muted)] hover:text-rose-500">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 whitespace-pre-wrap leading-5">{n.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DsaSheetPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--text-muted)]">Loading DSA Sheet...</div>}>
      <DsaSheetContent />
    </Suspense>
  );
}
