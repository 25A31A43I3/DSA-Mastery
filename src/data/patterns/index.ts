import type { DsaPattern } from "@/types/dsa";
import { PATTERNS_BATCH_1 } from "./batch1";
import { PATTERNS_BATCH_2 } from "./batch2";
import { PATTERNS_BATCH_3 } from "./batch3";
import { PATTERNS_BATCH_4 } from "./batch4";
import { PATTERNS_BATCH_5 } from "./batch5";

export const DSA_PATTERNS: DsaPattern[] = [
  ...PATTERNS_BATCH_1,
  ...PATTERNS_BATCH_2,
  ...PATTERNS_BATCH_3,
  ...PATTERNS_BATCH_4,
  ...PATTERNS_BATCH_5,
];

export function getPatternBySlug(slug: string): DsaPattern | undefined {
  return DSA_PATTERNS.find((p) => p.slug === slug);
}

export function getPatternById(id: string): DsaPattern | undefined {
  return DSA_PATTERNS.find((p) => p.id === id);
}
