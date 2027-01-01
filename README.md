# DSA Mastery – Personal C++ DSA Learning Academy

> **Learn DSA. Understand Patterns. Master Problem Solving.**

A private, full-stack C++ Data Structures & Algorithms learning platform inspired by structured learning academies (English primary explanations + natural Simple Telugu explanations alongside/below).

---

## Features Implemented

1. **Personalized Dashboard (`/`)** – Welcome hero, Continue Learning card, current roadmap stage, overall completion, patterns mastered, Easy/Medium/Hard statistics, learning streaks, daily goals, 7-day Recharts activity graph, daily coding challenge, recent activity, upcoming revisions, earned badges, and a subtle hidden mystery reward indicator.
2. **C++ Foundations Course (`/foundations`)** – All **25 beginner-friendly lessons** (Intro to C++ through Big O notation) with English notes, Simple Telugu explanations, runnable C++ examples, expected outputs, practice exercises, common mistakes, and interactive mini quizzes.
3. **Interactive 22-Stage DSA Roadmap (`/roadmap`)** – Beginner-to-interview prerequisite progression with estimated hours, real completion %, and status badges (never strictly locking revision).
4. **All 20 DSA Patterns (`/patterns` & `/patterns/[slug]`)** – Every mandatory pattern uses the **13-section mastery structure**: Definition (English + Telugu), Special Features, Uses, Problem Clues, When to Use, How to Use (template + steps), Pattern Comparisons, Detailed Subtopics (with code examples), **Two Original Easy Examples** (with iteration-by-iteration narratives & dry-run tables), Complexity Analysis, Common Mistakes, Interview Tips, Quick Revision Flashcards, and teaching script.
5. **Verified LeetCode DSA Sheet (`/dsa-sheet`)** – **211 genuine LeetCode problems** (**200 compulsory core: EXACTLY 6 Easy, 3 Medium, 1 Hard per pattern** + 11 extra bonus challenges). Filters by pattern, difficulty, status, bookmarks, core/extra, search, personal notes, and **no leaked solution code**.
6. **Monaco C++17 / C++20 Online Compiler (`/compiler`)** – Multiple tabs, font size, full-screen toggle, light/dark editor theme, custom stdin, multiple test cases, Save Draft, Reset to Starter, Copy Code, and secure server-side execution via `/api/compile` (Judge0 or Piston).
7. **AI DSA Tutor (`/ai-tutor`)** – Server-side `/api/ai-tutor` supporting Gemini, OpenAI, or any OpenAI-compatible provider with **Learn**, **Hint** (progressive clues without spoiling answers), and **Debug** modes, English / Telugu / Bilingual selector, conversation history, and Save-to-Notes.
8. **Quizzes & Final Assessment (`/quizzes`)** – Timed MCQ, output prediction, complexity, pattern-ID, find-the-bug, and dry-run questions with no answers before submission, plus post-submission English + Telugu explanations and automatic revision scheduling for weak topics.
9. **Interview Preparation (`/interview`)** – Categorized Q&A clearly separating Verified Classics from General Interview Practice, plus a **Timed Mock Interview Mode**.
10. **Revision Centre (`/revision`)** – Spaced repetition reminders (1 / 3 / 7 / 14 days), pending queue, flagged & bookmarked problems, and cross-pattern flashcards.
11. **Mistake Notebook (`/mistakes`)** – Full CRUD tracking across all 8 mistake categories.
12. **Profile, Streaks & Badges (`/profile`)** – Timezone-aware meaningful-day streak tracker, 28-day activity calendar heatmap, strong/weak topic analysis, 12 visible badges, and **1 Hidden Secret Final Badge** (name, artwork, and description stay hidden until unlocked!).
13. **Settings (`/settings`)** – Theme, timezone, Telugu default visibility, daily goals, C++ standard, AI preferences, configurable Secret Final Badge rules, JSON backup export, and progress reset.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Recharts, Lucide Icons
- **Code Editor:** `@monaco-editor/react`
- **Backend / API Routes:** Next.js Route Handlers (`/api/health`, `/api/compile`, `/api/ai-tutor`, `/auth/callback`)
- **Database & Auth:** Supabase PostgreSQL + Supabase Auth + strict Row Level Security (`supabase/migrations/001_initial_schema.sql`)
- **Deployment:** Vercel-ready

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run verify:content
npm run dev
```

Open `http://localhost:3000`.

