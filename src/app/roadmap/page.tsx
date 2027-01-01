"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Compass, Lock, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { ROADMAP_STAGES } from "@/data/roadmap";
import { cn } from "@/lib/utils";

const STATUS_BADGE = {
  completed: { label: "Completed", className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  in_progress: { label: "In Progress", className: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400" },
  available: { label: "Available", className: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
  locked: { label: "Prereqs Pending", className: "bg-slate-500/15 text-[var(--text-muted)]" },
};

export default function RoadmapPage() {
  const { stats } = useApp();
  const stageMap = new Map(ROADMAP_STAGES.map((s) => [s.id, s]));

  const completedTotal = Object.values(stats.stageCompletion).filter(
    (s) => s.status === "completed"
  ).length;
  const totalHours = ROADMAP_STAGES.reduce((acc, s) => acc + s.estimatedHours, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
            Structured Progression
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            DSA Learning Roadmap (22 Stages)
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Beginner-to-interview prerequisite order. Topics with pending prerequisites remain browsable so revision is never blocked.
          </p>
        </div>
        <div className="card-surface flex items-center gap-4 rounded-xl px-4 py-2.5 text-xs">
          <div>
            <span className="font-bold text-indigo-500">{completedTotal}/22</span> stages done
          </div>
          <div className="text-[var(--text-muted)]">• ~{totalHours} hrs total</div>
        </div>
      </div>

      {/* Interactive Roadmap Grid */}
      <div className="relative space-y-4">
        {ROADMAP_STAGES.map((stage) => {
          const info = stats.stageCompletion[stage.id] ?? { percent: 0, status: "available" };
          const badge = STATUS_BADGE[info.status];
          const isCurrent = stage.stageNumber === stats.currentStageNumber;

          return (
            <Link
              key={stage.id}
              href={stage.href}
              className={cn(
                "card-surface group block rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-indigo-500/50",
                isCurrent && "ring-2 ring-indigo-500/40"
              )}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold",
                    info.status === "completed"
                      ? "bg-emerald-500 text-white"
                      : info.status === "in_progress"
                      ? "bg-indigo-600 text-white"
                      : info.status === "available"
                      ? "bg-sky-500/15 text-sky-600 dark:text-sky-400"
                      : "bg-[var(--bg-surface-muted)] text-[var(--text-muted)]"
                  )}
                >
                  {info.status === "completed" ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : info.status === "locked" ? (
                    <Lock className="h-5 w-5" />
                  ) : (
                    stage.stageNumber
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[var(--text-muted)]">
                      Stage {stage.stageNumber}
                    </span>
                    <h2 className="text-base font-bold group-hover:text-indigo-500">
                      {stage.title}
                    </h2>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-bold", badge.className)}>
                      {badge.label}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                        <Sparkles className="h-3 w-3" /> Recommended Next
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {stage.shortDescription}
                  </p>
                  <p className="mt-1 text-xs text-amber-700 dark:text-amber-300/90">
                    {stage.descriptionTe}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> ~{stage.estimatedHours} hrs
                    </span>
                    {stage.prerequisites.length > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Compass className="h-3.5 w-3.5" /> Prerequisites:{" "}
                        {stage.prerequisites
                          .map((id) => `Stage ${stageMap.get(id)?.stageNumber ?? id}`)
                          .join(", ")}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 md:w-44 md:flex-col md:items-end md:gap-2">
                  <div className="w-full">
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-[var(--text-muted)]">Progress</span>
                      <span>{info.percent}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          info.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"
                        )}
                        style={{ width: `${Math.max(info.percent > 0 ? 4 : 0, info.percent)}%` }}
                      />
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-500">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
