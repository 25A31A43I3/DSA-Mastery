import type { DsaProblem } from "@/types/dsa";
import { PROBLEMS_PART_1 } from "./problems-part1";
import { PROBLEMS_PART_2 } from "./problems-part2";

export const ALL_PROBLEMS: DsaProblem[] = [...PROBLEMS_PART_1, ...PROBLEMS_PART_2];

export const CORE_PROBLEMS: DsaProblem[] = ALL_PROBLEMS.filter((p) => p.isCompulsory);

export function getProblemsForPattern(patternSlug: string): {
  core: DsaProblem[];
  extra: DsaProblem[];
} {
  const all = ALL_PROBLEMS.filter((p) => p.primaryPatternSlug === patternSlug);
  return {
    core: all.filter((p) => p.isCompulsory),
    extra: all.filter((p) => !p.isCompulsory),
  };
}

export function getProblemById(id: string): DsaProblem | undefined {
  return ALL_PROBLEMS.find((p) => p.id === id);
}
