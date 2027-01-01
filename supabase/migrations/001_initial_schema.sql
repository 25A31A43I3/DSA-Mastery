-- ==============================================================================
-- DSA Mastery – Complete Supabase PostgreSQL Schema & Row Level Security
-- Migration: 001_initial_schema.sql
-- ==============================================================================

-- Enable required extensions
create extension if not exists "pgcrypto";

-- Helper function: automatically maintain updated_at timestamps
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ==============================================================================
-- 1. PROFILES
-- ==============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default 'Learner',
  avatar_url text,
  learning_level text not null default 'Beginner'
    check (learning_level in ('Absolute Beginner', 'Beginner', 'Intermediate', 'Advanced', 'Interview Ready')),
  bio text default '',
  timezone text not null default 'Asia/Kolkata',
  is_admin boolean not null default false,
  joined_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Auto-create profile, settings, and streak rows on new authorized auth user
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.streaks (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ==============================================================================
-- 2. USER SETTINGS (Theme, Language, AI prefs, Compiler prefs, Secret Badge rules)
-- ==============================================================================
create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'dark' check (theme in ('light', 'dark', 'system')),
  primary_language text not null default 'en' check (primary_language in ('en', 'te')),
  show_telugu_by_default boolean not null default true,
  daily_goal_minutes integer not null default 60 check (daily_goal_minutes between 10 and 480),
  daily_goal_problems integer not null default 2 check (daily_goal_problems between 1 and 20),
  timezone text not null default 'Asia/Kolkata',
  editor_font_size integer not null default 14 check (editor_font_size between 11 and 24),
  cpp_standard text not null default 'cpp17' check (cpp_standard in ('cpp17', 'cpp20')),
  ai_default_mode text not null default 'hint' check (ai_default_mode in ('learn', 'hint', 'debug')),
  ai_preferred_model text not null default 'gemini-2.5-flash',
  secret_badge_rules jsonb not null default '{
    "requireAllRoadmapStages": true,
    "requireAllPatterns": true,
    "requireCompulsoryProblems": 200,
    "requireAllQuizzesPassed": true,
    "requireFinalAssessment": true,
    "minQuizPassScore": 70
  }'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_user_settings_updated_at
  before update on public.user_settings
  for each row execute function public.handle_updated_at();

