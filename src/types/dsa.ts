export type ThemeMode = "light" | "dark";
export type LanguagePref = "en" | "te" | "bilingual";
export type ProblemDifficulty = "Easy" | "Medium" | "Hard";
export type ProblemStatus = "not_started" | "attempted" | "solved" | "needs_revision";
export type RoadmapStatus = "locked" | "available" | "in_progress" | "completed";
export type AiTutorMode = "learn" | "hint" | "debug";
export type CppStandard = "cpp17" | "cpp20";

export type MistakeCategory =
  | "Logic error"
  | "Off-by-one error"
  | "Wrong pattern"
  | "Time complexity issue"
  | "Space complexity issue"
  | "STL misunderstanding"
  | "Edge-case failure"
  | "Syntax or compilation issue";

export interface PracticeExercise {
  title: string;
  prompt: string;
  promptTe: string;
  sampleInput: string;
  sampleOutput: string;
  hint: string;
}

export interface MiniQuizItem {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTe: string;
}

export interface FoundationLesson {
  id: string;
  lessonNumber: number;
  slug: string;
  title: string;
  category: "Basics" | "Control Flow" | "Core Structures" | "OOP" | "STL" | "Complexity";
  estimatedMinutes: number;
  summaryEn: string;
  notesEn: string;
  notesTe: string;
  codeExample: string;
  expectedOutput: string;
  practiceExercise: PracticeExercise;
  commonMistakes: string[];
  miniQuiz: MiniQuizItem[];
  relatedVideoUrl?: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  slug: string;
  title: string;
  shortDescription: string;
  descriptionTe: string;
  prerequisites: string[];
  estimatedHours: number;
  category: "foundations" | "analysis" | "data-structure" | "pattern" | "interview";
  patternSlug?: string;
  href: string;
}

export interface PatternSubtopic {
  slug: string;
  title: string;
  explanationEn: string;
  explanationTe: string;
  codeExample: string;
  expectedOutput?: string;
  keyTakeaway: string;
}

export interface PatternComparison {
  otherPattern: string;
  whenThisIsBetter: string;
  whenOtherIsBetter: string;
  keyDifference: string;
}

export interface DryRunRow {
  step: number;
  state: Record<string, string | number>;
  action: string;
}

export interface EasyPatternExample {
  title: string;
  problemStatement: string;
  input: string;
  output: string;
  explanation: string;
  teluguExplanation: string;
  approach: string;
  cppCode: string;
  dryRunNarrative: string[];
  dryRunColumns: string[];
  dryRunRows: DryRunRow[];
  timeComplexity: string;
  spaceComplexity: string;
}

export interface Flashcard {
  front: string;
  backEn: string;
  backTe: string;
}

export interface RelatedVideo {
  title: string;
  channel: string;
  url: string;
  note: string;
}

export interface DsaPattern {
  id: string;
  patternNumber: number;
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  isComplete: boolean;
  // Section 1: Definition
  definitionEn: string;
  definitionTe: string;
  coreIdea: string;
  // Section 2: Special Features
  specialFeatures: {
    characteristics: string[];
    whatMakesItDifferent: string;
    strengths: string[];
    limitations: string[];
  };
  // Section 3: Uses
  uses: {
    realWorld: string[];
    algorithmic: string[];
    scenarios: string[];
  };
  // Section 4: In Which Type of Problems Do We Use It?
  problemClues: {
    keywords: string[];
    questionStructures: string[];
  };
  // Section 5: When to Use It
  whenToUse: {
    usefulConditions: string[];
    notAppropriate: string[];
    constraintHints: string[];
  };
  // Section 6: How to Use It
  howToUse: {
    steps: string[];
    cppTemplate: string;
    pointerMovementNote: string;
    visualSteps: string[];
  };
  // Section 7: Difference From Other Patterns
  comparisons: PatternComparison[];
  // Section 8: Subtopics
  subtopics: PatternSubtopic[];
  // Section 9: Two Separate Easy Examples
  easyExamples: [EasyPatternExample, EasyPatternExample];
  // Section 10: Complexity Analysis
  complexityAnalysis: {
    timeSummary: string;
    spaceSummary: string;
    examples: { caseName: string; time: string; space: string; reason: string }[];
  };
  // Section 11: Common Mistakes
  commonMistakes: { mistake: string; fix: string }[];
  // Section 12: Interview Tips
  interviewTips: string[];
  // Section 13: Quick Revision
  quickRevision: {
    summary: string;
    summaryTe: string;
    flashcards: Flashcard[];
  };
  // Teaching Script (video-style explanation fallback when no video is generated)
  teachingScript?: string;
  relatedVideos?: RelatedVideo[];
}

export interface DsaProblem {
  id: string;
  leetcodeNumber: number;
  slug: string;
  title: string;
  leetcodeUrl: string;
  difficulty: ProblemDifficulty;
  primaryPatternSlug: string;
  secondaryPatterns: string[];
  tags: string[];
  shortDescription: string;
  starterCodeCpp: string;
  sampleInput: string;
  sampleOutput: string;
  isCompulsory: boolean;
  section: "core" | "extra-beginner" | "extra-intermediate" | "extra-advanced";
  patternExplanationNote?: string;
  relatedVideoUrl?: string;
}

export type QuizQuestionType =
  | "mcq"
  | "output"
  | "complexity"
  | "pattern-id"
  | "find-bug"
  | "concept"
  | "dry-run";

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTe: string;
  topicTag: string;
}

