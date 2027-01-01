"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BADGES } from "@/data/badges";
import { LESSON_META, PATTERN_META, PROBLEM_META, QUIZ_META } from "@/data/catalog-meta";
import {
  computeDashboardStats,
  createInitialUserStore,
  evaluateNewlyUnlockedBadges,
  type ComputedStats,
} from "@/lib/progress-engine";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { addDaysToDateKey, getLocalDateKey } from "@/lib/utils";
import type {
  AiConversationRecord,
  AiMessageRecord,
  AiTutorMode,
  BadgeDefinition,
  LanguagePref,
  MistakeEntry,
  PersonalNote,
  ProblemStatus,
  QuizAttemptRecord,
  RevisionTaskRecord,
  UserProfileState,
  UserProgressStore,
  UserSettingsState,
} from "@/types/dsa";

const STORAGE_KEY = "dsa_mastery_workspace_v1";
const LOCAL_OPT_IN_KEY = "dsa_mastery_local_mode_accepted";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "success" | "info" | "warning" | "error";
}

interface AppContextValue {
  store: UserProgressStore;
  stats: ComputedStats;
  isHydrated: boolean;
  supabaseReady: boolean;
  isAuthenticated: boolean;
  isLocalPreview: boolean;
  userEmail: string | null;
  enterLocalPreview: () => void;
  signOut: () => Promise<void>;
  toggleTheme: () => void;
  updateSettings: (partial: Partial<UserSettingsState>) => void;
  updateProfile: (partial: Partial<UserProfileState>) => void;
  markLessonComplete: (lessonId: string, minutes?: number) => void;
  togglePatternComplete: (patternSlug: string) => void;
  updateProblemStatus: (problemId: string, status: ProblemStatus, codeCpp?: string) => void;
  toggleProblemBookmark: (problemId: string) => void;
  saveProblemCodeDraft: (problemId: string, codeCpp: string) => void;
  addNote: (note: Omit<PersonalNote, "id" | "createdAt" | "updatedAt">) => void;
  deleteNote: (id: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, "id" | "completedAt">) => void;
  recordCompilerRun: (minutes?: number) => void;
  recordMockInterviewComplete: () => void;
  addRevisionTask: (task: Omit<RevisionTaskRecord, "id" | "createdAt" | "status">) => void;
  completeRevisionTask: (taskId: string) => void;
  deleteRevisionTask: (taskId: string) => void;
  addMistake: (entry: Omit<MistakeEntry, "id" | "createdAt" | "updatedAt">) => void;
  updateMistake: (id: string, partial: Partial<MistakeEntry>) => void;
  deleteMistake: (id: string) => void;
  upsertAiConversation: (conv: AiConversationRecord) => void;
  deleteAiConversation: (id: string) => void;
  markAiMessageSaved: (convId: string, msgId: string) => void;
  setLastVisited: (route: string, title: string) => void;
  exportWorkspaceJson: () => string;
  resetAllProgress: () => void;
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, description?: string, tone?: ToastItem["tone"]) => void;
  celebratingBadge: BadgeDefinition | null;
  dismissCelebration: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const supabaseReady = isSupabaseConfigured();
  const [store, setStore] = useState<UserProgressStore>(() => createInitialUserStore());
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLocalPreview, setIsLocalPreview] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [celebratingBadge, setCelebratingBadge] = useState<BadgeDefinition | null>(null);
  const supabaseRef = useRef(supabaseReady ? createClient() : null);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastItem["tone"] = "success") => {
      const id = makeId("toast");
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Hydrate state from localStorage and/or Supabase session
  useEffect(() => {
    let active = true;

    async function hydrate() {
      // Load local copy first for instant paint
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<UserProgressStore>;
          if (active) {
            setStore((prev) => {
              const savedModel = parsed.settings?.aiPreferredModel;
              const migratedModel =
                savedModel === "gemini-2.5-flash" ? "" : savedModel ?? prev.settings.aiPreferredModel;
              return {
                ...prev,
                ...parsed,
                profile: { ...prev.profile, ...(parsed.profile ?? {}) },
                settings: {
                  ...prev.settings,
                  ...(parsed.settings ?? {}),
                  aiPreferredModel: migratedModel,
                  secretBadgeRules: {
                    ...prev.settings.secretBadgeRules,
                    ...(parsed.settings?.secretBadgeRules ?? {}),
                  },
                },
              };
            });
          }
        }
        if (window.localStorage.getItem(LOCAL_OPT_IN_KEY) === "true" && !supabaseReady) {
          if (active) setIsLocalPreview(true);
        }
      } catch {
        // ignore storage parse failure
      }

      // Sync with Supabase if configured
      const supabase = supabaseRef.current;
      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user && active) {
          setIsAuthenticated(true);
          setUserEmail(user.email ?? null);

          // Load profile & settings from Supabase
          const [{ data: profileRow }, { data: settingsRow }, { data: lpRows }, { data: paRows }] =
            await Promise.all([
              supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
              supabase.from("user_settings").select("*").eq("user_id", user.id).maybeSingle(),
              supabase.from("lesson_progress").select("*").eq("user_id", user.id),
              supabase.from("problem_attempts").select("*").eq("user_id", user.id),
            ]);

          if (active) {
            setStore((prev) => {
              const next = { ...prev };
              if (profileRow) {
                next.profile = {
                  name: profileRow.full_name || prev.profile.name,
                  email: profileRow.email || user.email || "",
                  avatarUrl: profileRow.avatar_url || undefined,
                  learningLevel: profileRow.learning_level || prev.profile.learningLevel,
                  bio: profileRow.bio || "",
                  joinedAt: profileRow.joined_at || prev.profile.joinedAt,
                };
              }
              if (settingsRow) {
                next.settings = {
                  theme: settingsRow.theme === "light" ? "light" : "dark",
                  primaryLanguage: settingsRow.primary_language === "te" ? "te" : "en",
                  showTeluguByDefault: Boolean(settingsRow.show_telugu_by_default),
                  dailyGoalMinutes: settingsRow.daily_goal_minutes ?? 60,
                  dailyGoalProblems: settingsRow.daily_goal_problems ?? 2,
                  timezone: settingsRow.timezone ?? "Asia/Kolkata",
                  editorFontSize: settingsRow.editor_font_size ?? 14,
                  cppStandard: settingsRow.cpp_standard === "cpp20" ? "cpp20" : "cpp17",
                  aiDefaultMode: (settingsRow.ai_default_mode as AiTutorMode) || "hint",
                  aiPreferredModel:
                    settingsRow.ai_preferred_model === "gemini-2.5-flash"
                      ? ""
                      : settingsRow.ai_preferred_model || "",
                  secretBadgeRules: {
                    ...prev.settings.secretBadgeRules,
                    ...(settingsRow.secret_badge_rules || {}),
                  },
                };
              }
              if (lpRows && lpRows.length > 0) {
                const map = { ...next.lessonProgress };
                for (const r of lpRows) {
                  map[r.lesson_id] = {
                    status: r.status === "completed" ? "completed" : "in_progress",
                    completedAt: r.completed_at ?? undefined,
                    timeSpentMinutes: r.time_spent_minutes ?? 0,
                    lastViewedAt: r.last_viewed_at ?? new Date().toISOString(),
                  };
                }
                next.lessonProgress = map;
              }
              if (paRows && paRows.length > 0) {
                const map = { ...next.problemAttempts };
                for (const r of paRows) {
                  map[r.problem_id] = {
                    problemId: r.problem_id,
                    status: r.status as ProblemStatus,
                    isBookmarked: Boolean(r.is_bookmarked),
                    attemptCount: r.attempt_count ?? 0,
                    lastCodeCpp: r.last_code_cpp ?? "",
                    lastVerdict: r.last_verdict ?? undefined,
                    timeSpentMinutes: r.time_spent_minutes ?? 0,
                    solvedAt: r.solved_at ?? undefined,
                    lastAttemptedAt: r.last_attempted_at ?? new Date().toISOString(),
                  };
                }
                next.problemAttempts = map;
              }
              return next;
            });
          }
        }
      }

      if (active) setIsHydrated(true);
    }

    hydrate();
    return () => {
      active = false;
    };
  }, [supabaseReady]);

  // Apply light/dark theme class to <html>
  useEffect(() => {
    if (!isHydrated) return;
    const root = document.documentElement;
    if (store.settings.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [store.settings.theme, isHydrated]);

  // Persist to localStorage (debounced so rapid interactions never block UI thread, flushed on unload)
  useEffect(() => {
    if (!isHydrated) return;
    const save = () => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      } catch {
        // ignore quota error
      }
    };
    const timer = window.setTimeout(save, 200);
    window.addEventListener("beforeunload", save);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeunload", save);
    };
  }, [store, isHydrated]);

  const stats = useMemo(
    () =>
      computeDashboardStats(
        store,
        PROBLEM_META,
        QUIZ_META,
        LESSON_META.length,
        PATTERN_META.length
      ),
    [store]
  );

  // Automatically unlock newly earned badges (including Secret Final Badge!)
  useEffect(() => {
    if (!isHydrated) return;
    const newIds = evaluateNewlyUnlockedBadges(store, stats);
    if (newIds.length === 0) return;

    const now = new Date().toISOString();
    setStore((prev) => {
      const updated = { ...prev.unlockedBadges };
      const addedActivity = [...prev.recentActivity];
      for (const id of newIds) {
        updated[id] = now;
        const badge = BADGES.find((b) => b.id === id);
        if (badge) {
          addedActivity.unshift({
            id: makeId("act"),
            type: "badge",
            title: badge.isSecret ? "Secret Reward Unlocked!" : `Badge Earned: ${badge.title}`,
            detail: badge.description,
            timestamp: now,
          });
        }
      }
      return {
        ...prev,
        unlockedBadges: updated,
        recentActivity: addedActivity.slice(0, 40),
      };
    });

    const secretId = newIds.find((id) => BADGES.find((b) => b.id === id)?.isSecret);
    if (secretId) {
      const secretBadge = BADGES.find((b) => b.id === secretId)!;
      setCelebratingBadge(secretBadge);
    } else {
      const firstBadge = BADGES.find((b) => b.id === newIds[0]);
      if (firstBadge) {
        pushToast(`Badge Unlocked: ${firstBadge.title}`, firstBadge.description, "success");
      }
    }
  }, [isHydrated, stats, store, pushToast]);

  const mutateDaily = useCallback(
    (
      prev: UserProgressStore,
      delta: Partial<{
        minutesSpent: number;
        lessonsCompleted: number;
        problemsAttempted: number;
        problemsSolved: number;
        quizzesCompleted: number;
        revisionsCompleted: number;
        compilerRuns: number;
      }>,
      meaningful = true
    ) => {
      const dateKey = getLocalDateKey(new Date(), prev.settings.timezone || "Asia/Kolkata");
      const existing = prev.dailyActivity[dateKey] ?? {
        date: dateKey,
        minutesSpent: 0,
        lessonsCompleted: 0,
        problemsAttempted: 0,
        problemsSolved: 0,
        quizzesCompleted: 0,
        revisionsCompleted: 0,
        compilerRuns: 0,
        isMeaningfulDay: false,
      };
      return {
        ...prev.dailyActivity,
        [dateKey]: {
          ...existing,
          minutesSpent: existing.minutesSpent + (delta.minutesSpent ?? 0),
          lessonsCompleted: existing.lessonsCompleted + (delta.lessonsCompleted ?? 0),
          problemsAttempted: existing.problemsAttempted + (delta.problemsAttempted ?? 0),
          problemsSolved: existing.problemsSolved + (delta.problemsSolved ?? 0),
          quizzesCompleted: existing.quizzesCompleted + (delta.quizzesCompleted ?? 0),
          revisionsCompleted: existing.revisionsCompleted + (delta.revisionsCompleted ?? 0),
          compilerRuns: existing.compilerRuns + (delta.compilerRuns ?? 0),
          isMeaningfulDay: existing.isMeaningfulDay || meaningful,
        },
      };
    },
    []
  );

  const enterLocalPreview = useCallback(() => {
    window.localStorage.setItem(LOCAL_OPT_IN_KEY, "true");
    setIsLocalPreview(true);
  }, []);

  const signOut = useCallback(async () => {
    const supabase = supabaseRef.current;
    if (supabase) {
      await supabase.auth.signOut();
      setIsAuthenticated(false);
      setUserEmail(null);
      window.location.href = "/login";
    } else {
      window.localStorage.removeItem(LOCAL_OPT_IN_KEY);
      setIsLocalPreview(false);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setStore((prev) => {
      const nextTheme = prev.settings.theme === "dark" ? "light" : "dark";
      const supabase = supabaseRef.current;
      if (supabase && isAuthenticated) {
        supabase.auth.getUser().then(({ data }) => {
          if (data.user) {
            supabase
              .from("user_settings")
              .upsert({ user_id: data.user.id, theme: nextTheme });
          }
        });
      }
      return { ...prev, settings: { ...prev.settings, theme: nextTheme } };
    });
  }, [isAuthenticated]);

  const updateSettings = useCallback(
    (partial: Partial<UserSettingsState>) => {
      setStore((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...partial,
          secretBadgeRules: {
            ...prev.settings.secretBadgeRules,
            ...(partial.secretBadgeRules ?? {}),
          },
        },
      }));
      pushToast("Settings saved", "Your learning preferences were updated.");
    },
    [pushToast]
  );

  const updateProfile = useCallback(
    (partial: Partial<UserProfileState>) => {
      setStore((prev) => ({ ...prev, profile: { ...prev.profile, ...partial } }));
      pushToast("Profile updated");
    },
    [pushToast]
  );

  const markLessonComplete = useCallback(
    (lessonId: string, minutes = 20) => {
      const lesson = LESSON_META.find((l) => l.id === lessonId);
      const now = new Date().toISOString();
      setStore((prev) => {
        const alreadyDone = prev.lessonProgress[lessonId]?.status === "completed";
        const nextDaily = mutateDaily(prev, {
          minutesSpent: alreadyDone ? 0 : minutes,
          lessonsCompleted: alreadyDone ? 0 : 1,
        });
        return {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [lessonId]: {
              status: "completed",
              completedAt: now,
              timeSpentMinutes: (prev.lessonProgress[lessonId]?.timeSpentMinutes ?? 0) + minutes,
              lastViewedAt: now,
            },
          },
          dailyActivity: nextDaily,
          recentActivity: [
            {
              id: makeId("act"),
              type: "lesson" as const,
              title: `Completed Lesson: ${lesson?.title ?? lessonId}`,
              detail: `+${minutes}m study time`,
              timestamp: now,
            },
            ...prev.recentActivity,
          ].slice(0, 40),
        };
      });
      pushToast("Lesson completed!", lesson?.title ?? "Great progress.");
    },
    [mutateDaily, pushToast]
  );

  const togglePatternComplete = useCallback(
    (patternSlug: string) => {
      const pat = PATTERN_META.find((p) => p.slug === patternSlug);
      const now = new Date().toISOString();
      const todayKey = getLocalDateKey(new Date(), store.settings.timezone);

      setStore((prev) => {
        const exists = prev.patternCompletedSlugs.includes(patternSlug);
        const nextSlugs = exists
          ? prev.patternCompletedSlugs.filter((s) => s !== patternSlug)
          : [...prev.patternCompletedSlugs, patternSlug];

        // Auto-schedule Day-1 & Day-3 spaced repetition on completion
        const newRevisions: RevisionTaskRecord[] = exists
          ? []
          : [
              {
                id: makeId("rev"),
                itemType: "pattern",
                itemId: patternSlug,
                title: `Revise Pattern: ${pat?.title ?? patternSlug}`,
                intervalDays: 1,
                dueDate: addDaysToDateKey(todayKey, 1),
                priority: "normal",
                reason: "Day 1 spaced repetition after completing pattern",
                status: "pending",
                createdAt: now,
              },
              {
                id: makeId("rev"),
                itemType: "pattern",
                itemId: patternSlug,
                title: `Deep Review: ${pat?.title ?? patternSlug}`,
                intervalDays: 3,
                dueDate: addDaysToDateKey(todayKey, 3),
                priority: "normal",
                reason: "Day 3 spaced repetition checkpoint",
                status: "pending",
                createdAt: now,
              },
            ];

        return {
          ...prev,
          patternCompletedSlugs: nextSlugs,
          dailyActivity: exists ? prev.dailyActivity : mutateDaily(prev, { minutesSpent: 30 }),
          revisionTasks: [...newRevisions, ...prev.revisionTasks].slice(0, 120),
          recentActivity: exists
            ? prev.recentActivity
            : [
                {
                  id: makeId("act"),
                  type: "lesson" as const,
                  title: `Completed Pattern: ${pat?.title ?? patternSlug}`,
                  detail: "Scheduled 1-day and 3-day revisions",
                  timestamp: now,
                },
                ...prev.recentActivity,
              ].slice(0, 40),
        };
      });
      pushToast(
        store.patternCompletedSlugs.includes(patternSlug)
          ? "Pattern unmarked"
          : "Pattern mastered!",
        pat?.title
      );
    },
    [mutateDaily, pushToast, store.patternCompletedSlugs, store.settings.timezone]
  );

  const updateProblemStatus = useCallback(
    (problemId: string, status: ProblemStatus, codeCpp?: string) => {
      const prob = PROBLEM_META.find((p) => p.id === problemId);
      const now = new Date().toISOString();
      const todayKey = getLocalDateKey(new Date(), store.settings.timezone);

      setStore((prev) => {
        const existing = prev.problemAttempts[problemId];
        const wasSolved = existing?.status === "solved";
        const isNowSolved = status === "solved";
        const isAttempt = status !== "not_started";

        const nextRev =
          status === "needs_revision"
            ? [
                {
                  id: makeId("rev"),
                  itemType: "problem" as const,
                  itemId: problemId,
                  title: `Re-solve LC #${prob?.leetcodeNumber ?? ""}: ${prob?.title ?? problemId}`,
                  intervalDays: 1 as const,
                  dueDate: addDaysToDateKey(todayKey, 1),
                  priority: "high" as const,
                  reason: "Marked Needs Revision in DSA Sheet",
                  status: "pending" as const,
                  createdAt: now,
                },
                ...prev.revisionTasks,
              ]
            : prev.revisionTasks;

        return {
          ...prev,
          problemAttempts: {
            ...prev.problemAttempts,
            [problemId]: {
              problemId,
              status,
              isBookmarked: existing?.isBookmarked ?? false,
              attemptCount: (existing?.attemptCount ?? 0) + (isAttempt ? 1 : 0),
              lastCodeCpp: codeCpp ?? existing?.lastCodeCpp ?? "",
              timeSpentMinutes: (existing?.timeSpentMinutes ?? 0) + (isNowSolved && !wasSolved ? 20 : 5),
              solvedAt: isNowSolved ? now : existing?.solvedAt,
              lastAttemptedAt: now,
            },
          },
          revisionTasks: nextRev.slice(0, 120),
          dailyActivity: isAttempt
            ? mutateDaily(prev, {
                minutesSpent: isNowSolved && !wasSolved ? 20 : 5,
                problemsAttempted: !existing || existing.status === "not_started" ? 1 : 0,
                problemsSolved: isNowSolved && !wasSolved ? 1 : 0,
              })
            : prev.dailyActivity,
          recentActivity: isAttempt
            ? [
                {
                  id: makeId("act"),
                  type: "problem" as const,
                  title: `${status === "solved" ? "Solved" : status === "needs_revision" ? "Flagged for Revision" : "Attempted"}: ${prob?.title ?? problemId}`,
                  detail: `${prob?.difficulty ?? ""} • LC #${prob?.leetcodeNumber ?? ""}`,
                  timestamp: now,
                },
                ...prev.recentActivity,
              ].slice(0, 40)
            : prev.recentActivity,
        };
      });

      if (status === "solved") {
        pushToast("Problem solved!", prob?.title ?? "");
      }
    },
    [mutateDaily, pushToast, store.settings.timezone]
  );

  const toggleProblemBookmark = useCallback((problemId: string) => {
    setStore((prev) => {
      const existing = prev.problemAttempts[problemId];
      return {
        ...prev,
        problemAttempts: {
          ...prev.problemAttempts,
          [problemId]: {
            problemId,
            status: existing?.status ?? "not_started",
            isBookmarked: !(existing?.isBookmarked ?? false),
            attemptCount: existing?.attemptCount ?? 0,
            lastCodeCpp: existing?.lastCodeCpp ?? "",
            timeSpentMinutes: existing?.timeSpentMinutes ?? 0,
            solvedAt: existing?.solvedAt,
            lastAttemptedAt: existing?.lastAttemptedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const saveProblemCodeDraft = useCallback((problemId: string, codeCpp: string) => {
    setStore((prev) => {
      const existing = prev.problemAttempts[problemId];
      return {
        ...prev,
        problemAttempts: {
          ...prev.problemAttempts,
          [problemId]: {
            problemId,
            status: existing?.status ?? "attempted",
            isBookmarked: existing?.isBookmarked ?? false,
            attemptCount: existing?.attemptCount ?? 0,
            lastCodeCpp: codeCpp,
            timeSpentMinutes: existing?.timeSpentMinutes ?? 0,
            solvedAt: existing?.solvedAt,
            lastAttemptedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const addNote = useCallback(
    (note: Omit<PersonalNote, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      setStore((prev) => ({
        ...prev,
        notes: [
          { ...note, id: makeId("note"), createdAt: now, updatedAt: now },
          ...prev.notes,
        ],
      }));
      pushToast("Saved to notes");
    },
    [pushToast]
  );

  const deleteNote = useCallback((id: string) => {
    setStore((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }));
  }, []);

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttemptRecord, "id" | "completedAt">) => {
      const now = new Date().toISOString();
      const quiz = QUIZ_META.find((q) => q.id === attempt.quizId);
      const todayKey = getLocalDateKey(new Date(), store.settings.timezone);

      setStore((prev) => {
        // Schedule revision for weak topics automatically
        const autoRevs: RevisionTaskRecord[] = [];
        for (const [topic, res] of Object.entries(attempt.topicBreakdown)) {
          if (res.total > 0 && res.correct / res.total < 0.7) {
            autoRevs.push({
              id: makeId("rev"),
              itemType: "subtopic",
              itemId: topic.toLowerCase().replace(/\s+/g, "-"),
              title: `Strengthen weak quiz topic: ${topic}`,
              intervalDays: 1,
              dueDate: todayKey,
              priority: "high",
              reason: `Scored ${res.correct}/${res.total} in ${quiz?.id ?? "Quiz"}`,
              status: "pending",
              createdAt: now,
            });
          }
        }

        return {
          ...prev,
          quizAttempts: [
            { ...attempt, id: makeId("qa"), completedAt: now },
            ...prev.quizAttempts,
          ],
          revisionTasks: [...autoRevs, ...prev.revisionTasks].slice(0, 120),
          dailyActivity: mutateDaily(prev, {
            minutesSpent: Math.max(5, Math.round(attempt.timeTakenSeconds / 60)),
            quizzesCompleted: 1,
          }),
          recentActivity: [
            {
              id: makeId("act"),
              type: "quiz" as const,
              title: `Quiz: ${quiz?.id ?? attempt.quizId}`,
              detail: `Score ${attempt.score}/${attempt.totalQuestions} (${Math.round(attempt.percentage)}%)`,
              timestamp: now,
            },
            ...prev.recentActivity,
          ].slice(0, 40),
        };
      });
    },
    [mutateDaily, store.settings.timezone]
  );

  const recordCompilerRun = useCallback(
    (minutes = 3) => {
      const now = new Date().toISOString();
      setStore((prev) => ({
        ...prev,
        compilerRunsTotal: prev.compilerRunsTotal + 1,
        dailyActivity: mutateDaily(prev, { minutesSpent: minutes, compilerRuns: 1 }),
        recentActivity: [
          {
            id: makeId("act"),
            type: "compiler" as const,
            title: "Compiled & Executed C++ Code",
            detail: `Standard: ${prev.settings.cppStandard.toUpperCase()}`,
            timestamp: now,
          },
          ...prev.recentActivity,
        ].slice(0, 40),
      }));
    },
    [mutateDaily]
  );

  const recordMockInterviewComplete = useCallback(() => {
    const now = new Date().toISOString();
    setStore((prev) => ({
      ...prev,
      mockInterviewsCompleted: prev.mockInterviewsCompleted + 1,
      dailyActivity: mutateDaily(prev, { minutesSpent: 30 }),
      recentActivity: [
        {
          id: makeId("act"),
          type: "quiz" as const,
          title: "Completed Timed Mock Interview",
          detail: "Interview Preparation milestone",
          timestamp: now,
        },
        ...prev.recentActivity,
      ].slice(0, 40),
    }));
    pushToast("Mock interview completed!", "Great job practicing under time pressure.");
  }, [mutateDaily, pushToast]);

  const addRevisionTask = useCallback(
    (task: Omit<RevisionTaskRecord, "id" | "createdAt" | "status">) => {
      setStore((prev) => ({
        ...prev,
        revisionTasks: [
          { ...task, id: makeId("rev"), status: "pending", createdAt: new Date().toISOString() },
          ...prev.revisionTasks,
        ],
      }));
      pushToast("Revision scheduled", `${task.intervalDays}-day reminder added.`);
    },
    [pushToast]
  );

  const completeRevisionTask = useCallback(
    (taskId: string) => {
      const now = new Date().toISOString();
      setStore((prev) => ({
        ...prev,
        revisionTasks: prev.revisionTasks.map((t) =>
          t.id === taskId ? { ...t, status: "completed", completedAt: now } : t
        ),
        dailyActivity: mutateDaily(prev, { minutesSpent: 10, revisionsCompleted: 1 }),
        recentActivity: [
          {
            id: makeId("act"),
            type: "revision" as const,
            title: "Completed Revision Task",
            detail: "Spaced repetition checkpoint done",
            timestamp: now,
          },
          ...prev.recentActivity,
        ].slice(0, 40),
      }));
      pushToast("Revision complete!");
    },
    [mutateDaily, pushToast]
  );

  const deleteRevisionTask = useCallback((taskId: string) => {
    setStore((prev) => ({
      ...prev,
      revisionTasks: prev.revisionTasks.filter((t) => t.id !== taskId),
    }));
  }, []);

  const addMistake = useCallback(
    (entry: Omit<MistakeEntry, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      setStore((prev) => ({
        ...prev,
        mistakes: [
          { ...entry, id: makeId("mst"), createdAt: now, updatedAt: now },
          ...prev.mistakes,
        ],
        recentActivity: [
          {
            id: makeId("act"),
            type: "mistake" as const,
            title: `Logged Mistake: ${entry.problemTitle}`,
            detail: entry.category,
            timestamp: now,
          },
          ...prev.recentActivity,
        ].slice(0, 40),
      }));
      pushToast("Added to Mistake Notebook");
    },
    [pushToast]
  );

  const updateMistake = useCallback((id: string, partial: Partial<MistakeEntry>) => {
    setStore((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) =>
        m.id === id ? { ...m, ...partial, updatedAt: new Date().toISOString() } : m
      ),
    }));
  }, []);

  const deleteMistake = useCallback((id: string) => {
    setStore((prev) => ({ ...prev, mistakes: prev.mistakes.filter((m) => m.id !== id) }));
  }, []);

  const upsertAiConversation = useCallback((conv: AiConversationRecord) => {
    setStore((prev) => {
      const exists = prev.aiConversations.some((c) => c.id === conv.id);
      return {
        ...prev,
        aiConversations: exists
          ? prev.aiConversations.map((c) => (c.id === conv.id ? conv : c))
          : [conv, ...prev.aiConversations],
      };
    });
  }, []);

  const deleteAiConversation = useCallback((id: string) => {
    setStore((prev) => ({
      ...prev,
      aiConversations: prev.aiConversations.filter((c) => c.id !== id),
    }));
  }, []);

  const markAiMessageSaved = useCallback((convId: string, msgId: string) => {
    setStore((prev) => ({
      ...prev,
      aiConversations: prev.aiConversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: c.messages.map((m: AiMessageRecord) =>
                m.id === msgId ? { ...m, savedToNotes: true } : m
              ),
            }
          : c
      ),
    }));
  }, []);

  const setLastVisited = useCallback((route: string, title: string) => {
    setStore((prev) =>
      prev.lastVisitedRoute === route
        ? prev
        : { ...prev, lastVisitedRoute: route, lastVisitedTitle: title }
    );
  }, []);

  const exportWorkspaceJson = useCallback(() => JSON.stringify(store, null, 2), [store]);

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialUserStore(store.profile.name, store.profile.email);
    fresh.settings = store.settings;
    setStore(fresh);
    pushToast("Workspace progress reset", "All learning counters returned to zero.", "info");
  }, [pushToast, store.profile.email, store.profile.name, store.settings]);

  const value: AppContextValue = {
    store,
    stats,
    isHydrated,
    supabaseReady,
    isAuthenticated,
    isLocalPreview,
    userEmail,
    enterLocalPreview,
    signOut,
    toggleTheme,
    updateSettings,
    updateProfile,
    markLessonComplete,
    togglePatternComplete,
    updateProblemStatus,
    toggleProblemBookmark,
    saveProblemCodeDraft,
    addNote,
    deleteNote,
    recordQuizAttempt,
    recordCompilerRun,
    recordMockInterviewComplete,
    addRevisionTask,
    completeRevisionTask,
    deleteRevisionTask,
    addMistake,
    updateMistake,
    deleteMistake,
    upsertAiConversation,
    deleteAiConversation,
    markAiMessageSaved,
    setLastVisited,
    exportWorkspaceJson,
    resetAllProgress,
    toasts,
    dismissToast,
    pushToast,
    celebratingBadge,
    dismissCelebration: () => setCelebratingBadge(null),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export type { LanguagePref };
