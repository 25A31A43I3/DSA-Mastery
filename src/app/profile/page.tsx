"use client";

import { useMemo } from "react";
import { Award, Crown, Flame, Lock, Trophy } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { BADGES } from "@/data/badges";
import { PATTERN_META } from "@/data/catalog-meta";
import { addDaysToDateKey, cn, getLocalDateKey } from "@/lib/utils";

export default function ProfilePage() {
  const { store, stats } = useApp();
  const timeZone = store.settings.timezone || "Asia/Kolkata";
  const todayKey = getLocalDateKey(new Date(), timeZone);

  // 28-day Activity Heatmap
  const calendarDays = useMemo(() => {
    const arr: { date: string; minutes: number; meaningful: boolean }[] = [];
    for (let i = 27; i >= 0; i--) {
      const date = addDaysToDateKey(todayKey, -i);
      const rec = store.dailyActivity[date];
      arr.push({
        date,
        minutes: rec?.minutesSpent ?? 0,
        meaningful: Boolean(rec?.isMeaningfulDay),
      });
    }
    return arr;
  }, [store.dailyActivity, todayKey]);

  const visibleBadges = BADGES.filter((b) => !b.isSecret);
  const secretBadge = BADGES.find((b) => b.isSecret)!;
  const secretUnlocked = Boolean(store.unlockedBadges[secretBadge.id] || stats.isSecretBadgeUnlocked);

  return (
    <div className="space-y-6">
      {/* Profile Hero */}
      <section className="card-surface flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-3xl font-extrabold text-white shadow-xl shadow-indigo-500/25">
          {store.profile.name.slice(0, 1).toUpperCase()}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold">{store.profile.name}</h1>
          <p className="text-sm text-[var(--text-secondary)]">{store.profile.bio}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-indigo-500/15 px-3 py-1 font-bold text-indigo-500">
              {store.profile.learningLevel}
            </span>
            <span className="rounded-full bg-[var(--bg-surface-muted)] px-3 py-1 text-[var(--text-muted)]">
              Joined {new Date(store.profile.joinedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-center">
          <div>
            <div className="flex items-center justify-center gap-1 text-2xl font-extrabold text-amber-500">
              <Flame className="h-5 w-5 fill-amber-500" /> {stats.currentStreak}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Current Streak</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold">{stats.longestStreak}</div>
            <div className="text-[11px] text-[var(--text-muted)]">Longest Streak</div>
          </div>
        </div>
      </section>

      {/* Core Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Overall Progress" value={`${stats.overallCompletionPct}%`} />
        <StatCard label="Problems Solved" value={`${stats.problemsSolved}`} sub={`E:${stats.easySolved} • M:${stats.mediumSolved} • H:${stats.hardSolved}`} />
        <StatCard label="Patterns Completed" value={`${stats.patternsCompleted}/${PATTERN_META.length}`} />
        <StatCard label="Average Quiz Score" value={`${stats.averageQuizScore}%`} sub={`${store.quizAttempts.length} attempts`} />
      </section>

      {/* 28-Day Heatmap + Strong/Weak Topics */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card-surface rounded-2xl p-6 lg:col-span-2">
          <h2 className="mb-1 text-base font-bold">28-Day Activity Calendar</h2>
          <p className="mb-4 text-xs text-[var(--text-muted)]">
            A day only lights up after a meaningful activity (lesson, quiz, coding run, problem, or revision).
          </p>
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.minutes}m studied`}
                className={cn(
                  "flex aspect-square flex-col items-center justify-center rounded-lg border text-[10px] font-semibold",
                  !day.meaningful
                    ? "border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-muted)]"
                    : day.minutes >= 60
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : day.minutes >= 25
                    ? "border-emerald-500/70 bg-emerald-500/50 text-white"
                    : "border-emerald-500/40 bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
                )}
              >
                {day.date.slice(8)}
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4 rounded-2xl p-6">
          <h2 className="text-base font-bold">Topic Performance</h2>
          <div>
            <div className="mb-1.5 text-xs font-bold text-emerald-500">Strong Topics</div>
            {stats.strongTopics.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">Take a quiz to discover your strengths.</p>
            ) : (
              <ul className="space-y-1 text-xs">
                {stats.strongTopics.map((t) => (
                  <li key={t.name} className="flex justify-between">
                    <span>{t.name}</span>
                    <span className="font-bold text-emerald-500">{t.score}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <div className="mb-1.5 text-xs font-bold text-rose-500">Topics to Revise</div>
            {stats.weakTopics.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No weak topics flagged yet.</p>
            ) : (
              <ul className="space-y-1 text-xs">
                {stats.weakTopics.map((t) => (
                  <li key={t.name} className="flex justify-between">
                    <span>{t.name}</span>
                    <span className="font-bold text-rose-500">{t.score}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Achievement Badges */}
      <section className="card-surface space-y-5 rounded-2xl p-6">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <Award className="h-5 w-5 text-violet-500" /> Achievement Badges
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleBadges.map((b) => {
            const unlocked = Boolean(store.unlockedBadges[b.id]);
            return (
              <div
                key={b.id}
                className={cn(
                  "rounded-2xl border p-4 text-xs transition",
                  unlocked
                    ? "border-indigo-500/40 bg-indigo-500/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] opacity-60"
                )}
              >
                <div className="mb-2 flex items-center justify-between">
                  <Trophy
                    className="h-5 w-5"
                    style={{ color: unlocked ? b.accentColor : "#64748b" }}
                  />
                  <span className="text-[10px] font-bold uppercase">
                    {unlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
                <div className="text-sm font-bold">{b.title}</div>
                <p className="mt-1 text-[11px] leading-4 text-[var(--text-muted)]">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* SECRET SURPRISE FINAL BADGE — NEVER expose name/icon/description before unlock! */}
        <div
          className={cn(
            "rounded-2xl border-2 border-dashed p-6",
            secretUnlocked
              ? "border-amber-400 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-orange-500/15"
              : "border-[var(--border-strong)] bg-[var(--bg-surface-muted)]"
          )}
        >
          {secretUnlocked ? (
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-16 w-16 shrink-0 animate-badge-float items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-xl">
                <Crown className="h-9 w-9" />
              </div>
              <div>
                <span className="shimmer-gold inline-block rounded-full px-3 py-0.5 text-[10px] font-bold uppercase text-slate-950">
                  Final Secret Reward Unlocked
                </span>
                <h3 className="mt-1 text-xl font-extrabold">{secretBadge.title}</h3>
                <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                  {secretBadge.description}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/15 text-[var(--text-muted)] dark:bg-white/10">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold">??? — Hidden Mystery Reward</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Complete every mastery milestone to reveal this surprise reward. (
                  {stats.secretProgressSummary.completedConditions} /{" "}
                  {stats.secretProgressSummary.totalConditions} conditions satisfied)
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="card-surface rounded-2xl p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        {label}
      </div>
      <div className="mt-1 text-3xl font-extrabold">{value}</div>
      {sub && <div className="mt-1 text-xs text-[var(--text-muted)]">{sub}</div>}
    </div>
  );
}
