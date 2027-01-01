import { BADGES } from "@/data/badges";
import { ROADMAP_STAGES } from "@/data/roadmap";
import type {
  DailyActivityRecord,
  DsaProblem,
  QuizDefinition,
  RoadmapStatus,
  UserProgressStore,
} from "@/types/dsa";
import { addDaysToDateKey, getLocalDateKey } from "@/lib/utils";

export function createInitialUserStore(
  name = "Learner",
  email = ""
): UserProgressStore {
  return {
    version: 1,
    profile: {
      name,
      email,
      learningLevel: "Absolute Beginner",
      bio: "Mastering Data Structures & Algorithms with C++ step by step.",
      joinedAt: new Date().toISOString(),
    },
    settings: {
      theme: "dark",
      primaryLanguage: "en",
      showTeluguByDefault: true,
      dailyGoalMinutes: 60,
      dailyGoalProblems: 2,
      timezone: "Asia/Kolkata",
      editorFontSize: 14,
      cppStandard: "cpp17",
      aiDefaultMode: "hint",
      aiPreferredModel: "",
      secretBadgeRules: {
        requireAllRoadmapStages: true,
        requireAllPatterns: true,
        requireCompulsoryProblems: 200,
        requireAllQuizzesPassed: true,
        requireFinalAssessment: true,
        minQuizPassScore: 70,
      },
    },
    lessonProgress: {},
    patternCompletedSlugs: [],
    problemAttempts: {},
    notes: [],
    quizAttempts: [],
    revisionTasks: [],
    mistakes: [],
    aiConversations: [],
    dailyActivity: {},
    unlockedBadges: {},
    compilerRunsTotal: 0,
    mockInterviewsCompleted: 0,
    recentActivity: [],
    lastVisitedRoute: "/foundations",
    lastVisitedTitle: "C++ Foundations – Lesson 1: Introduction to C++",
  };
}

export function calculateStreaks(
  dailyActivity: Record<string, DailyActivityRecord>,
  timeZone: string
): { currentStreak: number; longestStreak: number; activeDaysTotal: number } {
  const activeDates = Object.values(dailyActivity)
    .filter((d) => d.isMeaningfulDay)
    .map((d) => d.date)
    .sort();

  if (activeDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeDaysTotal: 0 };
  }

  // Compute longest streak
  let longest = 1;
  let running = 1;
  for (let i = 1; i < activeDates.length; i++) {
    if (activeDates[i] === addDaysToDateKey(activeDates[i - 1], 1)) {
      running++;
      if (running > longest) longest = running;
    } else {
      running = 1;
    }
  }

  // Compute current streak relative to today in user's local timezone
  const today = getLocalDateKey(new Date(), timeZone);
  const yesterday = addDaysToDateKey(today, -1);
  const activeSet = new Set(activeDates);

  let current = 0;
  let cursor = activeSet.has(today) ? today : activeSet.has(yesterday) ? yesterday : null;

  while (cursor && activeSet.has(cursor)) {
    current++;
    cursor = addDaysToDateKey(cursor, -1);
  }

  return { currentStreak: current, longestStreak: longest, activeDaysTotal: activeDates.length };
}

export interface ComputedStats {
  lessonsCompleted: number;
  patternsCompleted: number;
  problemsAttempted: number;
  problemsSolved: number;
  compulsorySolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  easyTotal: number;
  mediumTotal: number;
  hardTotal: number;
  averageQuizScore: number;
  highestQuizScore: number;
  revisionsCompleted: number;
  pendingRevisions: number;
  overallCompletionPct: number;
  currentStreak: number;
  longestStreak: number;
  todayMinutes: number;
  todayProblemsSolved: number;
  stageCompletion: Record<string, { percent: number; status: RoadmapStatus }>;
  currentStageNumber: number;
  isSecretBadgeUnlocked: boolean;
  secretProgressSummary: {
    roadmapDone: boolean;
    patternsDone: boolean;
    compulsoryProblemsDone: boolean;
    quizzesDone: boolean;
    finalAssessmentDone: boolean;
    completedConditions: number;
    totalConditions: number;
  };
  strongTopics: { name: string; score: number }[];
  weakTopics: { name: string; score: number }[];
}

export type ProblemStatsItem = Pick<
  DsaProblem,
  "id" | "difficulty" | "isCompulsory" | "primaryPatternSlug"
>;
export type QuizStatsItem = Pick<QuizDefinition, "id" | "scope">;

