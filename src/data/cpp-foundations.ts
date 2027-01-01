import type { FoundationLesson } from "@/types/dsa";
import { FOUNDATIONS_PART_1 } from "./foundations-part1";
import { FOUNDATIONS_PART_2 } from "./foundations-part2";
import { FOUNDATIONS_PART_3 } from "./foundations-part3";

export const CPP_FOUNDATIONS_LESSONS: FoundationLesson[] = [
  ...FOUNDATIONS_PART_1,
  ...FOUNDATIONS_PART_2,
  ...FOUNDATIONS_PART_3,
];

export function getFoundationLessonByNumber(num: number): FoundationLesson | undefined {
  return CPP_FOUNDATIONS_LESSONS.find((l) => l.lessonNumber === num);
}

export function getFoundationLessonById(id: string): FoundationLesson | undefined {
  return CPP_FOUNDATIONS_LESSONS.find((l) => l.id === id);
}
