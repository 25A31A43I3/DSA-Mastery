"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  PlayCircle,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { BilingualExplanation } from "@/components/ui/bilingual-block";
import { CodeBlock } from "@/components/ui/code-block";
import { getPatternMetaBySlug } from "@/data/catalog-meta";
import { loadPatternBySlug } from "@/data/patterns/loader";
import { getProblemsForPattern } from "@/data/problems";
import { cn } from "@/lib/utils";
import type { DsaPattern } from "@/types/dsa";

export default function PatternDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const meta = slug ? getPatternMetaBySlug(slug) : undefined;
  const [pattern, setPattern] = useState<DsaPattern | null>(null);
  const [loading, setLoading] = useState(true);
  const { store, togglePatternComplete, updateProblemStatus, setLastVisited } = useApp();
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [showTeachingScript, setShowTeachingScript] = useState(false);

  useEffect(() => {
    let active = true;
    if (!slug || !meta) {
      setPattern(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadPatternBySlug(slug).then((loaded) => {
      if (!active) return;
      setPattern(loaded);
      setLoading(false);
      if (loaded) {
        setLastVisited(`/patterns/${loaded.slug}`, `Pattern ${loaded.patternNumber}: ${loaded.title}`);
      }
    });
    return () => {
      active = false;
    };
  }, [slug, meta, setLastVisited]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-[var(--bg-surface-muted)]" />
          <div className="h-8 w-80 rounded-lg bg-[var(--bg-surface-muted)]" />
          <div className="h-4 w-full max-w-2xl rounded bg-[var(--bg-surface-muted)]" />
        </div>
        <div className="card-surface h-44 rounded-2xl bg-[var(--bg-surface-muted)]/60" />
        <div className="card-surface h-64 rounded-2xl bg-[var(--bg-surface-muted)]/50" />
      </div>
    );
  }

  if (!pattern) {
    return (
      <div className="card-surface rounded-2xl p-10 text-center">
        <h1 className="text-xl font-bold">Pattern not found</h1>
        <Link href="/patterns" className="mt-4 inline-block text-sm text-indigo-500 underline">
          Return to all 20 DSA Patterns
        </Link>
      </div>
    );
  }

  const isCompleted = store.patternCompletedSlugs.includes(pattern.slug);
  const { core, extra } = getProblemsForPattern(pattern.slug);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/patterns" className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> All 20 Patterns
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-xs font-bold text-indigo-500">
              Pattern #{pattern.patternNumber}
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {pattern.title}
            </h1>
            <span className="rounded-full bg-[var(--bg-surface-muted)] px-2.5 py-0.5 text-xs font-semibold">
              {pattern.difficulty}
            </span>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-[var(--text-secondary)]">
            <strong>Core Idea:</strong> {pattern.coreIdea}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/ai-tutor?pattern=${encodeURIComponent(pattern.title)}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-muted)]"
          >
            <Bot className="h-4 w-4 text-indigo-500" /> Ask AI Tutor
          </Link>
          <button
            onClick={() => togglePatternComplete(pattern.slug)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition",
              isCompleted
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            )}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? "Pattern Completed" : "Mark Pattern Complete"}
          </button>
        </div>
      </div>

      {/* Video-Style Teaching Script Panel (Honest text lesson mode) */}
      {pattern.teachingScript && (
        <div className="card-surface rounded-2xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <PlayCircle className="h-4 w-4 text-indigo-500" />
              <span>Interactive Lesson Script (Written Walkthrough Mode)</span>
            </div>
            <button
              onClick={() => setShowTeachingScript((v) => !v)}
              className="text-xs font-semibold text-indigo-500 hover:underline"
            >
              {showTeachingScript ? "Hide script" : "Read teaching script"}
            </button>
          </div>
          {showTeachingScript && (
            <div className="card-muted mt-3 rounded-xl p-4 text-sm leading-6 text-[var(--text-secondary)]">
              <p className="mb-1 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Lesson Guide Script (no external video embedded unless verified)
              </p>
              <p>{pattern.teachingScript}</p>
            </div>
          )}
        </div>
      )}

      {/* SECTION 1: Definition */}
      <section className="card-surface rounded-2xl p-6">
        <SectionTitle num={1} title="Definition" />
        <BilingualExplanation english={pattern.definitionEn} telugu={pattern.definitionTe} />
      </section>

      {/* SECTION 2: Special Features */}
      <section className="card-surface rounded-2xl p-6">
        <SectionTitle num={2} title="Special Features" />
        <p className="mb-4 text-sm leading-6 text-[var(--text-secondary)]">
          <strong>What makes it different:</strong> {pattern.specialFeatures.whatMakesItDifferent}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <MiniList title="Key Characteristics" items={pattern.specialFeatures.characteristics} accent="indigo" />
          <MiniList title="Strengths" items={pattern.specialFeatures.strengths} accent="emerald" />
          <MiniList title="Limitations" items={pattern.specialFeatures.limitations} accent="rose" />
        </div>
      </section>

      {/* SECTION 3: Uses */}
      <section className="card-surface rounded-2xl p-6">
        <SectionTitle num={3} title="Uses" />
        <div className="grid gap-4 md:grid-cols-3">
          <MiniList title="Real-World Uses" items={pattern.uses.realWorld} accent="indigo" />
          <MiniList title="Algorithmic Uses" items={pattern.uses.algorithmic} accent="emerald" />
          <MiniList title="Problem Scenarios" items={pattern.uses.scenarios} accent="amber" />
        </div>
      </section>

      {/* SECTION 4: Problem Clues & SECTION 5: When to Use */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface rounded-2xl p-6">
          <SectionTitle num={4} title="In Which Type of Problems Do We Use It?" />
          <div className="mb-3 flex flex-wrap gap-1.5">
            {pattern.problemClues.keywords.map((kw) => (
              <span key={kw} className="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                &ldquo;{kw}&rdquo;
              </span>
            ))}
          </div>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {pattern.problemClues.questionStructures.map((q, i) => (
              <li key={i}>• {q}</li>
            ))}
          </ul>
        </section>

        <section className="card-surface rounded-2xl p-6">
          <SectionTitle num={5} title="When to Use It" />
          <div className="space-y-3 text-xs">
            <MiniList title="Ideal Conditions" items={pattern.whenToUse.usefulConditions} accent="emerald" />
            <MiniList title="When NOT Appropriate" items={pattern.whenToUse.notAppropriate} accent="rose" />
            <MiniList title="Constraint Hints" items={pattern.whenToUse.constraintHints} accent="amber" />
          </div>
        </section>
      </div>

      {/* SECTION 6: How to Use It */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <SectionTitle num={6} title="How to Use It" />
        <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
          {pattern.howToUse.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-xs font-bold text-indigo-500">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <div className="card-muted rounded-xl p-4 text-xs leading-5">
          <strong className="text-indigo-500">Pointer / State Movement:</strong>{" "}
          {pattern.howToUse.pointerMovementNote}
          <div className="mt-2 flex flex-wrap gap-2">
            {pattern.howToUse.visualSteps.map((vs, i) => (
              <span key={i} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px]">
                {vs}
              </span>
            ))}
          </div>
        </div>
        <CodeBlock code={pattern.howToUse.cppTemplate} title={`${pattern.slug}_template.cpp`} />
      </section>

      {/* SECTION 7: Difference From Other Patterns */}
      <section className="card-surface rounded-2xl p-6">
        <SectionTitle num={7} title="Difference From Other Patterns" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="py-2.5 pr-4">Compare With</th>
                <th className="py-2.5 pr-4">When {pattern.title} Is Better</th>
                <th className="py-2.5 pr-4">When Other Is Better</th>
                <th className="py-2.5">Key Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {pattern.comparisons.map((c, i) => (
                <tr key={i}>
                  <td className="py-3 pr-4 font-bold">{c.otherPattern}</td>
                  <td className="py-3 pr-4 text-[var(--text-secondary)]">{c.whenThisIsBetter}</td>
                  <td className="py-3 pr-4 text-[var(--text-secondary)]">{c.whenOtherIsBetter}</td>
                  <td className="py-3 text-[var(--text-secondary)]">{c.keyDifference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 8: Subtopics */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <SectionTitle num={8} title={`Subtopics (${pattern.subtopics.length})`} />
        <div className="grid gap-4 lg:grid-cols-2">
          {pattern.subtopics.map((st) => (
            <div key={st.slug} className="card-muted flex flex-col justify-between space-y-3 rounded-xl p-4">
              <div>
                <h3 className="text-sm font-bold text-indigo-500">{st.title}</h3>
                <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                  {st.explanationEn}
                </p>
                {store.settings.showTeluguByDefault && st.explanationTe && (
                  <p className="mt-1.5 text-xs leading-5 text-amber-700 dark:text-amber-300">
                    తెలుగు: {st.explanationTe}
                  </p>
                )}
              </div>
              <CodeBlock code={st.codeExample} language="cpp" />
              <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                Key Takeaway: {st.keyTakeaway}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: Two Separate Easy Examples with Dry-Run Tables */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
            9
          </span>
          <h2 className="text-xl font-extrabold">
            Two Original Easy Examples (With Full Iteration Dry Runs)
          </h2>
        </div>

        {pattern.easyExamples.map((ex, idx) => (
          <div key={idx} className="card-surface space-y-4 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-lg font-bold">
                Example {idx + 1}: {ex.title}
              </h3>
              <Link
                href={`/compiler?code=${encodeURIComponent(ex.cppCode)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:underline"
              >
                <Code2 className="h-3.5 w-3.5" /> Run in Compiler
              </Link>
            </div>

            <p className="text-sm text-[var(--text-secondary)]">{ex.problemStatement}</p>

            <div className="grid gap-3 sm:grid-cols-2 font-mono text-xs">
              <div className="card-muted rounded-xl p-3">
                <div className="text-[10px] font-sans uppercase text-[var(--text-muted)]">Input</div>
                <div className="mt-1">{ex.input}</div>
              </div>
              <div className="card-muted rounded-xl p-3">
                <div className="text-[10px] font-sans uppercase text-[var(--text-muted)]">Output</div>
                <div className="mt-1 text-emerald-600 dark:text-emerald-400">{ex.output}</div>
              </div>
            </div>

            <BilingualExplanation english={`${ex.explanation}\n\nApproach: ${ex.approach}`} telugu={ex.teluguExplanation} />

            <CodeBlock code={ex.cppCode} title={`example_${idx + 1}.cpp`} />

            {/* Iteration-by-Iteration Narrative + Dry-Run Table */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold">Iteration-by-Iteration Dry Run</h4>
              <ul className="space-y-1 text-xs font-mono text-[var(--text-secondary)]">
                {ex.dryRunNarrative.map((line, li) => (
                  <li key={li}>• {line}</li>
                ))}
              </ul>
              <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                <table className="w-full text-left font-mono text-xs">
                  <thead className="bg-[var(--bg-surface-muted)]">
                    <tr>
                      <th className="px-3 py-2">Step</th>
                      {ex.dryRunColumns.map((col) => (
                        <th key={col} className="px-3 py-2">{col}</th>
                      ))}
                      <th className="px-3 py-2 font-sans">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {ex.dryRunRows.map((row) => (
                      <tr key={row.step}>
                        <td className="px-3 py-2 font-bold">{row.step}</td>
                        {ex.dryRunColumns.map((col) => (
                          <td key={col} className="px-3 py-2">{String(row.state[col] ?? "-")}</td>
                        ))}
                        <td className="px-3 py-2 font-sans text-[var(--text-muted)]">{row.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <span className="rounded-lg bg-indigo-500/15 px-3 py-1 text-indigo-500">
                Time: {ex.timeComplexity}
              </span>
              <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-emerald-600 dark:text-emerald-400">
                Space: {ex.spaceComplexity}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* SECTION 10: Complexity Analysis */}
      <section className="card-surface space-y-3 rounded-2xl p-6">
        <SectionTitle num={10} title="Complexity Analysis" />
        <p className="text-sm text-[var(--text-secondary)]"><strong>Time:</strong> {pattern.complexityAnalysis.timeSummary}</p>
        <p className="text-sm text-[var(--text-secondary)]"><strong>Space:</strong> {pattern.complexityAnalysis.spaceSummary}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="py-2 pr-4">Scenario</th>
                <th className="py-2 pr-4">Time</th>
                <th className="py-2 pr-4">Space</th>
                <th className="py-2">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {pattern.complexityAnalysis.examples.map((ex, i) => (
                <tr key={i}>
                  <td className="py-2.5 pr-4 font-semibold">{ex.caseName}</td>
                  <td className="py-2.5 pr-4 font-mono text-indigo-500">{ex.time}</td>
                  <td className="py-2.5 pr-4 font-mono text-emerald-500">{ex.space}</td>
                  <td className="py-2.5 text-[var(--text-secondary)]">{ex.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 11 & 12: Common Mistakes & Interview Tips */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface rounded-2xl p-6">
          <SectionTitle num={11} title="Common Mistakes" />
          <div className="space-y-3">
            {pattern.commonMistakes.map((m, i) => (
              <div key={i} className="card-muted rounded-xl p-3.5 text-xs">
                <div className="flex items-start gap-2 font-semibold text-rose-500">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{m.mistake}</span>
                </div>
                <div className="mt-1.5 text-[var(--text-secondary)]">
                  <strong>Fix:</strong> {m.fix}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface rounded-2xl p-6">
          <SectionTitle num={12} title="Interview Tips" />
          <ul className="space-y-2.5">
            {pattern.interviewTips.map((tip, i) => (
              <li key={i} className="card-muted flex items-start gap-2.5 rounded-xl p-3.5 text-xs leading-5">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* SECTION 13: Quick Revision & Flashcards */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <SectionTitle num={13} title="Quick Revision & Flashcards" />
        <BilingualExplanation
          english={pattern.quickRevision.summary}
          telugu={pattern.quickRevision.summaryTe}
          englishTitle="One-Minute Summary"
        />
        <div className="grid gap-3 md:grid-cols-2">
          {pattern.quickRevision.flashcards.map((card, i) => {
            const flipped = Boolean(flippedCards[i]);
            return (
              <button
                key={i}
                onClick={() => setFlippedCards((p) => ({ ...p, [i]: !p[i] }))}
                className="card-muted flex min-h-[110px] flex-col justify-between rounded-xl p-4 text-left transition hover:border-indigo-500/50"
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                  <span>{flipped ? "Answer" : "Flashcard Front"}</span>
                  <RotateCcw className="h-3.5 w-3.5" />
                </div>
                <p className="mt-2 text-sm font-semibold">
                  {flipped ? card.backEn : card.front}
                </p>
                {flipped && (
                  <p className="mt-1.5 text-xs text-amber-700 dark:text-amber-300">{card.backTe}</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Compulsory 10 LeetCode Practice Questions (NO solutions revealed!) */}
      <section className="card-surface rounded-2xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold">
              10 Compulsory LeetCode Practice Problems (6E / 3M / 1H)
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Solutions are intentionally hidden so you practise authentically.
            </p>
          </div>
          <Link href={`/dsa-sheet?pattern=${pattern.slug}`} className="text-xs font-semibold text-indigo-500 hover:underline">
            Open in DSA Sheet →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
              <tr>
                <th className="py-2.5 pr-3">Problem</th>
                <th className="py-2.5 pr-3">Difficulty</th>
                <th className="py-2.5 pr-3">Status</th>
                <th className="py-2.5 text-right">Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {core.map((prob) => {
                const status = store.problemAttempts[prob.id]?.status ?? "not_started";
                return (
                  <tr key={prob.id}>
                    <td className="py-3 pr-3">
                      <div className="font-semibold">
                        #{prob.leetcodeNumber}. {prob.title}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">{prob.shortDescription}</div>
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold",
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
                    <td className="py-3 pr-3">
                      <select
                        value={status}
                        onChange={(e) =>
                          updateProblemStatus(prob.id, e.target.value as typeof status)
                        }
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-1 text-xs outline-none"
                      >
                        <option value="not_started">Not Started</option>
                        <option value="attempted">Attempted</option>
                        <option value="solved">Solved</option>
                        <option value="needs_revision">Needs Revision</option>
                      </select>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/compiler?problem=${prob.id}`}
                          className="rounded-lg bg-indigo-500/15 px-2.5 py-1 font-semibold text-indigo-500 hover:bg-indigo-500/25"
                        >
                          Code
                        </Link>
                        <a
                          href={prob.leetcodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 font-semibold hover:bg-[var(--bg-surface-muted)]"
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

        {extra.length > 0 && (
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h3 className="mb-3 text-sm font-bold text-amber-500">
              Extra Practice ({extra.length} Bonus Challenges)
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {extra.map((prob) => (
                <div key={prob.id} className="card-muted flex items-center justify-between rounded-xl p-3 text-xs">
                  <div>
                    <div className="font-semibold">
                      #{prob.leetcodeNumber}. {prob.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{prob.difficulty} • {prob.section}</div>
                  </div>
                  <a href={prob.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
                    LC ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function SectionTitle({ num, title }: { num: number; title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 text-lg font-extrabold">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
        {num}
      </span>
      {title}
    </h2>
  );
}

function MiniList({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent: "indigo" | "emerald" | "rose" | "amber";
}) {
  const colors = {
    indigo: "text-indigo-500",
    emerald: "text-emerald-500",
    rose: "text-rose-500",
    amber: "text-amber-500",
  };
  return (
    <div className="card-muted rounded-xl p-4">
      <h3 className={cn("mb-2 text-xs font-bold uppercase tracking-wider", colors[accent])}>
        {title}
      </h3>
      <ul className="space-y-1.5 text-xs leading-5 text-[var(--text-secondary)]">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
