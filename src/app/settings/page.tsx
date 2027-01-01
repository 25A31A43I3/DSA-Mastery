"use client";

import { useState } from "react";
import { Download, RotateCcw, Save, Settings as SettingsIcon } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import type { AiTutorMode, CppStandard, ThemeMode } from "@/types/dsa";

export default function SettingsPage() {
  const {
    store,
    updateProfile,
    updateSettings,
    exportWorkspaceJson,
    resetAllProgress,
  } = useApp();

  const [name, setName] = useState(store.profile.name);
  const [bio, setBio] = useState(store.profile.bio);
  const [level, setLevel] = useState(store.profile.learningLevel);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const blob = new Blob([exportWorkspaceJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dsa-mastery-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          <SettingsIcon className="h-6 w-6 text-indigo-500" /> Settings
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Customize your personal learning experience, Telugu display, AI model, compiler defaults, and final badge completion rules.
        </p>
      </div>

      {/* Profile Settings */}
      <section className="card-surface space-y-4 rounded-2xl p-6 text-sm">
        <h2 className="text-base font-bold">Profile</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-sm outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">Learning Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as typeof level)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-sm"
            >
              <option value="Absolute Beginner">Absolute Beginner</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Interview Ready">Interview Ready</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--text-muted)]">Learning Bio</label>
          <input
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-sm outline-none"
          />
        </div>
        <button
          onClick={() => updateProfile({ name, bio, learningLevel: level })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
        >
          <Save className="h-3.5 w-3.5" /> Save Profile
        </button>
      </section>

      {/* Appearance & Learning Preferences */}
      <section className="card-surface space-y-4 rounded-2xl p-6 text-xs">
        <h2 className="text-base font-bold">Appearance & Learning</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">Theme</label>
            <select
              value={store.settings.theme}
              onChange={(e) => updateSettings({ theme: e.target.value as ThemeMode })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            >
              <option value="dark">Dark Theme</option>
              <option value="light">Light Theme</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">Timezone (Streak Day Boundary)</label>
            <select
              value={store.settings.timezone}
              onChange={(e) => updateSettings({ timezone: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            >
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">America/New_York</option>
              <option value="America/Los_Angeles">America/Los_Angeles</option>
              <option value="Europe/London">Europe/London</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">Daily Goal (Minutes)</label>
            <input
              type="number"
              min={10}
              max={480}
              value={store.settings.dailyGoalMinutes}
              onChange={(e) => updateSettings({ dailyGoalMinutes: Number(e.target.value) })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">Daily Goal (Problems)</label>
            <input
              type="number"
              min={1}
              max={20}
              value={store.settings.dailyGoalProblems}
              onChange={(e) => updateSettings({ dailyGoalProblems: Number(e.target.value) })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 pt-2 font-medium">
          <input
            type="checkbox"
            checked={store.settings.showTeluguByDefault}
            onChange={(e) => updateSettings({ showTeluguByDefault: e.target.checked })}
            className="h-4 w-4 accent-indigo-600"
          />
          Show Simple Telugu explanations expanded by default alongside English
        </label>
      </section>

      {/* Compiler & AI Tutor Settings */}
      <section className="card-surface space-y-4 rounded-2xl p-6 text-xs">
        <h2 className="text-base font-bold">Compiler & AI Tutor</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">C++ Standard</label>
            <select
              value={store.settings.cppStandard}
              onChange={(e) => updateSettings({ cppStandard: e.target.value as CppStandard })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            >
              <option value="cpp17">C++17</option>
              <option value="cpp20">C++20</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">AI Default Mode</label>
            <select
              value={store.settings.aiDefaultMode}
              onChange={(e) => updateSettings({ aiDefaultMode: e.target.value as AiTutorMode })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            >
              <option value="hint">Hint Mode (Recommended)</option>
              <option value="learn">Learn Mode</option>
              <option value="debug">Debug Mode</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">
              Preferred AI Model (optional override)
            </label>
            <input
              value={store.settings.aiPreferredModel}
              onChange={(e) => updateSettings({ aiPreferredModel: e.target.value })}
              placeholder="Use server AI_MODEL (default)"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            />
          </div>
        </div>
      </section>

      {/* Configurable Secret Final Badge Rules (Admin/Dev Settings) */}
      <section className="card-surface space-y-3 rounded-2xl p-6 text-xs">
        <h2 className="text-base font-bold">Final Mastery Completion Rules</h2>
        <p className="text-[var(--text-muted)]">
          Configurable unlock requirements for the hidden final academy reward.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">
              Compulsory Solved Target
            </label>
            <input
              type="number"
              min={1}
              max={200}
              value={store.settings.secretBadgeRules.requireCompulsoryProblems}
              onChange={(e) =>
                updateSettings({
                  secretBadgeRules: {
                    ...store.settings.secretBadgeRules,
                    requireCompulsoryProblems: Number(e.target.value),
                  },
                })
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-[var(--text-muted)]">
              Minimum Quiz Pass Score (%)
            </label>
            <input
              type="number"
              min={50}
              max={100}
              value={store.settings.secretBadgeRules.minQuizPassScore}
              onChange={(e) =>
                updateSettings({
                  secretBadgeRules: {
                    ...store.settings.secretBadgeRules,
                    minQuizPassScore: Number(e.target.value),
                  },
                })
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2"
            />
          </div>
        </div>
      </section>

      {/* Data Backup & Danger Zone */}
      <section className="card-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-bold hover:bg-[var(--bg-surface-muted)]"
        >
          <Download className="h-4 w-4" /> Export Progress Backup (JSON)
        </button>

        {confirmReset ? (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-rose-500">Reset all progress?</span>
            <button
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white"
            >
              Confirm Reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="rounded-xl border border-[var(--border-strong)] px-3 py-2 text-xs"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-500 hover:bg-rose-500/20"
          >
            <RotateCcw className="h-4 w-4" /> Reset All Progress
          </button>
        )}
      </section>
    </div>
  );
}