-- ==============================================================================
-- 3. LEARNING TOPICS (22 Roadmap Stages)
-- ==============================================================================
create table if not exists public.learning_topics (
  id text primary key,
  stage_number integer not null unique,
  slug text not null unique,
  title text not null,
  short_description text not null,
  description_te text not null default '',
  prerequisites text[] not null default '{}',
  estimated_hours numeric(4,1) not null default 4.0,
  category text not null default 'pattern'
    check (category in ('foundations', 'analysis', 'data-structure', 'pattern', 'interview')),
  pattern_slug text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_learning_topics_stage on public.learning_topics(stage_number);

-- ==============================================================================
-- 4. PATTERNS (20 Mandatory DSA Patterns)
-- ==============================================================================
create table if not exists public.patterns (
  id text primary key,
  pattern_number integer not null unique check (pattern_number between 1 and 20),
  slug text not null unique,
  title text not null,
  difficulty text not null default 'Beginner'
    check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  estimated_minutes integer not null default 120,
  definition_en text not null,
  definition_te text not null,
  core_idea text not null,
  special_features jsonb not null default '{}'::jsonb,
  uses jsonb not null default '{}'::jsonb,
  problem_clues jsonb not null default '{}'::jsonb,
  when_to_use jsonb not null default '{}'::jsonb,
  how_to_use jsonb not null default '{}'::jsonb,
  comparisons jsonb not null default '[]'::jsonb,
  easy_examples jsonb not null default '[]'::jsonb,
  complexity_analysis jsonb not null default '{}'::jsonb,
  common_mistakes jsonb not null default '[]'::jsonb,
  interview_tips jsonb not null default '[]'::jsonb,
  quick_revision jsonb not null default '{}'::jsonb,
  related_videos jsonb not null default '[]'::jsonb,
  is_complete boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_patterns_number on public.patterns(pattern_number);

-- ==============================================================================
-- 5. SUBTOPICS (Detailed Subtopic Notes for Each Pattern)
-- ==============================================================================
create table if not exists public.subtopics (
  id text primary key,
  pattern_id text not null references public.patterns(id) on delete cascade,
  slug text not null,
  order_index integer not null,
  title text not null,
  explanation_en text not null,
  explanation_te text not null default '',
  code_example text,
  expected_output text,
  key_takeaway text,
  created_at timestamptz not null default timezone('utc', now()),
  unique (pattern_id, slug)
);

create index if not exists idx_subtopics_pattern on public.subtopics(pattern_id, order_index);

-- ==============================================================================
-- 6. LESSONS (25 C++ Foundations Lessons + Supplementary Pattern Lessons)
-- ==============================================================================
create table if not exists public.lessons (
  id text primary key,
  lesson_number integer not null,
  slug text not null unique,
  track text not null default 'cpp-foundations'
    check (track in ('cpp-foundations', 'dsa-pattern', 'interview-prep')),
  pattern_id text references public.patterns(id) on delete set null,
  title text not null,
  summary_en text not null,
  notes_en text not null,
  notes_te text not null,
  code_example text not null,
  expected_output text not null default '',
  practice_exercise jsonb not null default '{}'::jsonb,
  common_mistakes jsonb not null default '[]'::jsonb,
  mini_quiz jsonb not null default '[]'::jsonb,
  related_video_url text,
  estimated_minutes integer not null default 25,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_lessons_track on public.lessons(track, lesson_number);

-- ==============================================================================
-- 7. LESSON PROGRESS (Per-user completion & time spent)
-- ==============================================================================
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  status text not null default 'in_progress'
    check (status in ('not_started', 'in_progress', 'completed')),
  time_spent_minutes integer not null default 0,
  completed_at timestamptz,
  last_viewed_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, lesson_id)
);

create index if not exists idx_lesson_progress_user on public.lesson_progress(user_id, status);

create trigger trg_lesson_progress_updated_at
  before update on public.lesson_progress
  for each row execute function public.handle_updated_at();

-- ==============================================================================
-- 8. PROBLEMS (200+ Curated LeetCode Questions – NO hidden solutions)
-- ==============================================================================
create table if not exists public.problems (
  id text primary key,
  leetcode_number integer,
  slug text not null unique,
  title text not null,
  leetcode_url text not null,
  difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  primary_pattern_id text not null references public.patterns(id) on delete cascade,
  secondary_patterns text[] not null default '{}',
  tags text[] not null default '{}',
  short_description text not null,
  starter_code_cpp text not null default '',
  sample_input text not null default '',
  sample_output text not null default '',
  is_compulsory boolean not null default true,
  section text not null default 'core'
    check (section in ('core', 'extra-beginner', 'extra-intermediate', 'extra-advanced')),
  pattern_explanation_note text,
  related_video_url text,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_problems_pattern on public.problems(primary_pattern_id, difficulty);
create index if not exists idx_problems_compulsory on public.problems(is_compulsory);

-- ==============================================================================
-- 9. PROBLEM ATTEMPTS (User status, bookmarks, saved drafts, submissions)
-- ==============================================================================
create table if not exists public.problem_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_id text not null references public.problems(id) on delete cascade,
  status text not null default 'not_started'
    check (status in ('not_started', 'attempted', 'solved', 'needs_revision')),
  is_bookmarked boolean not null default false,
  attempt_count integer not null default 0,
  last_code_cpp text default '',
  last_verdict text,
  time_spent_minutes integer not null default 0,
  solved_at timestamptz,
  last_attempted_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, problem_id)
);