export function computeDashboardStats(
  store: UserProgressStore,
  allProblems: ProblemStatsItem[],
  allQuizzes: QuizStatsItem[],
  totalLessons: number,
  totalPatterns: number
): ComputedStats {
  const timeZone = store.settings.timezone || "Asia/Kolkata";
  const todayKey = getLocalDateKey(new Date(), timeZone);

  const lessonsCompleted = Object.values(store.lessonProgress).filter(
    (l) => l.status === "completed"
  ).length;
  const patternsCompleted = store.patternCompletedSlugs.length;

  const problemMap = new Map(allProblems.map((p) => [p.id, p]));
  let problemsAttempted = 0;
  let problemsSolved = 0;
  let compulsorySolved = 0;
  let easySolved = 0;
  let mediumSolved = 0;
  let hardSolved = 0;

  for (const att of Object.values(store.problemAttempts)) {
    const prob = problemMap.get(att.problemId);
    if (!prob) continue;
    if (att.status !== "not_started") problemsAttempted++;
    if (att.status === "solved") {
      problemsSolved++;
      if (prob.isCompulsory) compulsorySolved++;
      if (prob.difficulty === "Easy") easySolved++;
      if (prob.difficulty === "Medium") mediumSolved++;
      if (prob.difficulty === "Hard") hardSolved++;
    }
  }

  const easyTotal = allProblems.filter((p) => p.difficulty === "Easy").length;
  const mediumTotal = allProblems.filter((p) => p.difficulty === "Medium").length;
  const hardTotal = allProblems.filter((p) => p.difficulty === "Hard").length;

  const quizPercentages = store.quizAttempts.map((q) => q.percentage);
  const averageQuizScore =
    quizPercentages.length > 0
      ? Math.round(quizPercentages.reduce((a, b) => a + b, 0) / quizPercentages.length)
      : 0;
  const highestQuizScore =
    quizPercentages.length > 0 ? Math.round(Math.max(...quizPercentages)) : 0;

  const revisionsCompleted = store.revisionTasks.filter((t) => t.status === "completed").length;
  const pendingRevisions = store.revisionTasks.filter((t) => t.status === "pending").length;

  const { currentStreak, longestStreak } = calculateStreaks(store.dailyActivity, timeZone);

  const todayRecord = store.dailyActivity[todayKey];
  const todayMinutes = todayRecord?.minutesSpent ?? 0;
  const todayProblemsSolved = todayRecord?.problemsSolved ?? 0;

  // Stage-by-stage completion calculated strictly from real records
  const stageCompletion: Record<string, { percent: number; status: RoadmapStatus }> = {};
  let stagePctSum = 0;
  let completedStagesCount = 0;

  for (const stage of ROADMAP_STAGES) {
    let pct = 0;
    if (stage.slug === "cpp-foundations") {
      pct = totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;
    } else if (stage.slug === "complexity-analysis") {
      const done = [23, 24, 25].filter(
        (n) => store.lessonProgress[`cpp-${n}`]?.status === "completed"
      ).length;
      pct = Math.round((done / 3) * 100);
    } else if (stage.slug === "arrays-and-strings") {
      const done = [10, 11, 16].filter(
        (n) => store.lessonProgress[`cpp-${n}`]?.status === "completed"
      ).length;
      pct = Math.round((done / 3) * 100);
    } else if (stage.slug === "interview-preparation") {
      const hasMock = store.mockInterviewsCompleted > 0 ? 50 : 0;
      const finalPassed = store.quizAttempts.some(
        (a) => a.quizId === "final-assessment" && a.passed
      )
        ? 50
        : 0;
      pct = hasMock + finalPassed;
    } else if (stage.patternSlug) {
      const patProblems = allProblems.filter(
        (p) => p.primaryPatternSlug === stage.patternSlug && p.isCompulsory
      );
      const solvedInPat = patProblems.filter(
        (p) => store.problemAttempts[p.id]?.status === "solved"
      ).length;
      const patLessonDone = store.patternCompletedSlugs.includes(stage.patternSlug) ? 1 : 0;
      const weightProb = patProblems.length > 0 ? (solvedInPat / patProblems.length) * 60 : 0;
      const weightNote = patLessonDone * 40;
      pct = Math.min(100, Math.round(weightProb + weightNote));
    }

    let status: RoadmapStatus = "available";
    if (pct >= 100) {
      status = "completed";
      completedStagesCount++;
    } else if (pct > 0) {
      status = "in_progress";
    } else {
      const prereqsMet = stage.prerequisites.every(
        (pr) => (stageCompletion[pr]?.percent ?? 0) >= 100
      );
      // Do NOT hard-lock revision navigation — mark as "available" visually with prerequisite tag
      status = prereqsMet ? "available" : "locked";
    }
    stageCompletion[stage.id] = { percent: pct, status };
    stagePctSum += pct;
  }

  const overallCompletionPct =
    ROADMAP_STAGES.length > 0 ? Math.round(stagePctSum / ROADMAP_STAGES.length) : 0;

  const firstIncompleteStage = ROADMAP_STAGES.find(
    (s) => (stageCompletion[s.id]?.percent ?? 0) < 100
  );
  const currentStageNumber = firstIncompleteStage?.stageNumber ?? ROADMAP_STAGES.length;

  // Topic strength/weakness from real quiz topic breakdowns
  const topicAgg: Record<string, { correct: number; total: number }> = {};
  for (const attempt of store.quizAttempts) {
    for (const [tag, val] of Object.entries(attempt.topicBreakdown || {})) {
      if (!topicAgg[tag]) topicAgg[tag] = { correct: 0, total: 0 };
      topicAgg[tag].correct += val.correct;
      topicAgg[tag].total += val.total;
    }
  }
  const rankedTopics = Object.entries(topicAgg)
    .filter(([, v]) => v.total > 0)
    .map(([name, v]) => ({ name, score: Math.round((v.correct / v.total) * 100) }))
    .sort((a, b) => b.score - a.score);

  const strongTopics = rankedTopics.filter((t) => t.score >= 70).slice(0, 4);
  const weakTopics = [...rankedTopics].reverse().filter((t) => t.score < 70).slice(0, 4);

  // Secret Final Badge check against configurable rules
  const rules = store.settings.secretBadgeRules;
  const roadmapDone = !rules.requireAllRoadmapStages || completedStagesCount === ROADMAP_STAGES.length;
  const patternsDone = !rules.requireAllPatterns || patternsCompleted >= totalPatterns;
  const compulsoryProblemsDone = compulsorySolved >= rules.requireCompulsoryProblems;
  const requiredQuizzes = allQuizzes.filter((q) => q.scope !== "final-assessment");
  const passedQuizIds = new Set(
    store.quizAttempts
      .filter((a) => a.percentage >= rules.minQuizPassScore)
      .map((a) => a.quizId)
  );
  const quizzesDone =
    !rules.requireAllQuizzesPassed ||
    (requiredQuizzes.length > 0 && requiredQuizzes.every((q) => passedQuizIds.has(q.id)));
  const finalAssessmentDone =
    !rules.requireFinalAssessment || passedQuizIds.has("final-assessment");

  const condList = [roadmapDone, patternsDone, compulsoryProblemsDone, quizzesDone, finalAssessmentDone];
  const completedConditions = condList.filter(Boolean).length;
  const isSecretBadgeUnlocked = completedConditions === condList.length;

  return {
    lessonsCompleted,
    patternsCompleted,
    problemsAttempted,
    problemsSolved,
    compulsorySolved,
    easySolved,
    mediumSolved,
    hardSolved,
    easyTotal,
    mediumTotal,
    hardTotal,
    averageQuizScore,
    highestQuizScore,
    revisionsCompleted,
    pendingRevisions,
    overallCompletionPct,
    currentStreak,
    longestStreak,
    todayMinutes,
    todayProblemsSolved,
    stageCompletion,
    currentStageNumber,
    isSecretBadgeUnlocked,
    secretProgressSummary: {
      roadmapDone,
      patternsDone,
      compulsoryProblemsDone,
      quizzesDone,
      finalAssessmentDone,
      completedConditions,
      totalConditions: condList.length,
    },
    strongTopics,
    weakTopics,
  };
}

