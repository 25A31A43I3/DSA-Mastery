"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  Code2,
  Crown,
  Flame,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Layers,
  ListChecks,
  LogOut,
  Map as MapIcon,
  Menu,
  Moon,
  NotebookPen,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

const GlobalSearchModal = dynamic(
  () => import("@/components/layout/global-search-modal").then((m) => m.GlobalSearchModal),
  { ssr: false }
);

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/foundations", label: "C++ Foundations", icon: BookOpen },
  { href: "/roadmap", label: "DSA Roadmap", icon: MapIcon },
  { href: "/patterns", label: "DSA Patterns", icon: Layers },
  { href: "/dsa-sheet", label: "DSA Sheet", icon: ListChecks },
  { href: "/quizzes", label: "Quizzes", icon: HelpCircle },
  { href: "/interview", label: "Interview Prep", icon: Briefcase },
  { href: "/compiler", label: "C++ Compiler", icon: Code2 },
  { href: "/ai-tutor", label: "AI DSA Tutor", icon: Bot },
  { href: "/revision", label: "Revision Centre", icon: RefreshCw },
  { href: "/mistakes", label: "Mistake Notebook", icon: NotebookPen },
  { href: "/profile", label: "My Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    store,
    stats,
    isHydrated,
    supabaseReady,
    isAuthenticated,
    isLocalPreview,
    enterLocalPreview,
    toggleTheme,
    signOut,
    toasts,
    dismissToast,
    celebratingBadge,
    dismissCelebration,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Cmd/Ctrl+K global search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Auth pages bypass shell
  if (pathname.startsWith("/login") || pathname.startsWith("/reset-password")) {
    return <>{children}</>;
  }

  // Honest first-run gate when Supabase env vars aren't configured yet
  if (isHydrated && !supabaseReady && !isLocalPreview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-app)] p-6">
        <div className="card-surface w-full max-w-xl rounded-2xl p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">DSA Mastery</h1>
              <p className="text-sm text-[var(--text-muted)]">
                Learn DSA. Understand Patterns. Master Problem Solving.
              </p>
            </div>
          </div>

          <div className="mb-5 rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-4 text-sm leading-6 text-[var(--text-primary)]">
            <p className="mb-1 flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="h-4 w-4" /> Private Academy Setup Status
            </p>
            Supabase credentials are not configured yet in <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.env.local</code>.
            For full cloud authentication, PostgreSQL Row Level Security, and cross-device sync, copy{" "}
            <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.env.example</code>{" "}
            to <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.env.local</code> and add your Supabase project keys.
          </div>

          <ul className="mb-6 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• 25 beginner-friendly C++ Foundations lessons (English + తెలుగు)</li>
            <li>• 22-stage interactive prerequisite DSA Roadmap</li>
            <li>• All 20 mandatory DSA Patterns with 13-section notes & dry-run tables</li>
            <li>• 200+ verified LeetCode problems (6 Easy / 3 Medium / 1 Hard per pattern)</li>
            <li>• Monaco C++17/C++20 compiler, AI Tutor (Learn/Hint/Debug), Quizzes, Revision & Mistake Notebook</li>
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={enterLocalPreview}
              className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700"
            >
              Launch Local Personal Workspace
            </button>
            <button
              onClick={toggleTheme}
              className="rounded-xl border border-[var(--border-strong)] px-4 py-3 text-sm font-medium transition hover:bg-[var(--bg-surface-muted)]"
            >
              {store.settings.theme === "dark" ? "Light Theme" : "Dark Theme"}
            </button>
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Local Personal Workspace stores progress in your browser only — no hardcoded passwords or public accounts are created. Connect Supabase anytime for private authenticated cloud sync.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] transition-transform duration-200 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-5">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight tracking-tight">DSA Mastery</div>
              <div className="text-[11px] font-medium text-[var(--text-muted)]">C++ Academy</div>
            </div>
          </Link>
          <button
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all",
                  active
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-white" : "text-[var(--text-muted)]")} />
                <span className="truncate">{label}</span>
                {href === "/revision" && stats.pendingRevisions > 0 && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                      active ? "bg-white/20 text-white" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                    )}
                  >
                    {stats.pendingRevisions}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Subtle footer progress + local/cloud status */}
        <div className="border-t border-[var(--border-subtle)] p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--text-secondary)]">Overall Mastery</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {stats.overallCompletionPct}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
              style={{ width: `${Math.max(2, stats.overallCompletionPct)}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isAuthenticated ? "bg-emerald-500" : "bg-amber-500"
              )}
            />
            {isAuthenticated ? "Supabase Sync Active" : "Local Browser Mode"}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 backdrop-blur-md lg:px-8">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 flex-1 max-w-md items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 text-sm text-[var(--text-muted)] transition hover:border-[var(--border-strong)]"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="truncate">Search patterns, lessons, LeetCode problems...</span>
            <kbd className="ml-auto hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[11px] sm:inline-block">
              Ctrl+K
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-2">
            {/* Streak Counter */}
            <Link
              href="/profile"
              className="flex items-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
              title="Current learning streak"
            >
              <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
              <span>{stats.currentStreak}d</span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileMenuOpen(false);
                }}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-muted)]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {stats.pendingRevisions > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>
              {notifOpen && (
                <div className="card-surface absolute right-0 mt-2 w-80 rounded-2xl p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Learning Reminders</h3>
                    <span className="text-xs text-[var(--text-muted)]">
                      {stats.pendingRevisions} pending
                    </span>
                  </div>
                  {store.revisionTasks.filter((t) => t.status === "pending").length === 0 ? (
                    <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                      All caught up! Complete a pattern or flag a problem to schedule revisions.
                    </p>
                  ) : (
                    <div className="max-h-60 space-y-2 overflow-y-auto">
                      {store.revisionTasks
                        .filter((t) => t.status === "pending")
                        .slice(0, 5)
                        .map((t) => (
                          <Link
                            key={t.id}
                            href="/revision"
                            onClick={() => setNotifOpen(false)}
                            className="block rounded-lg border border-[var(--border-subtle)] p-2.5 text-xs hover:bg-[var(--bg-surface-muted)]"
                          >
                            <div className="font-semibold">{t.title}</div>
                            <div className="text-[var(--text-muted)]">Due {t.dueDate} • {t.reason}</div>
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Theme Switch */}
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-muted)]"
              aria-label="Toggle theme"
              title="Switch light/dark theme"
            >
              {store.settings.theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileMenuOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex h-9 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-1.5 pr-3 text-xs font-semibold transition hover:border-[var(--border-strong)]"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-[11px] font-bold text-white">
                  {store.profile.name.slice(0, 1).toUpperCase()}
                </div>
                <span className="hidden max-w-[90px] truncate sm:inline">{store.profile.name}</span>
              </button>
              {profileMenuOpen && (
                <div className="card-surface absolute right-0 mt-2 w-56 rounded-2xl p-2 text-sm">
                  <div className="border-b border-[var(--border-subtle)] px-3 py-2">
                    <div className="truncate font-semibold">{store.profile.name}</div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {store.profile.learningLevel}
                    </div>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-[var(--bg-surface-muted)]"
                  >
                    <User className="h-4 w-4" /> My Profile
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-[var(--bg-surface-muted)]"
                  >
                    <Settings className="h-4 w-4" /> Settings
                  </Link>
                  <button
                    onClick={signOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-rose-500 hover:bg-rose-500/10"
                  >
                    <LogOut className="h-4 w-4" /> {isAuthenticated ? "Sign Out" : "Exit Local Mode"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Global Search Modal (lazy-loaded only when opened) */}
      {searchOpen && <GlobalSearchModal onClose={() => setSearchOpen(false)} />}

      {/* Secret Final Badge Celebration Modal */}
      {celebratingBadge && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <div className="card-surface relative w-full max-w-md overflow-hidden rounded-3xl p-8 text-center">
            <div className="mx-auto mb-5 flex h-24 w-24 animate-badge-float items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 text-slate-950 shadow-2xl shadow-amber-500/40">
              <Crown className="h-12 w-12" />
            </div>
            <div className="shimmer-gold mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
              <Sparkles className="h-3.5 w-3.5" /> Secret Reward Revealed!
            </div>
            <h2 className="mt-2 text-2xl font-extrabold">{celebratingBadge.title}</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              {celebratingBadge.description}
            </p>
            <button
              onClick={dismissCelebration}
              className="mt-6 w-full rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Claim My Glory
            </button>
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="card-surface flex min-w-[260px] items-start gap-3 rounded-xl p-3.5 text-sm shadow-xl"
          >
            <div className="flex-1">
              <div className="font-semibold">{t.title}</div>
              {t.description && (
                <div className="text-xs text-[var(--text-muted)]">{t.description}</div>
              )}
            </div>
            <button onClick={() => dismissToast(t.id)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
