"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Terminal,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { BilingualExplanation } from "@/components/ui/bilingual-block";
import { CodeBlock } from "@/components/ui/code-block";
import { CPP_FOUNDATIONS_LESSONS } from "@/data/cpp-foundations";
import { cn } from "@/lib/utils";

function FoundationsContent() {
  const searchParams = useSearchParams();
  const initialNum = Number(searchParams.get("lesson") || 1);
  const { store, markLessonComplete, setLastVisited } = useApp();

  const [selectedNum, setSelectedNum] = useState(
    initialNum >= 1 && initialNum <= CPP_FOUNDATIONS_LESSONS.length ? initialNum : 1
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [catFilter, setCatFilter] = useState("All");

  useEffect(() => {
    const p = Number(searchParams.get("lesson"));
    if (p >= 1 && p <= CPP_FOUNDATIONS_LESSONS.length) setSelectedNum(p);
  }, [searchParams]);

  const lesson =
    CPP_FOUNDATIONS_LESSONS.find((l) => l.lessonNumber === selectedNum) ??
    CPP_FOUNDATIONS_LESSONS[0];

  useEffect(() => {
    setLastVisited(
      `/foundations?lesson=${lesson.lessonNumber}`,
      `C++ Foundations – Lesson ${lesson.lessonNumber}: ${lesson.title}`
    );
  }, [lesson.lessonNumber, lesson.title, setLastVisited]);

  const categories = ["All", "Basics", "Control Flow", "Core Structures", "OOP", "STL", "Complexity"];
  const filteredLessons = useMemo(
    () =>
      catFilter === "All"
        ? CPP_FOUNDATIONS_LESSONS
        : CPP_FOUNDATIONS_LESSONS.filter((l) => l.category === catFilter),
    [catFilter]
  );

  const isCompleted = store.lessonProgress[lesson.id]?.status === "completed";
  const completedCount = Object.values(store.lessonProgress).filter(
    (l) => l.status === "completed"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
            Stage 1 • Beginner-Friendly Course
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            C++ Foundations
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            25 structured lessons with English notes, Simple Telugu explanations, runnable C++ code, and mini quizzes.
          </p>
        </div>
        <div className="card-surface flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm">
          <BookOpen className="h-4 w-4 text-indigo-500" />
          <span className="font-bold">
            {completedCount} / {CPP_FOUNDATIONS_LESSONS.length}
          </span>
          <span className="text-xs text-[var(--text-muted)]">completed</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
              catFilter === c
                ? "bg-indigo-600 text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Lesson Sidebar */}
        <aside className="card-surface max-h-[75vh] overflow-y-auto rounded-2xl p-3 lg:col-span-4 xl:col-span-3">
          <div className="space-y-1">
            {filteredLessons.map((item) => {
              const done = store.lessonProgress[item.id]?.status === "completed";
              const active = item.lessonNumber === lesson.lessonNumber;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedNum(item.lessonNumber)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition",
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "hover:bg-[var(--bg-surface-muted)]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold",
                      done
                        ? active
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : active
                        ? "bg-white/20 text-white"
                        : "bg-[var(--bg-surface-muted)] text-[var(--text-muted)]"
                    )}
                  >
                    {done ? "✓" : item.lessonNumber}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{item.title}</div>
                    <div className={cn("text-[10px]", active ? "text-indigo-100" : "text-[var(--text-muted)]")}>
                      {item.category} • {item.estimatedMinutes}m
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Lesson Main Content */}
        <article className="space-y-6 lg:col-span-8 xl:col-span-9">
          <div className="card-surface rounded-2xl p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-500">
                  <span>Lesson {lesson.lessonNumber} of 25</span>
                  <span>•</span>
                  <span>{lesson.category}</span>
                  <span>•</span>
                  <span>~{lesson.estimatedMinutes} min</span>
                </div>
                <h2 className="mt-1 text-2xl font-bold">{lesson.title}</h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{lesson.summaryEn}</p>
              </div>
              <button
                onClick={() => markLessonComplete(lesson.id, lesson.estimatedMinutes)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition",
                  isCompleted
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                )}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? "Completed" : "Mark Lesson Complete"}
              </button>
            </div>

            <BilingualExplanation english={lesson.notesEn} telugu={lesson.notesTe} />

            {/* C++ Code Example + Expected Output */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">C++ Example</h3>
                <Link
                  href={`/compiler?code=${encodeURIComponent(lesson.codeExample)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:underline"
                >
                  <Code2 className="h-3.5 w-3.5" /> Open in C++ Compiler
                </Link>
              </div>
              <CodeBlock code={lesson.codeExample} title={`lesson_${lesson.lessonNumber}.cpp`} />
              <div className="card-muted rounded-xl p-3.5 font-mono text-xs">
                <div className="mb-1 flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Terminal className="h-3.5 w-3.5" /> Expected Output
                </div>
                <pre className="whitespace-pre-wrap text-emerald-600 dark:text-emerald-400">
                  {lesson.expectedOutput}
                </pre>
              </div>
            </div>
          </div>

          {/* Practice Exercise & Common Mistakes */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface rounded-2xl p-6">
              <h3 className="text-base font-bold">Practice Exercise</h3>
              <p className="mt-1 text-sm font-semibold text-indigo-500">
                {lesson.practiceExercise.title}
              </p>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {lesson.practiceExercise.prompt}
              </p>
              <p className="mt-2 text-xs leading-6 text-amber-700 dark:text-amber-300">
                తెలుగు: {lesson.practiceExercise.promptTe}
              </p>
              <div className="card-muted mt-3 space-y-1 rounded-xl p-3 font-mono text-xs">
                <div><strong>Sample Input:</strong> {lesson.practiceExercise.sampleInput}</div>
                <div><strong>Expected:</strong> {lesson.practiceExercise.sampleOutput}</div>
              </div>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                <strong>Hint:</strong> {lesson.practiceExercise.hint}
              </p>
            </div>

            <div className="card-surface rounded-2xl p-6">
              <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
                <AlertTriangle className="h-4 w-4 text-amber-500" /> Common Mistakes
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                {lesson.commonMistakes.map((m, idx) => (
                  <li key={idx} className="rounded-xl bg-[var(--bg-surface-muted)] p-3 text-xs leading-5">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mini Quiz */}
          {lesson.miniQuiz.length > 0 && (
            <div className="card-surface rounded-2xl p-6">
              <h3 className="mb-4 text-base font-bold">Quick Mini Quiz</h3>
              <div className="space-y-5">
                {lesson.miniQuiz.map((q, qi) => {
                  const chosen = quizAnswers[q.id];
                  const submitted = quizSubmitted[q.id];
                  const isRight = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] p-4">
                      <p className="text-sm font-semibold">
                        Q{qi + 1}. {q.question}
                      </p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, oi) => (
                          <button
                            key={oi}
                            disabled={submitted}
                            onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: oi }))}
                            className={cn(
                              "rounded-lg border px-3 py-2 text-left text-xs transition",
                              submitted && oi === q.correctIndex
                                ? "border-emerald-500 bg-emerald-500/15 font-semibold"
                                : submitted && chosen === oi && oi !== q.correctIndex
                                ? "border-rose-500 bg-rose-500/15"
                                : chosen === oi
                                ? "border-indigo-500 bg-indigo-500/15 font-semibold"
                                : "border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]"
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {!submitted && (
                        <button
                          disabled={chosen === undefined}
                          onClick={() => setQuizSubmitted((p) => ({ ...p, [q.id]: true }))}
                          className="mt-3 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                        >
                          Check Answer
                        </button>
                      )}
                      {submitted && (
                        <div className={cn("mt-3 rounded-lg p-3 text-xs leading-5", isRight ? "bg-emerald-500/10" : "bg-rose-500/10")}>
                          <strong>{isRight ? "Correct!" : "Not quite."}</strong> {q.explanationEn}
                          <div className="mt-1 text-amber-700 dark:text-amber-300">
                            తెలుగు: {q.explanationTe}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between">
            <button
              disabled={lesson.lessonNumber <= 1}
              onClick={() => setSelectedNum((n) => Math.max(1, n - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold disabled:opacity-40 hover:bg-[var(--bg-surface-muted)]"
            >
              <ArrowLeft className="h-4 w-4" /> Previous Lesson
            </button>
            <button
              disabled={lesson.lessonNumber >= CPP_FOUNDATIONS_LESSONS.length}
              onClick={() => setSelectedNum((n) => Math.min(CPP_FOUNDATIONS_LESSONS.length, n + 1))}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-indigo-700"
            >
              Next Lesson <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function FoundationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--text-muted)]">Loading C++ Foundations...</div>}>
      <FoundationsContent />
    </Suspense>
  );
}
