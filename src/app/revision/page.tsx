"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, Plus, RefreshCw, RotateCcw, Trash2 } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { DSA_PATTERNS } from "@/data/patterns";
import { ALL_PROBLEMS } from "@/data/problems";
import { addDaysToDateKey, getLocalDateKey } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function RevisionPage() {
  const { store, addRevisionTask, completeRevisionTask, deleteRevisionTask } = useApp();
  const [title, setTitle] = useState("");
  const [intervalDays, setIntervalDays] = useState<1 | 3 | 7 | 14>(1);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const todayKey = getLocalDateKey(new Date(), store.settings.timezone);

  const pending = store.revisionTasks
    .filter((t) => t.status === "pending")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const completed = store.revisionTasks.filter((t) => t.status === "completed");

  const bookmarked = ALL_PROBLEMS.filter((p) => store.problemAttempts[p.id]?.isBookmarked);
  const needsRevision = ALL_PROBLEMS.filter(
    (p) => store.problemAttempts[p.id]?.status === "needs_revision"
  );

  const allFlashcards = DSA_PATTERNS.flatMap((pat) =>
    pat.quickRevision.flashcards.map((fc, i) => ({
      id: `${pat.slug}-${i}`,
      patternTitle: pat.title,
      ...fc,
    }))
  );

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addRevisionTask({
      itemType: "pattern",
      itemId: "custom",
      title: title.trim(),
      intervalDays,
      dueDate: addDaysToDateKey(todayKey, intervalDays),
      priority: intervalDays === 1 ? "high" : "normal",
      reason: `Manual ${intervalDays}-day spaced repetition`,
    });
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
          Spaced Repetition: 1d • 3d • 7d • 14d
        </span>
        <h1 className="mt-1 flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          <RefreshCw className="h-6 w-6 text-amber-500" /> Revision Centre
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Prioritized queue of weak quiz topics, flagged problems, bookmarks, and quick revision flashcards.
        </p>
      </div>

      {/* Add Manual Revision Task */}
      <form onSubmit={handleSchedule} className="card-surface flex flex-col gap-3 rounded-2xl p-4 sm:flex-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a revision reminder (e.g., Re-read Binary Search on Answer)..."
          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-2 text-sm outline-none focus:border-indigo-500"
        />
        <select
          value={intervalDays}
          onChange={(e) => setIntervalDays(Number(e.target.value) as 1 | 3 | 7 | 14)}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs font-semibold"
        >
          <option value={1}>In 1 day</option>
          <option value={3}>In 3 days</option>
          <option value={7}>In 7 days</option>
          <option value={14}>In 14 days</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Schedule
        </button>
      </form>

      {/* Pending & Completed Revision Tasks */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface rounded-2xl p-6">
          <h2 className="mb-4 text-base font-bold">
            Pending Revision Queue ({pending.length})
          </h2>
          {pending.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-muted)]">
              Queue is empty! Schedule a reminder above or complete a pattern/quiz.
            </p>
          ) : (
            <div className="space-y-2.5">
              {pending.map((task) => (
                <div key={task.id} className="card-muted flex items-start justify-between gap-3 rounded-xl p-3.5 text-xs">
                  <div>
                    <div className="flex items-center gap-2 font-bold">
                      <span>{task.title}</span>
                      <span className={cn(
                        "rounded px-1.5 py-0.5 text-[10px]",
                        task.priority === "high"
                          ? "bg-rose-500/15 text-rose-500"
                          : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      )}>
                        {task.intervalDays}d
                      </span>
                    </div>
                    <div className="mt-0.5 text-[var(--text-muted)]">
                      Due {task.dueDate} • {task.reason}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      onClick={() => completeRevisionTask(task.id)}
                      className="rounded-lg bg-emerald-500/15 p-1.5 text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-400"
                      title="Mark Done"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteRevisionTask(task.id)}
                      className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-rose-500/15 hover:text-rose-500"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-6">
          {/* Flagged / Bookmarked Problems */}
          <div className="card-surface rounded-2xl p-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
              <Bookmark className="h-4 w-4 text-amber-500" />
              Needs Revision ({needsRevision.length}) & Bookmarks ({bookmarked.length})
            </h2>
            {needsRevision.length === 0 && bookmarked.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Star problems or mark them &ldquo;Needs Revision&rdquo; in the DSA Sheet to pin them here.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {[...needsRevision, ...bookmarked.filter((b) => !needsRevision.some((n) => n.id === b.id))].map((p) => (
                  <Link
                    key={p.id}
                    href={`/dsa-sheet?search=${encodeURIComponent(p.title)}`}
                    className="card-muted flex items-center justify-between rounded-xl p-3 hover:border-indigo-500/40"
                  >
                    <span className="font-semibold">
                      #{p.leetcodeNumber}. {p.title}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">{p.difficulty}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface rounded-2xl p-6">
            <h2 className="mb-2 text-sm font-bold text-emerald-500">
              Completed Revisions ({completed.length})
            </h2>
            {completed.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">Complete tasks from your queue to earn Revision Hero!</p>
            ) : (
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {completed.slice(0, 5).map((t) => (
                  <li key={t.id}>✓ {t.title}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Flashcards Deck */}
      <section className="card-surface rounded-2xl p-6">
        <h2 className="mb-4 text-base font-bold">
          Quick Revision Flashcards Across All 20 Patterns
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {allFlashcards.slice(0, 12).map((card) => {
            const isFlipped = Boolean(flipped[card.id]);
            return (
              <button
                key={card.id}
                onClick={() => setFlipped((p) => ({ ...p, [card.id]: !p[card.id] }))}
                className="card-muted flex min-h-[120px] flex-col justify-between rounded-xl p-4 text-left transition hover:border-indigo-500/50"
              >
                <div className="flex w-full items-center justify-between text-[10px] font-bold uppercase text-indigo-500">
                  <span>{card.patternTitle}</span>
                  <RotateCcw className="h-3.5 w-3.5" />
                </div>
                <p className="mt-2 text-xs font-semibold leading-5">
                  {isFlipped ? card.backEn : card.front}
                </p>
                {isFlipped && (
                  <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">{card.backTe}</p>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
