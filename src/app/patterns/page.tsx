"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { PATTERN_META, PROBLEM_META } from "@/data/catalog-meta";
import { cn } from "@/lib/utils";

export default function PatternsIndexPage() {
  const { store } = useApp();
  const [diffFilter, setDiffFilter] = useState("All");

  const filtered =
    diffFilter === "All"
      ? PATTERN_META
      : PATTERN_META.filter((p) => p.difficulty === diffFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
            Core Curriculum • All 20 Mandatory Modules
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            DSA Patterns Library
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Every pattern follows the 13-section mastery template with subtopics, 2 original easy dry-run examples, Telugu notes, and 10+ LeetCode problems.
          </p>
        </div>
        <div className="card-surface flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold">
          <Layers className="h-4 w-4 text-indigo-500" />
          {store.patternCompletedSlugs.length} / {PATTERN_META.length} mastered
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Beginner", "Intermediate", "Advanced"].map((d) => (
          <button
            key={d}
            onClick={() => setDiffFilter(d)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
              diffFilter === d
                ? "bg-indigo-600 text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((pat) => {
          const done = store.patternCompletedSlugs.includes(pat.slug);
          const patProbs = PROBLEM_META.filter(
            (p) => p.primaryPatternSlug === pat.slug && p.isCompulsory
          );
          const solved = patProbs.filter(
            (p) => store.problemAttempts[p.id]?.status === "solved"
          ).length;

          return (
            <Link
              key={pat.id}
              href={`/patterns/${pat.slug}`}
              className="card-surface group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-indigo-500/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-500">
                    Pattern #{pat.patternNumber}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        pat.difficulty === "Beginner"
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : pat.difficulty === "Intermediate"
                          ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                      )}
                    >
                      {pat.difficulty}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                </div>
                <h2 className="mt-2 text-lg font-bold group-hover:text-indigo-500">
                  {pat.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[var(--text-secondary)]">
                  {pat.coreIdea}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pat.subtopicTitles.slice(0, 3).map((stTitle) => (
                    <span
                      key={stTitle}
                      className="rounded-md bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {stTitle}
                    </span>
                  ))}
                  {pat.subtopicTitles.length > 3 && (
                    <span className="rounded-md bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                      +{pat.subtopicTitles.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" /> ~{pat.estimatedMinutes}m • {solved}/{patProbs.length} LC solved
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-indigo-500">
                    Study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
