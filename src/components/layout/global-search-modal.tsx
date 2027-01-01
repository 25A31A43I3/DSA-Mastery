"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { LESSON_META, PATTERN_META, PROBLEM_META } from "@/data/catalog-meta";

export function GlobalSearchModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        patterns: PATTERN_META.slice(0, 4),
        lessons: LESSON_META.slice(0, 3),
        problems: PROBLEM_META.slice(0, 4),
      };
    }
    return {
      patterns: PATTERN_META.filter(
        (p) => p.title.toLowerCase().includes(q) || p.slug.includes(q)
      ).slice(0, 5),
      lessons: LESSON_META.filter((l) => l.title.toLowerCase().includes(q)).slice(0, 5),
      problems: PROBLEM_META.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          String(p.leetcodeNumber).includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 6),
    };
  }, [searchQuery]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card-surface w-full max-w-2xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-5 w-5 text-[var(--text-muted)]" />
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a pattern, lesson, LeetCode number, or tag..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
          />
          <button onClick={onClose} className="text-xs text-[var(--text-muted)]">
            ESC
          </button>
        </div>
        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-4 text-sm">
          {searchResults.patterns.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                DSA Patterns
              </div>
              <div className="space-y-1">
                {searchResults.patterns.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      router.push(`/patterns/${p.slug}`);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-[var(--bg-surface-muted)]"
                  >
                    <span className="font-medium">
                      {p.patternNumber}. {p.title}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{p.difficulty}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {searchResults.lessons.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                C++ Foundations
              </div>
              <div className="space-y-1">
                {searchResults.lessons.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      router.push(`/foundations?lesson=${l.lessonNumber}`);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-[var(--bg-surface-muted)]"
                  >
                    <span>
                      Lesson {l.lessonNumber}: {l.title}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{l.category}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {searchResults.problems.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                LeetCode Problems
              </div>
              <div className="space-y-1">
                {searchResults.problems.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      router.push(`/dsa-sheet?search=${encodeURIComponent(p.title)}`);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-[var(--bg-surface-muted)]"
                  >
                    <span>
                      #{p.leetcodeNumber} {p.title}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{p.difficulty}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