export interface QuizDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  scope: "foundation" | "pattern" | "mixed" | "final-assessment";
  referenceSlug?: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Mixed";
  timeLimitSeconds: number;
  passPercentage: number;
  questions: QuizQuestion[];
}

export interface InterviewQuestion {
  id: string;
  category:
    | "Conceptual"
    | "Pattern Identification"
    | "Complexity"
    | "C++ STL"
    | "Follow-up"
    | "Coding Challenge";
  topic?: string;
  difficulty: ProblemDifficulty;
  question: string;
  answerEn: string;
  answerTe: string;
  followUp?: string;
  relatedPatternSlug?: string;
  sourceType: "General Interview Practice" | "Verified Classic";
}

export interface BadgeDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  accentColor: string;
  isSecret?: boolean;
  criteriaType:
    | "lessons_completed"
    | "compiler_runs"
    | "problems_solved"
    | "problems_attempted"
    | "patterns_completed"
    | "streak_days"
    | "quiz_high_score"
    | "revisions_completed"
    | "roadmap_half"
    | "interview_ready"
    | "secret_mastery";
  criteriaThreshold: number;
}

export interface SecretBadgeRules {
  requireAllRoadmapStages: boolean;
  requireAllPatterns: boolean;
  requireCompulsoryProblems: number;
  requireAllQuizzesPassed: boolean;
  requireFinalAssessment: boolean;
  minQuizPassScore: number;
}

export interface ProblemAttemptRecord {
  problemId: string;
  status: ProblemStatus;
  isBookmarked: boolean;
  attemptCount: number;
  lastCodeCpp: string;
  lastVerdict?: string;
  timeSpentMinutes: number;
  solvedAt?: string;
  lastAttemptedAt: string;
}

export interface PersonalNote {
  id: string;
  problemId?: string;
  patternSlug?: string;
  title: string;
  content: string;
  source: "user" | "ai_tutor";
  createdAt: string;
  updatedAt: string;
}

export interface QuizAttemptRecord {
  id: string;
  quizId: string;
  answers: Record<string, number>;
  score: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  timeTakenSeconds: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  completedAt: string;
}

export interface RevisionTaskRecord {
  id: string;
  itemType: "pattern" | "problem" | "lesson" | "subtopic";
  itemId: string;
  title: string;
  intervalDays: 1 | 3 | 7 | 14;
  dueDate: string;
  priority: "low" | "normal" | "high";
  reason: string;
  status: "pending" | "completed" | "skipped";
  completedAt?: string;
  createdAt: string;
}

export interface MistakeEntry {
  id: string;
  problemTitle: string;
  problemId?: string;
  patternSlug?: string;
  category: MistakeCategory;
  incorrectApproach: string;
  whyItFailed: string;
  correctInsight: string;
  edgeCases: string;
  personalNotes: string;
  revisionDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AiMessageRecord {
  id: string;
  role: "user" | "assistant";
  content: string;
  savedToNotes?: boolean;
  createdAt: string;
}

export interface AiConversationRecord {
  id: string;
  title: string;
  mode: AiTutorMode;
  language: LanguagePref;
  contextPatternSlug?: string;
  contextProblemId?: string;
  messages: AiMessageRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface DailyActivityRecord {
  date: string; // YYYY-MM-DD in user's timezone
  minutesSpent: number;
  lessonsCompleted: number;
  problemsAttempted: number;
  problemsSolved: number;
  quizzesCompleted: number;
  revisionsCompleted: number;
  compilerRuns: number;
  isMeaningfulDay: boolean;
}

export interface UserSettingsState {
  theme: ThemeMode;
  primaryLanguage: "en" | "te";
  showTeluguByDefault: boolean;
  dailyGoalMinutes: number;
  dailyGoalProblems: number;
  timezone: string;
  editorFontSize: number;
  cppStandard: CppStandard;
  aiDefaultMode: AiTutorMode;
  aiPreferredModel: string;
  secretBadgeRules: SecretBadgeRules;
}

export interface UserProfileState {
  name: string;
  email: string;
  avatarUrl?: string;
  learningLevel:
    | "Absolute Beginner"
    | "Beginner"
    | "Intermediate"
    | "Advanced"
    | "Interview Ready";
  bio: string;
  joinedAt: string;
}

export interface RecentActivityItem {
  id: string;
  type: "lesson" | "problem" | "quiz" | "compiler" | "revision" | "mistake" | "badge";
  title: string;
  detail: string;
  timestamp: string;
}

export interface UserProgressStore {
  version: number;
  profile: UserProfileState;
  settings: UserSettingsState;
  lessonProgress: Record<
    string,
    { status: "in_progress" | "completed"; completedAt?: string; timeSpentMinutes: number; lastViewedAt: string }
  >;
  patternCompletedSlugs: string[];
  problemAttempts: Record<string, ProblemAttemptRecord>;
  notes: PersonalNote[];
  quizAttempts: QuizAttemptRecord[];
  revisionTasks: RevisionTaskRecord[];
  mistakes: MistakeEntry[];
  aiConversations: AiConversationRecord[];
  dailyActivity: Record<string, DailyActivityRecord>;
  unlockedBadges: Record<string, string>; // badgeId -> ISO unlockedAt
  compilerRunsTotal: number;
  mockInterviewsCompleted: number;
  recentActivity: RecentActivityItem[];
  lastVisitedRoute?: string;
  lastVisitedTitle?: string;
}
