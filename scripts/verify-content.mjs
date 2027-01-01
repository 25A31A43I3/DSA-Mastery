import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function countMatches(filePath, regex) {
  const content = fs.readFileSync(path.join(root, filePath), "utf8");
  return (content.match(regex) || []).length;
}

const foundationsCount =
  countMatches("src/data/foundations-part1.ts", /id:\s*"cpp-\d+"/g) +
  countMatches("src/data/foundations-part2.ts", /id:\s*"cpp-\d+"/g) +
  countMatches("src/data/foundations-part3.ts", /id:\s*"cpp-\d+"/g);

const roadmapCount = countMatches("src/data/roadmap.ts", /id:\s*"stage-\d+"/g);

const patternFiles = [
  "src/data/patterns/batch1.ts",
  "src/data/patterns/batch2.ts",
  "src/data/patterns/batch3.ts",
  "src/data/patterns/batch4.ts",
  "src/data/patterns/batch5.ts",
];
let patternsCount = 0;
for (const pf of patternFiles) {
  patternsCount += countMatches(pf, /id:\s*"pat-\d+"/g);
}

// Verify problem distribution per pattern (6 Easy, 3 Medium, 1 Hard core)
const p1 = fs.readFileSync(path.join(root, "src/data/problems-part1.ts"), "utf8");
const p2 = fs.readFileSync(path.join(root, "src/data/problems-part2.ts"), "utf8");
const allProbText = p1 + "\n" + p2;

const lines = allProbText.split(/\r?\n/);
const byPattern = {};
const seenIds = new Set();
let totalProblems = 0;
let totalCore = 0;

for (const line of lines) {
  const m = line.match(/mkProblem\(\s*"([^"]+)",\s*(\d+),\s*"([^"]+)",\s*"([^"]+)",\s*"(Easy|Medium|Hard)",\s*"([^"]+)"/);
  if (!m) continue;
  const [, id, , , , diff, pat] = m;
  if (seenIds.has(id)) {
    throw new Error(`Duplicate problem ID detected: ${id}`);
  }
  seenIds.add(id);
  totalProblems++;
  const isExtra = line.includes('section: "extra-');
  if (!byPattern[pat]) byPattern[pat] = { Easy: 0, Medium: 0, Hard: 0, extra: 0 };
  if (isExtra) {
    byPattern[pat].extra++;
  } else {
    byPattern[pat][diff]++;
    totalCore++;
  }
}

console.log("=== DSA Mastery Content Verification ===");
console.log(`C++ Foundations lessons: ${foundationsCount} (expected 25)`);
console.log(`Roadmap stages:          ${roadmapCount} (expected 22)`);
console.log(`DSA Patterns:            ${patternsCount} (expected 20)`);
console.log(`Total problems curated:  ${totalProblems} (core compulsory: ${totalCore})`);

let failed = false;
if (foundationsCount !== 25) { console.error("FAIL: foundationsCount !== 25"); failed = true; }
if (roadmapCount !== 22) { console.error("FAIL: roadmapCount !== 22"); failed = true; }
if (patternsCount !== 20) { console.error("FAIL: patternsCount !== 20"); failed = true; }
if (totalCore < 200) { console.error("FAIL: totalCore < 200"); failed = true; }

for (const [pat, counts] of Object.entries(byPattern)) {
  if (counts.Easy !== 6 || counts.Medium !== 3 || counts.Hard !== 1) {
    console.error(`FAIL: Pattern "${pat}" distribution is`, counts, "(expected 6E/3M/1H)");
    failed = true;
  }
}

if (Object.keys(byPattern).length !== 20) {
  console.error(`FAIL: Expected 20 pattern problem buckets, found ${Object.keys(byPattern).length}`);
  failed = true;
}

if (failed) process.exit(1);
console.log("ALL CHECKS PASSED: 25 lessons, 22 stages, 20 patterns, 200 core (6E/3M/1H each) + extra practice!");
