"use client";

import { useState } from "react";
import { NotebookPen, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";
import type { MistakeCategory } from "@/types/dsa";

const CATEGORIES: MistakeCategory[] = [
  "Logic error",
  "Off-by-one error",
  "Wrong pattern",
  "Time complexity issue",
  "Space complexity issue",
  "STL misunderstanding",
  "Edge-case failure",
  "Syntax or compilation issue",
];

export default function MistakesPage() {
  const { store, addMistake, deleteMistake } = useApp();
  const [filterCat, setFilterCat] = useState<string>("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    problemTitle: "",
    category: "Logic error" as MistakeCategory,
    incorrectApproach: "",
    whyItFailed: "",
    correctInsight: "",
    edgeCases: "",
    personalNotes: "",
    revisionDate: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.problemTitle.trim() || !form.correctInsight.trim()) return;
    addMistake(form);
    setForm({
      problemTitle: "",
      category: "Logic error",
      incorrectApproach: "",
      whyItFailed: "",
      correctInsight: "",
      edgeCases: "",
      personalNotes: "",
      revisionDate: "",
    });
    setShowForm(false);
  };

  const filtered =
    filterCat === "All"
      ? store.mistakes
      : store.mistakes.filter((m) => m.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">
            Learn From Every Bug
          </span>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            <NotebookPen className="h-6 w-6 text-indigo-500" /> My Mistake Notebook
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Track why approaches failed, exact edge cases missed, and the key insight to never repeat the same mistake twice.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Log New Mistake
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6 text-xs">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold">Problem Title *</label>
              <input
                required
                value={form.problemTitle}
                onChange={(e) => setForm((p) => ({ ...p, problemTitle: e.target.value }))}
                placeholder="e.g., LC #560 Subarray Sum Equals K"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold">Mistake Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as MistakeCategory }))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold">My Incorrect Approach</label>
              <textarea
                rows={3}
                value={form.incorrectApproach}
                onChange={(e) => setForm((p) => ({ ...p, incorrectApproach: e.target.value }))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold">Why My Approach Failed</label>
              <textarea
                rows={3}
                value={form.whyItFailed}
                onChange={(e) => setForm((p) => ({ ...p, whyItFailed: e.target.value }))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-semibold">Correct Insight *</label>
            <textarea
              required
              rows={2}
              value={form.correctInsight}
              onChange={(e) => setForm((p) => ({ ...p, correctInsight: e.target.value }))}
              placeholder="What clicked once you understood the right pattern?"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              value={form.edgeCases}
              onChange={(e) => setForm((p) => ({ ...p, edgeCases: e.target.value }))}
              placeholder="Edge cases (e.g., negatives, empty)"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 outline-none"
            />
            <input
              value={form.personalNotes}
              onChange={(e) => setForm((p) => ({ ...p, personalNotes: e.target.value }))}
              placeholder="Personal reminder note"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 outline-none"
            />
            <input
              type="date"
              value={form.revisionDate}
              onChange={(e) => setForm((p) => ({ ...p, revisionDate: e.target.value }))}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[var(--border-strong)] px-4 py-2 font-semibold">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2 font-bold text-white">
              Save Entry
            </button>
          </div>
        </form>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition",
              filterCat === cat
                ? "bg-indigo-600 text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Entries */}
      {filtered.length === 0 ? (
        <div className="card-surface rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
          No mistake entries yet. Logging your mistakes is one of the fastest ways to level up your DSA intuition!
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((m) => (
            <div key={m.id} className="card-surface space-y-3 rounded-2xl p-5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold text-rose-500">
                    {m.category}
                  </span>
                  <h2 className="mt-2 text-base font-bold">{m.problemTitle}</h2>
                </div>
                <button
                  onClick={() => deleteMistake(m.id)}
                  className="text-[var(--text-muted)] hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {m.incorrectApproach && (
                <div>
                  <strong className="text-[var(--text-muted)]">Wrong approach:</strong>{" "}
                  <span>{m.incorrectApproach}</span>
                </div>
              )}
              {m.whyItFailed && (
                <div>
                  <strong className="text-rose-500">Why it failed:</strong>{" "}
                  <span>{m.whyItFailed}</span>
                </div>
              )}
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <strong className="text-emerald-600 dark:text-emerald-400">Correct insight:</strong>{" "}
                {m.correctInsight}
              </div>
              {m.edgeCases && <div><strong>Edge cases:</strong> {m.edgeCases}</div>}
              {m.revisionDate && (
                <div className="text-[11px] text-[var(--text-muted)]">Revision Date: {m.revisionDate}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
