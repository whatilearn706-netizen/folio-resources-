-- CodexBase Beginner Track Hub — Supabase Migration Proposal
-- Status: PROPOSAL FOR OWNER REVIEW (per AGENTS.md rule #2)
-- Frontend currently persists seamlessly to localStorage until this migration is applied
-- and corresponding types are added to src/types/database.ts.

create table if not exists public.beginner_learner_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  selected_language text not null default 'python' check (selected_language in ('java', 'python')),
  focus_mode boolean not null default true,
  daily_study_time text not null default '19:00',
  current_streak integer not null default 1,
  last_active_date date not null default current_date,
  updated_at timestamptz not null default now()
);

create table if not exists public.beginner_saved_snippets (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  language text not null check (language in ('java', 'python')),
  title text not null,
  topic_id text,
  code text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.beginner_progress_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null,
  language text not null check (language in ('java', 'python')),
  item_type text not null check (item_type in ('checkpoint', 'problem', 'external')),
  attempts integer not null default 1,
  needs_recall boolean not null default false,
  completed_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table if not exists public.beginner_planner_items (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  language text not null check (language in ('java', 'python')),
  day_of_week text not null check (day_of_week in ('Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun')),
  scheduled_time text not null,
  title text not null,
  duration_min integer not null default 30,
  is_recall boolean not null default false,
  completed boolean not null default false,
  topic_id text,
  updated_at timestamptz not null default now()
);

alter table public.beginner_learner_state enable row level security;
alter table public.beginner_saved_snippets enable row level security;
alter table public.beginner_progress_items enable row level security;
alter table public.beginner_planner_items enable row level security;

create policy "Users manage own beginner state"
  on public.beginner_learner_state for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own beginner snippets"
  on public.beginner_saved_snippets for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own beginner progress"
  on public.beginner_progress_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own beginner planner"
  on public.beginner_planner_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
