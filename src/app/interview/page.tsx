"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Briefcase, CheckCircle2, Clock, Code2, Eye, EyeOff, Lightbulb, Play, Search } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { BilingualExplanation } from "@/components/ui/bilingual-block";
import { INTERVIEW_QUESTIONS, INTERVIEW_TOPICS } from "@/data/interview-prep";
import { cn } from "@/lib/utils";
import type { InterviewQuestion } from "@/types/dsa";

const PAGE_SIZE = 20;

export default function InterviewPrepPage() {
  const { recordMockInterviewComplete } = useApp();
  const [catFilter, setCatFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [mockActive, setMockActive] = useState(false);
  const [mockSet, setMockSet] = useState<InterviewQuestion[]>(() => INTERVIEW_QUESTIONS.slice(0, 4));
  const [mockIdx, setMockIdx] = useState(0);
  const [mockHintShown, setMockHintShown] = useState(false);
  const [mockSeconds, setMockSeconds] = useState(1800);
  const [mockNotes, setMockNotes] = useState("");
  const [mockDone, setMockDone] = useState(false);

  useEffect(() => {
    if (!mockActive || mockDone || mockSeconds <= 0) return;
    const id = setInterval(() => setMockSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [mockActive, mockDone, mockSeconds]);

  const categories = [
    "All",
    "Conceptual",
    "Pattern Identification",
    "Complexity",
    "C++ STL",
    "Follow-up",
    "Coding Challenge",
  ];
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (catFilter !== "All" && item.category !== catFilter) return false;
      if (topicFilter !== "All" && item.topic !== topicFilter) return false;
      if (diffFilter !== "All" && item.difficulty !== diffFilter) return false;
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.answerEn.toLowerCase().includes(q) ||
          (item.topic?.toLowerCase().includes(q) ?? false) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [catFilter, topicFilter, diffFilter, search]);

  const displayed = filtered.slice(0, visibleCount);

  const startMockInterview = () => {
    const pool = [...INTERVIEW_QUESTIONS];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setMockSet(pool.slice(0, 4));
    setMockActive(true);
    setMockIdx(0);
    setMockDone(false);
    setMockHintShown(false);
    setMockNotes("");
    setMockSeconds(1800);
  };

  if (mockActive) {
    const q = mockSet[mockIdx];
    const m = Math.floor(mockSeconds / 60);
    const s = mockSeconds % 60;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Timed Mock Interview Mode</h1>
            <p className="text-xs text-[var(--text-muted)]">
              Question {mockIdx + 1} of {mockSet.length} • Practice explaining aloud before revealing hints
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="card-surface inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-mono text-sm font-bold text-amber-500">
              <Clock className="h-4 w-4" />
              {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
            </span>
            <button
              onClick={() => setMockActive(false)}
              className="rounded-xl border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold"
            >
              Exit Mock
            </button>
          </div>
        </div>

        {mockDone ? (
          <div className="card-surface space-y-4 rounded-2xl p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <h2 className="text-xl font-extrabold">Mock Interview Complete!</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              You finished {mockSet.length} interview questions with {Math.floor(mockSeconds / 60)}m {mockSeconds % 60}s remaining.
            </p>
            <button
              onClick={() => {
                setMockActive(false);
                setMockDone(false);
              }}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Return to Interview Prep
            </button>
          </div>
        ) : (
          <div className="card-surface space-y-5 rounded-2xl p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-bold text-indigo-500">
                {q.category}
              </span>
              <span className="rounded-full bg-[var(--bg-surface-muted)] px-2.5 py-0.5 font-semibold">
                {q.difficulty}
              </span>
              <span className="text-[var(--text-muted)]">{q.sourceType}</span>
            </div>

            <h2 className="text-lg font-bold">{q.question}</h2>

            <textarea
              rows={6}
              value={mockNotes}
              onChange={(e) => setMockNotes(e.target.value)}
              placeholder="Draft your explanation, complexity analysis, or C++ pseudocode here..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 font-mono text-xs outline-none focus:border-indigo-500"
            />

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setMockHintShown((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-600 dark:text-amber-300"
              >
                <Lightbulb className="h-4 w-4" />
                {mockHintShown ? "Hide Reference Answer" : "Reveal Hint / Reference Answer"}
              </button>
              <Link
                href="/compiler"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold"
              >
                <Code2 className="h-4 w-4" /> Open C++ Compiler
              </Link>
            </div>

            {mockHintShown && (
              <div className="card-muted rounded-xl p-4">
                <BilingualExplanation english={q.answerEn} telugu={q.answerTe} />
              </div>
            )}

            <div className="flex justify-end gap-2 border-t border-[var(--border-subtle)] pt-4">
              {mockIdx < mockSet.length - 1 ? (
                <button
                  onClick={() => {
                    setMockIdx((i) => i + 1);
                    setMockHintShown(false);
                    setMockNotes("");
                  }}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white"
                >
                  Next Question →
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMockDone(true);
                    recordMockInterviewComplete();
                  }}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white"
                >
                  Finish Mock Interview
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
            Stage 22 • Career Readiness
          </span>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            <Briefcase className="h-6 w-6 text-indigo-500" /> Interview Preparation
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Conceptual Q&A, C++ STL mastery, complexity drills, follow-ups, and timed mock interview practice. Verified classics are clearly distinguished from general interview-style practice.
          </p>
        </div>

        <button
          onClick={startMockInterview}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-indigo-700"
        >
          <Play className="h-4 w-4 fill-white" /> Start Timed Mock Interview
        </button>
      </div>

      {/* Search, Topic & Difficulty Filters */}
      <div className="card-surface grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={`Search all ${INTERVIEW_QUESTIONS.length} interview questions...`}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={topicFilter}
          onChange={(e) => {
            setTopicFilter(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="All">All Topics</option>
          {INTERVIEW_TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={diffFilter}
          onChange={(e) => {
            setDiffFilter(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs outline-none"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCatFilter(c);
                setVisibleCount(PAGE_SIZE);
              }}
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
        <span className="text-xs text-[var(--text-muted)]">
          Showing <strong>{displayed.length}</strong> of <strong>{filtered.length}</strong> ({INTERVIEW_QUESTIONS.length} total)
        </span>
      </div>

      <div className="space-y-4">
        {displayed.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            No interview questions match your current filters.
          </div>
        ) : displayed.map((item) => {
          const open = Boolean(revealed[item.id]);
          return (
            <div key={item.id} className="card-surface rounded-2xl p-6">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                {item.topic && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                    {item.topic}
                  </span>
                )}
                <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-bold text-indigo-500">
                  {item.category}
                </span>
                <span className="rounded-full bg-[var(--bg-surface-muted)] px-2.5 py-0.5 font-semibold">
                  {item.difficulty}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                  {item.sourceType}
                </span>
              </div>
              <h2 className="text-base font-bold">{item.question}</h2>
              {item.followUp && (
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                  <strong>Common Follow-up:</strong> {item.followUp}
                </p>
              )}

              <button
                onClick={() => setRevealed((p) => ({ ...p, [item.id]: !p[item.id] }))}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--bg-surface-muted)]"
              >
                {open ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {open ? "Hide Answer" : "Reveal Answer & Telugu Explanation"}
              </button>

              {open && (
                <div className="card-muted mt-4 rounded-xl p-4">
                  <BilingualExplanation english={item.answerEn} telugu={item.answerTe} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length > visibleCount && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-2.5 text-xs font-bold transition hover:bg-[var(--bg-surface-muted)]"
          >
            Load More Questions ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