export function evaluateNewlyUnlockedBadges(
  store: UserProgressStore,
  stats: ComputedStats
): string[] {
  const newlyUnlocked: string[] = [];
  const roadmapCompletedPct =
    ROADMAP_STAGES.length > 0
      ? Math.round(
          (Object.values(stats.stageCompletion).filter((s) => s.status === "completed").length /
            ROADMAP_STAGES.length) *
            100
        )
      : 0;

  for (const badge of BADGES) {
    if (store.unlockedBadges[badge.id]) continue;
    let earned = false;
    switch (badge.criteriaType) {
      case "lessons_completed":
        earned = stats.lessonsCompleted >= badge.criteriaThreshold;
        break;
      case "compiler_runs":
        earned = store.compilerRunsTotal >= badge.criteriaThreshold;
        break;
      case "problems_solved":
        earned = stats.problemsSolved >= badge.criteriaThreshold;
        break;
      case "problems_attempted":
        earned = stats.problemsAttempted >= badge.criteriaThreshold;
        break;
      case "patterns_completed":
        earned = stats.patternsCompleted >= badge.criteriaThreshold;
        break;
      case "streak_days":
        earned = stats.longestStreak >= badge.criteriaThreshold;
        break;
      case "quiz_high_score":
        earned = stats.highestQuizScore >= badge.criteriaThreshold;
        break;
      case "revisions_completed":
        earned = stats.revisionsCompleted >= badge.criteriaThreshold;
        break;
      case "roadmap_half":
        earned = roadmapCompletedPct >= badge.criteriaThreshold || stats.overallCompletionPct >= badge.criteriaThreshold;
        break;
      case "interview_ready":
        earned = store.mockInterviewsCompleted >= badge.criteriaThreshold;
        break;
      case "secret_mastery":
        earned = stats.isSecretBadgeUnlocked;
        break;
    }
    if (earned) newlyUnlocked.push(badge.id);
  }
  return newlyUnlocked;
}
