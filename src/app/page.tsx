"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  Flame,
  HelpCircle,
  Layers,
  Lock,
  Play,
  RefreshCw,
  Target,
  Trophy,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { BADGES } from "@/data/badges";
import {
  CORE_PROBLEM_META,
  LESSON_META,
  PATTERN_META,
  PROBLEM_META,
} from "@/data/catalog-meta";
import { ROADMAP_STAGES } from "@/data/roadmap";
import { addDaysToDateKey, getLocalDateKey } from "@/lib/utils";

const WeeklyActivityChart = dynamic(
  () =>
    import("@/components/dashboard/weekly-activity-chart").then(
      (m) => m.WeeklyActivityChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-60 w-full animate-pulse items-center justify-center rounded-xl bg-[var(--bg-surface-muted)] text-xs text-[var(--text-muted)]">
        Loading activity graph...
      </div>
    ),
  }
);

export default function DashboardPage() {
  const { store, stats } = useApp();
  const timeZone = store.settings.timezone || "Asia/Kolkata";
  const todayKey = getLocalDateKey(new Date(), timeZone);

  const currentStage =
    ROADMAP_STAGES.find((s) => s.stageNumber === stats.currentStageNumber) ??
    ROADMAP_STAGES[0];

  // Deterministic Daily Challenge picked from the 200 core problems
  const dailyChallenge = useMemo(() => {
    const daySeed = Number(todayKey.replace(/-/g, ""));
    return CORE_PROBLEM_META[daySeed % CORE_PROBLEM_META.length];
  }, [todayKey]);

  // Last 7 days chart data calculated from real stored dailyActivity
  const weeklyData = useMemo(() => {
    const days: { label: string; date: string; minutes: number; solved: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const dateKey = addDaysToDateKey(todayKey, -i);
      const rec = store.dailyActivity[dateKey];
      const d = new Date(`${dateKey}T12:00:00Z`);
      const label = d.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
      days.push({
        label,
        date: dateKey,
        minutes: rec?.minutesSpent ?? 0,
        solved: rec?.problemsSolved ?? 0,
      });
    }
    return days;
  }, [store.dailyActivity, todayKey]);

  const upcomingRevisions = store.revisionTasks
    .filter((t) => t.status === "pending")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const unlockedList = BADGES.filter((b) => Boolean(store.unlockedBadges[b.id]))
    .sort((a, b) =>
      (store.unlockedBadges[b.id] || "").localeCompare(store.unlockedBadges[a.id] || "")
    )
    .slice(0, 4);

  const goalMinutesPct = Math.min(
    100,
    Math.round((stats.todayMinutes / Math.max(1, store.settings.dailyGoalMinutes)) * 100)
  );
  const goalProblemsPct = Math.min(
    100,
    Math.round((stats.todayProblemsSolved / Math.max(1, store.settings.dailyGoalProblems)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Hero Welcome & Continue Learning */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-6 text-white shadow-xl shadow-indigo-950/20 sm:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Compass className="h-3.5 w-3.5" />
              Stage {currentStage.stageNumber} of {ROADMAP_STAGES.length} • {currentStage.title}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {store.profile.name}!
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">
              Learn DSA. Understand Patterns. Master Problem Solving — with beginner-friendly English and Simple Telugu explanations.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={store.lastVisitedRoute || "/foundations"}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg transition hover:bg-indigo-50"
              >
                <Play className="h-4 w-4 fill-indigo-700" />
                Continue Learning
              </Link>
              <Link
                href="/compiler"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <Code2 className="h-4 w-4" /> Open C++ Compiler
              </Link>
              <Link
                href="/ai-tutor"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Ask AI Tutor
              </Link>
            </div>
          </div>

          {/* Overall Course Ring Card */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-medium text-indigo-100">
              <span>Overall Course Completion</span>
              <span className="font-bold text-white">{stats.overallCompletionPct}%</span>
            </div>
            <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-black/25">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300 transition-all duration-500"
                style={{ width: `${Math.max(2, stats.overallCompletionPct)}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-black/20 p-3">
                <div className="text-indigo-200">C++ Foundations</div>
                <div className="mt-0.5 text-lg font-bold">
                  {stats.lessonsCompleted}/{LESSON_META.length}
                </div>
              </div>
              <div className="rounded-xl bg-black/20 p-3">
                <div className="text-indigo-200">Patterns Mastered</div>
                <div className="mt-0.5 text-lg font-bold">
                  {stats.patternsCompleted}/{PATTERN_META.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Problems Solved
            </span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{stats.problemsSolved}</span>
            <span className="text-xs text-[var(--text-muted)]">
              / {PROBLEM_META.length} ({stats.problemsAttempted} attempted)
            </span>
          </div>
          <div className="mt-3 flex gap-2 text-[11px] font-semibold">
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
              E {stats.easySolved}/{stats.easyTotal}
            </span>
            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-amber-600 dark:text-amber-400">
              M {stats.mediumSolved}/{stats.mediumTotal}
            </span>
            <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-rose-600 dark:text-rose-400">
              H {stats.hardSolved}/{stats.hardTotal}
            </span>
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Learning Streak
            </span>
            <Flame className="h-5 w-5 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{stats.currentStreak}</span>
            <span className="text-sm text-[var(--text-muted)]">days</span>
          </div>
          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            Longest streak: <strong className="text-[var(--text-primary)]">{stats.longestStreak} days</strong>
          </p>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Today&apos;s Learning Goal
            </span>
            <Target className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="mt-3 space-y-2.5 text-xs">
            <div>
              <div className="mb-1 flex justify-between">
                <span>Study Time</span>
                <span className="font-semibold">
                  {stats.todayMinutes} / {store.settings.dailyGoalMinutes}m
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: `${goalMinutesPct}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between">
                <span>Problems Solved</span>
                <span className="font-semibold">
                  {stats.todayProblemsSolved} / {store.settings.dailyGoalProblems}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${goalProblemsPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Quiz Accuracy
            </span>
            <Trophy className="h-5 w-5 text-violet-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{stats.averageQuizScore}%</span>
            <span className="text-xs text-[var(--text-muted)]">avg</span>
          </div>
          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            {store.quizAttempts.length} quizzes taken • Best: <strong>{stats.highestQuizScore}%</strong>
          </p>
        </div>
      </section>

      {/* Weekly Activity Chart + Daily Challenge */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface rounded-2xl p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold">Weekly Activity Graph</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Actual minutes studied over the past 7 days ({timeZone})
              </p>
            </div>
            <Link href="/profile" className="text-xs font-semibold text-indigo-500 hover:underline">
              Full calendar →
            </Link>
          </div>
          <WeeklyActivityChart data={weeklyData} />
        </div>

        {/* Daily Coding Challenge */}
        <div className="card-surface flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                Daily Coding Challenge
              </span>
              <span
                className={
                  dailyChallenge.difficulty === "Easy"
                    ? "text-xs font-bold text-emerald-500"
                    : dailyChallenge.difficulty === "Medium"
                    ? "text-xs font-bold text-amber-500"
                    : "text-xs font-bold text-rose-500"
                }
              >
                {dailyChallenge.difficulty}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold leading-snug">
              #{dailyChallenge.leetcodeNumber}. {dailyChallenge.title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">
              {dailyChallenge.shortDescription}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                {dailyChallenge.primaryPatternSlug.replace(/-/g, " ")}
              </span>
              {dailyChallenge.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <Link
              href={`/dsa-sheet?search=${encodeURIComponent(dailyChallenge.title)}`}
              className="flex-1 rounded-xl bg-indigo-600 px-3 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Practice Now
            </Link>
            <a
              href={dailyChallenge.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] px-3 py-2.5 text-xs font-semibold hover:bg-[var(--bg-surface-muted)]"
            >
              LC <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Row: Recent Activity, Upcoming Revisions, Badges */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="card-surface rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold">
            <Layers className="h-4 w-4 text-indigo-500" /> Recent Activity
          </h2>
          {store.recentActivity.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-muted)]">
              No activity recorded yet. Complete Lesson 1 or run your first C++ program to start your streak!
            </div>
          ) : (
            <div className="space-y-2.5">
              {store.recentActivity.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-2 rounded-xl bg-[var(--bg-surface-muted)] p-3 text-xs"
                >
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-[var(--text-muted)]">{item.detail}</div>
                  </div>
                  <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Revisions */}
        <div className="card-surface rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <RefreshCw className="h-4 w-4 text-amber-500" /> Upcoming Revisions
            </h2>
            <Link href="/revision" className="text-xs font-semibold text-indigo-500 hover:underline">
              Open →
            </Link>
          </div>
          {upcomingRevisions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-muted)]">
              No pending revisions. Spaced repetition tasks appear automatically after completing patterns or quizzes.
            </div>
          ) : (
            <div className="space-y-2.5">
              {upcomingRevisions.map((task) => (
                <div key={task.id} className="rounded-xl bg-[var(--bg-surface-muted)] p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{task.title}</span>
                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      {task.intervalDays}d
                    </span>
                  </div>
                  <div className="mt-0.5 text-[var(--text-muted)]">Due {task.dueDate}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Earned Badges + Mystery Secret Reward indicator */}
        <div className="card-surface flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <Award className="h-4 w-4 text-violet-500" /> Recent Badges
              </h2>
              <Link href="/profile" className="text-xs font-semibold text-indigo-500 hover:underline">
                View all →
              </Link>
            </div>
            {unlockedList.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-5 text-center text-xs text-[var(--text-muted)]">
                Complete your first lesson, code run, or problem solve to unlock your first badge!
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {unlockedList.map((b) => (
                  <div key={b.id} className="rounded-xl bg-[var(--bg-surface-muted)] p-3 text-xs">
                    <div className="font-bold">{b.isSecret ? b.title : b.title}</div>
                    <div className="mt-0.5 line-clamp-2 text-[11px] text-[var(--text-muted)]">
                      {b.description}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Subtle locked mystery reward — NO name, design, or description revealed */}
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-3 text-xs">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
              {stats.isSecretBadgeUnlocked ? (
                <Trophy className="h-4 w-4" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1">
              <div className="font-semibold">
                {stats.isSecretBadgeUnlocked ? "Final Reward Unlocked!" : "Locked Mystery Reward"}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {stats.isSecretBadgeUnlocked
                  ? "View your special reward in My Profile."
                  : `${stats.secretProgressSummary.completedConditions}/${stats.secretProgressSummary.totalConditions} mastery milestones met`}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
        </div>
      </section>

      {/* Quick Jump Strip */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/roadmap" className="card-surface flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-indigo-500/50">
          <div>
            <div className="text-sm font-bold">22-Stage Roadmap</div>
            <div className="text-xs text-[var(--text-muted)]">Guided beginner → advanced</div>
          </div>
          <ArrowRight className="h-4 w-4 text-indigo-500" />
        </Link>
        <Link href="/patterns" className="card-surface flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-indigo-500/50">
          <div>
            <div className="text-sm font-bold">20 DSA Patterns</div>
            <div className="text-xs text-[var(--text-muted)]">13-section notes + dry runs</div>
          </div>
          <ArrowRight className="h-4 w-4 text-indigo-500" />
        </Link>
        <Link href="/dsa-sheet" className="card-surface flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-indigo-500/50">
          <div>
            <div className="text-sm font-bold">200+ LeetCode Sheet</div>
            <div className="text-xs text-[var(--text-muted)]">6E / 3M / 1H per pattern</div>
          </div>
          <ArrowRight className="h-4 w-4 text-indigo-500" />
        </Link>
        <Link href="/quizzes" className="card-surface flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-indigo-500/50">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-violet-500" />
            <div>
              <div className="text-sm font-bold">Pattern Quizzes</div>
              <div className="text-xs text-[var(--text-muted)]">Timed + Telugu explanations</div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-indigo-500" />
        </Link>
      </section>
    </div>
  );
}
