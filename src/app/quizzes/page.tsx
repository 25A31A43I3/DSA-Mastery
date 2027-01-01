"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, HelpCircle, Trophy, XCircle } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { QUIZZES } from "@/data/quizzes";
import { cn } from "@/lib/utils";
import type { QuizDefinition } from "@/types/dsa";

export default function QuizzesPage() {
  const { store, recordQuizAttempt } = useApp();
  const [activeQuiz, setActiveQuiz] = useState<QuizDefinition | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState<number>(0);

  const startQuiz = (quiz: QuizDefinition) => {
    setActiveQuiz(quiz);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(quiz.timeLimitSeconds);
    setStartedAt(Date.now());
  };

  const handleSubmit = () => {
    if (!activeQuiz || submitted) return;
    let score = 0;
    const breakdown: Record<string, { correct: number; total: number }> = {};
    for (const q of activeQuiz.questions) {
      if (!breakdown[q.topicTag]) breakdown[q.topicTag] = { correct: 0, total: 0 };
      breakdown[q.topicTag].total++;
      if (answers[q.id] === q.correctIndex) {
        score++;
        breakdown[q.topicTag].correct++;
      }
    }
    const pct = Math.round((score / activeQuiz.questions.length) * 100);
    const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    recordQuizAttempt({
      quizId: activeQuiz.id,
      answers,
      score,
      totalQuestions: activeQuiz.questions.length,
      percentage: pct,
      passed: pct >= activeQuiz.passPercentage,
      timeTakenSeconds: elapsed,
      topicBreakdown: breakdown,
    });
    setSubmitted(true);
  };

  useEffect(() => {
    if (!activeQuiz || submitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuiz, submitted, secondsLeft]);

  if (activeQuiz) {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    const score = activeQuiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((score / activeQuiz.questions.length) * 100);
    const passed = pct >= activeQuiz.passPercentage;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              onClick={() => setActiveQuiz(null)}
              className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Quizzes
            </button>
            <h1 className="text-2xl font-extrabold">{activeQuiz.title}</h1>
          </div>
          {!submitted && (
            <div className="card-surface flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-sm font-bold text-amber-500">
              <Clock className="h-4 w-4" />
              {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </div>
          )}
        </div>

        {submitted && (
          <div className={cn("card-surface rounded-2xl border-l-4 p-6", passed ? "border-l-emerald-500" : "border-l-rose-500")}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-lg font-extrabold">
                  <Trophy className={cn("h-5 w-5", passed ? "text-emerald-500" : "text-rose-500")} />
                  {passed ? "Passed!" : "Needs Revision"} — {score}/{activeQuiz.questions.length} ({pct}%)
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Pass mark: {activeQuiz.passPercentage}%. Weak topics are automatically queued in your Revision Centre.
                </p>
              </div>
              <button
                onClick={() => startQuiz(activeQuiz)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {activeQuiz.questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="card-surface rounded-2xl p-5">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-500">
                  <span>Question {idx + 1}</span>
                  <span>•</span>
                  <span>{q.type}</span>
                  <span>•</span>
                  <span>{q.topicTag}</span>
                </div>
                <p className="text-sm font-semibold">{q.prompt}</p>
                {q.codeSnippet && (
                  <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0b1020] p-3 font-mono text-xs text-slate-100">
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      disabled={submitted}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: oi }))}
                      className={cn(
                        "rounded-xl border px-3.5 py-2.5 text-left text-xs transition",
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

                {submitted && (
                  <div className={cn("mt-4 rounded-xl p-3.5 text-xs leading-5", isCorrect ? "bg-emerald-500/10" : "bg-rose-500/10")}>
                    <div className="mb-1 flex items-center gap-1.5 font-bold">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-500" />
                      )}
                      {isCorrect ? "Correct" : "Incorrect"}
                    </div>
                    <p>{q.explanationEn}</p>
                    <p className="mt-1.5 text-amber-700 dark:text-amber-300">
                      తెలుగు వివరణ: {q.explanationTe}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-indigo-700"
            >
              Submit Quiz & View Explanations
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
          Timed Active Recall • No Answers Before Submission
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
          DSA Quizzes & Assessments
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          MCQ, output prediction, complexity, pattern identification, find-the-bug, and dry-run drills with English & Telugu explanations after submission.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {QUIZZES.map((quiz) => {
          const attempts = store.quizAttempts.filter((a) => a.quizId === quiz.id);
          const best = attempts.length > 0 ? Math.max(...attempts.map((a) => a.percentage)) : null;
          return (
            <div key={quiz.id} className="card-surface flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className={cn(
                    "rounded-full px-2.5 py-0.5 font-bold",
                    quiz.scope === "final-assessment"
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                      : "bg-indigo-500/15 text-indigo-500"
                  )}>
                    {quiz.scope === "final-assessment" ? "Capstone Assessment" : quiz.level}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {quiz.questions.length} Qs • {Math.round(quiz.timeLimitSeconds / 60)} min
                  </span>
                </div>
                <h2 className="text-lg font-bold">{quiz.title}</h2>
                <p className="mt-1.5 text-xs leading-5 text-[var(--text-secondary)]">
                  {quiz.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <div className="text-xs text-[var(--text-muted)]">
                  {best !== null ? (
                    <span>Best: <strong className={best >= quiz.passPercentage ? "text-emerald-500" : "text-amber-500"}>{Math.round(best)}%</strong> ({attempts.length} tries)</span>
                  ) : (
                    <span>Not attempted yet</span>
                  )}
                </div>
                <button
                  onClick={() => startQuiz(quiz)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <HelpCircle className="h-3.5 w-3.5" /> Start Quiz
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
