"use client";

import { useState } from "react";
import { Languages } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";

export function BilingualExplanation({
  english,
  telugu,
  englishTitle = "English Explanation",
  teluguTitle = "తెలుగు వివరణ (Simple Telugu)",
}: {
  english: string;
  telugu: string;
  englishTitle?: string;
  teluguTitle?: string;
}) {
  const { store } = useApp();
  const [showTelugu, setShowTelugu] = useState(store.settings.showTeluguByDefault);

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {englishTitle}
          </span>
          <button
            type="button"
            onClick={() => setShowTelugu((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
          >
            <Languages className="h-3.5 w-3.5" />
            {showTelugu ? "Hide తెలుగు" : "Show తెలుగు"}
          </button>
        </div>
        <div className="whitespace-pre-line text-[15px] leading-7 text-[var(--text-primary)]">
          {english}
        </div>
      </div>

      {showTelugu && telugu && (
        <div className="telugu-callout rounded-xl p-4">
          <p className="telugu-label mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
            <Languages className="h-3.5 w-3.5" />
            {teluguTitle}
          </p>
          <p className="whitespace-pre-line text-[14.5px] leading-7">{telugu}</p>
        </div>
      )}
    </div>
  );
}