create index if not exists idx_problem_attempts_user on public.problem_attempts(user_id, status);
create index if not exists idx_problem_attempts_bookmarked on public.problem_attempts(user_id, is_bookmarked);

create trigger trg_problem_attempts_updated_at
  before update on public.problem_attempts
  for each row execute function public.handle_updated_at();

-- ==============================================================================
-- 10. PERSONAL PROBLEM NOTES
-- ==============================================================================
create table if not exists public.personal_problem_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_id text references public.problems(id) on delete cascade,
  pattern_id text references public.patterns(id) on delete set null,
  title text not null default 'Note',
  content text not null default '',
  source text not null default 'user' check (source in ('user', 'ai_tutor')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_notes_user_problem on public.personal_problem_notes(user_id, problem_id);

create trigger trg_notes_updated_at
  before update on public.personal_problem_notes
  for each row execute function public.handle_updated_at();

-- ==============================================================================
-- 11. QUIZZES & QUIZ QUESTIONS & QUIZ ATTEMPTS
-- ==============================================================================
create table if not exists public.quizzes (
  id text primary key,
  slug text not null unique,
  title text not null,
  description text not null,
  scope text not null check (scope in ('foundation', 'pattern', 'mixed', 'final-assessment')),
  reference_id text,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced', 'Mixed')),
  time_limit_seconds integer not null default 600,
  pass_percentage integer not null default 70,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.quiz_questions (
  id text primary key,
  quiz_id text not null references public.quizzes(id) on delete cascade,
  order_index integer not null,
  question_type text not null
    check (question_type in ('mcq', 'output', 'complexity', 'pattern-id', 'find-bug', 'concept', 'dry-run')),
  prompt text not null,
  code_snippet text,
  options jsonb not null,
  correct_option_index integer not null,
  explanation_en text not null,
  explanation_te text not null,
  topic_tag text not null
);

create index if not exists idx_quiz_questions_quiz on public.quiz_questions(quiz_id, order_index);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_id text not null references public.quizzes(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  score integer not null,
  total_questions integer not null,
  percentage numeric(5,2) not null,
  passed boolean not null,
  time_taken_seconds integer not null default 0,
  topic_breakdown jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_quiz_attempts_user on public.quiz_attempts(user_id, quiz_id);

-- ==============================================================================
-- 12. BADGES & USER BADGES (Including hidden Secret Surprise Badge)
-- ==============================================================================
create table if not exists public.badges (
  id text primary key,
  slug text not null unique,
  title text not null,
  description text not null,
  icon text not null,
  accent_color text not null default '#6366f1',
  is_secret boolean not null default false,
  criteria_type text not null,
  criteria_threshold integer not null default 1,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_id text not null references public.badges(id) on delete cascade,
  unlocked_at timestamptz not null default timezone('utc', now()),
  unique (user_id, badge_id)
);

create index if not exists idx_user_badges_user on public.user_badges(user_id);

-- ==============================================================================
-- 13. DAILY ACTIVITY & STREAKS
-- ==============================================================================
create table if not exists public.daily_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  minutes_spent integer not null default 0,
  lessons_completed integer not null default 0,
  problems_attempted integer not null default 0,
  problems_solved integer not null default 0,
  quizzes_completed integer not null default 0,
  revisions_completed integer not null default 0,
  compiler_runs integer not null default 0,
  is_meaningful_day boolean not null default false,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, activity_date)
);

create index if not exists idx_daily_activity_user_date on public.daily_activity(user_id, activity_date desc);

create trigger trg_daily_activity_updated_at
  before update on public.daily_activity
  for each row execute function public.handle_updated_at();

create table if not exists public.streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_active_date date,
  updated_at timestamptz not null default timezone('utc', now())
);

