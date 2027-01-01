import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

// 1. Extract lightweight pattern metadata + batch index (1..5)
const patterns = [];
for (let b = 1; b <= 5; b++) {
  const txt = read(`src/data/patterns/batch${b}.ts`);
  const blocks = txt.split(/\r?\n  \{\r?\n    id: "pat-/);
  for (let i = 1; i < blocks.length; i++) {
    const blk = `id: "pat-${blocks[i]}`;
    const id = blk.match(/id: "(pat-\d+)"/)?.[1];
    const patternNumber = Number(blk.match(/patternNumber: (\d+)/)?.[1]);
    const slug = blk.match(/slug: "([^"]+)"/)?.[1];
    const title = blk.match(/title: "([^"]+)"/)?.[1];
    const difficulty = blk.match(/difficulty: "([^"]+)"/)?.[1];
    const estimatedMinutes = Number(blk.match(/estimatedMinutes: (\d+)/)?.[1]);
    const coreIdea =
      blk.match(/coreIdea:\s*"([^"]+)"/)?.[1] ||
      blk.match(/coreIdea:\s*\r?\n\s*"([^"]+)"/)?.[1] ||
      "";
    const subSection = blk.split(/subtopics:\s*\[/)[1]?.split(/easyExamples:/)[0] || "";
    const subtopicTitles = [...subSection.matchAll(/title: "([^"]+)"/g)].map((m) => m[1]);
    patterns.push({
      id,
      patternNumber,
      slug,
      title,
      difficulty,
      estimatedMinutes,
      coreIdea,
      subtopicTitles,
      batch: b,
    });
  }
}

// 2. Extract lightweight lesson metadata
const lessons = [];
for (const part of [1, 2, 3]) {
  const txt = read(`src/data/foundations-part${part}.ts`);
  const blocks = txt.split(/\r?\n  \{\r?\n    id: "cpp-/);
  for (let i = 1; i < blocks.length; i++) {
    const blk = `id: "cpp-${blocks[i]}`;
    const id = blk.match(/id: "(cpp-\d+)"/)?.[1];
    const lessonNumber = Number(blk.match(/lessonNumber: (\d+)/)?.[1]);
    const slug = blk.match(/slug: "([^"]+)"/)?.[1];
    const title = blk.match(/title: "([^"]+)"/)?.[1];
    const category = blk.match(/category: "([^"]+)"/)?.[1];
    const estimatedMinutes = Number(blk.match(/estimatedMinutes: (\d+)/)?.[1]);
    lessons.push({ id, lessonNumber, slug, title, category, estimatedMinutes });
  }
}

// 3. Extract lightweight quiz metadata
const quizTxt = read("src/data/quizzes.ts");
const quizBlocks = quizTxt.split(/\r?\n  \{\r?\n    id: "/);
const quizzes = [];
for (let i = 1; i < quizBlocks.length; i++) {
  const blk = `id: "${quizBlocks[i]}`;
  const id = blk.match(/id: "([^"]+)"/)?.[1];
  const scope = blk.match(/scope: "([^"]+)"/)?.[1];
  const passPercentage = Number(blk.match(/passPercentage: (\d+)/)?.[1] || 70);
  if (id && scope) {
    quizzes.push({ id, scope, passPercentage });
  }
}

// 4. Extract lightweight problem metadata (for dashboard counts, stats, daily challenge & search)
const problems = [];
for (const part of [1, 2]) {
  const txt = read(`src/data/problems-part${part}.ts`);
  const lines = txt.split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(
      /mkProblem\(\s*"([^"]+)",\s*(\d+),\s*"([^"]+)",\s*"([^"]+)",\s*"(Easy|Medium|Hard)",\s*"([^"]+)",\s*\[([^\]]*)\],\s*"([^"]+)"/
    );
    if (!m) continue;
    const [, id, numStr, slug, title, difficulty, primaryPatternSlug, tagsRaw, shortDescription] = m;
    const tags = [...tagsRaw.matchAll(/"([^"]+)"/g)].map((tm) => tm[1]);
    const isCompulsory = !line.includes('section: "extra-');
    problems.push({
      id,
      leetcodeNumber: Number(numStr),
      slug,
      title,
      leetcodeUrl: `https://leetcode.com/problems/${slug}/`,
      difficulty,
      primaryPatternSlug,
      tags,
      shortDescription,
      isCompulsory,
    });
  }
}

const out = `// AUTO-GENERATED lightweight metadata catalog for fast initial page loads & routing.
// Run: node scripts/generate-catalog-meta.mjs whenever curriculum data changes.
import type { ProblemDifficulty } from "@/types/dsa";

export interface PatternMeta {
  id: string;
  patternNumber: number;
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  coreIdea: string;
  subtopicTitles: string[];
  batch: 1 | 2 | 3 | 4 | 5;
}

export interface LessonMeta {
  id: string;
  lessonNumber: number;
  slug: string;
  title: string;
  category: string;
  estimatedMinutes: number;
}

export interface QuizMeta {
  id: string;
  scope: "foundation" | "pattern" | "mixed" | "final-assessment";
  passPercentage: number;
}

export interface ProblemMeta {
  id: string;
  leetcodeNumber: number;
  slug: string;
  title: string;
  leetcodeUrl: string;
  difficulty: ProblemDifficulty;
  primaryPatternSlug: string;
  tags: string[];
  shortDescription: string;
  isCompulsory: boolean;
}

export const PATTERN_META: PatternMeta[] = ${JSON.stringify(patterns, null, 2)};

export const LESSON_META: LessonMeta[] = ${JSON.stringify(lessons, null, 2)};

export const QUIZ_META: QuizMeta[] = ${JSON.stringify(quizzes, null, 2)};

export const PROBLEM_META: ProblemMeta[] = ${JSON.stringify(problems, null, 2)};

export const CORE_PROBLEM_META: ProblemMeta[] = PROBLEM_META.filter((p) => p.isCompulsory);

export function getPatternMetaBySlug(slug: string): PatternMeta | undefined {
  return PATTERN_META.find((p) => p.slug === slug);
}
`;

fs.writeFileSync(path.join(root, "src/data/catalog-meta.ts"), out, "utf8");
console.log(
  `Generated src/data/catalog-meta.ts -> ${patterns.length} patterns, ${lessons.length} lessons, ${quizzes.length} quizzes, ${problems.length} problems (${problems.filter((p) => p.isCompulsory).length} core)`
);