- **With Supabase configured:** Private authenticated login (`/login`), strict RLS isolation, and cloud sync.
- **Without Supabase configured yet:** Honest setup screen allowing you to explicitly launch **Local Personal Workspace Mode** (browser `localStorage`, no hardcoded passwords or fake credentials) while you configure cloud keys.

---

## 1. Supabase Setup (Auth + PostgreSQL + RLS)

1. Create a new project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the full contents of [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql). This creates all 21 tables, indexes, `updated_at` triggers, auto-profile trigger, and strict owner-only Row Level Security policies.
3. In **Authentication → Providers → Email**, disable public sign-ups (`Enable Sign Ups = OFF`).
4. In **Authentication → Users**, manually invite/create your single private user account.
5. Set these in `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ALLOWED_USER_EMAILS=you@example.com`
   - `ALLOW_PUBLIC_SIGNUP=false`

---

## 2. C++ Online Compiler Setup (Server-Side ONLY)

Arbitrary C++ is **never** executed directly on the web server. Configure either:

### Option A: Judge0 CE (RapidAPI or self-hosted)
```env
COMPILER_PROVIDER=judge0
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your-rapidapi-key
JUDGE0_API_HOST=judge0-ce.p.rapidapi.com
JUDGE0_CPP17_LANGUAGE_ID=54
JUDGE0_CPP20_LANGUAGE_ID=54
```

### Option B: Piston API (self-hosted or compatible endpoint)
```env
COMPILER_PROVIDER=piston
PISTON_API_URL=https://emkc.org/api/v2/piston
```

---

## 3. AI DSA Tutor Setup (Server-Side ONLY)

Supports Google Gemini (OpenAI-compatible endpoint), OpenAI, OpenRouter, Groq, or Ollama:

```env
AI_PROVIDER=gemini
AI_API_KEY=your-gemini-or-openai-api-key
AI_MODEL=gemini-2.5-flash
AI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
```

---

## 4. Deployment to Vercel

1. Push this repository to a private GitHub repo.
2. Import into Vercel and add all environment variables from `.env.example`.
3. Update `NEXT_PUBLIC_APP_URL` and Supabase **Redirect URLs** to include `https://your-app.vercel.app/auth/callback`.
4. Deploy.

---

## Verification & Scripts

- `npm run verify:content` – Validates 25 Foundations lessons, 22 Roadmap stages, 20 DSA patterns, and exact 6E/3M/1H difficulty distribution across 200 core LeetCode entries.
- `npm run typecheck` – Runs strict TypeScript checks (`tsc --noEmit`).
- `npm run build` – Builds production Next.js bundle.

---

## QA Test Checklist

- [x] Content count & difficulty verification (`npm run verify:content`)
- [x] Strict TypeScript check (`npm run typecheck`)
- [x] Production build verification (`npm run build`)
- [ ] Configure `.env.local` with Supabase project & verify private login/logout + password reset
- [ ] Verify RLS isolation (second unauthorized email cannot access data or sign in)
- [ ] Configure Judge0/Piston key & test C++17/C++20 compile, stdin, multiple test cases, compilation error & timeout handling
- [ ] Configure AI API key & test Learn/Hint/Debug modes in English, Telugu, and Bilingual
- [ ] Verify streak increment only on meaningful activity using configured timezone
- [ ] Verify theme switch persistence across reloads and mobile sidebar responsiveness