-- ==============================================================================
-- 14. REVISION TASKS (Spaced Repetition: 1, 3, 7, 14 days)
-- ==============================================================================
create table if not exists public.revision_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null check (item_type in ('pattern', 'problem', 'lesson', 'subtopic')),
  item_id text not null,
  title text not null,
  interval_days integer not null default 1 check (interval_days in (1, 3, 7, 14)),
  due_date date not null,
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  reason text not null default 'Scheduled spaced repetition',
  status text not null default 'pending' check (status in ('pending', 'completed', 'skipped')),
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_revision_tasks_user_due on public.revision_tasks(user_id, status, due_date);

-- ==============================================================================
-- 15. MISTAKE NOTEBOOK
-- ==============================================================================
create table if not exists public.mistake_notebook (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_title text not null,
  problem_id text references public.problems(id) on delete set null,
  pattern_id text references public.patterns(id) on delete set null,
  category text not null check (category in (
    'Logic error',
    'Off-by-one error',
    'Wrong pattern',
    'Time complexity issue',
    'Space complexity issue',
    'STL misunderstanding',
    'Edge-case failure',
    'Syntax or compilation issue'
  )),
  incorrect_approach text not null,
  why_it_failed text not null,
  correct_insight text not null,
  edge_cases text not null default '',
  personal_notes text not null default '',
  revision_date date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_mistakes_user on public.mistake_notebook(user_id, category);

create trigger trg_mistakes_updated_at
  before update on public.mistake_notebook
  for each row execute function public.handle_updated_at();

-- ==============================================================================
-- 16. AI CONVERSATIONS & MESSAGES
-- ==============================================================================
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New DSA Session',
  mode text not null default 'hint' check (mode in ('learn', 'hint', 'debug')),
  language text not null default 'en' check (language in ('en', 'te', 'bilingual')),
  context_pattern_id text references public.patterns(id) on delete set null,
  context_problem_id text references public.problems(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_ai_conversations_user on public.ai_conversations(user_id, updated_at desc);

create trigger trg_ai_conversations_updated_at
  before update on public.ai_conversations
  for each row execute function public.handle_updated_at();

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  saved_to_notes boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_ai_messages_conv on public.ai_messages(conversation_id, created_at);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) – STRICT PRIVATE ISOLATION
-- ==============================================================================
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.learning_topics enable row level security;
alter table public.patterns enable row level security;
alter table public.subtopics enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.problems enable row level security;
alter table public.problem_attempts enable row level security;
alter table public.personal_problem_notes enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.daily_activity enable row level security;
alter table public.streaks enable row level security;
alter table public.revision_tasks enable row level security;
alter table public.mistake_notebook enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;

-- Authenticated read-only curriculum tables
create policy "Authenticated users read learning_topics"
  on public.learning_topics for select to authenticated using (true);
create policy "Authenticated users read patterns"
  on public.patterns for select to authenticated using (true);
create policy "Authenticated users read subtopics"
  on public.subtopics for select to authenticated using (true);
create policy "Authenticated users read lessons"
  on public.lessons for select to authenticated using (true);
create policy "Authenticated users read problems"
  on public.problems for select to authenticated using (true);
create policy "Authenticated users read quizzes"
  on public.quizzes for select to authenticated using (true);
create policy "Authenticated users read quiz_questions"
  on public.quiz_questions for select to authenticated using (true);
create policy "Authenticated users read badges"
  on public.badges for select to authenticated using (true);

-- Strict owner-only policies for all personal user tables
create policy "Owner access profiles select" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "Owner access profiles update" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "Owner access user_settings" on public.user_settings
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access lesson_progress" on public.lesson_progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access problem_attempts" on public.problem_attempts
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access personal_problem_notes" on public.personal_problem_notes
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access quiz_attempts" on public.quiz_attempts
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access user_badges" on public.user_badges
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access daily_activity" on public.daily_activity
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access streaks" on public.streaks
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access revision_tasks" on public.revision_tasks
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access mistake_notebook" on public.mistake_notebook
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access ai_conversations" on public.ai_conversations
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner access ai_messages" on public.ai_messages
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
