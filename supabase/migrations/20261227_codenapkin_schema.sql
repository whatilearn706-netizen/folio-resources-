-- CodeNapkin (Built by Kollabrix)
-- Supabase PostgreSQL schema proposal with strict Row Level Security (RLS)
-- Review and apply via Supabase SQL Editor before switching frontend storage to these tables.

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null,
  completed_chapters text[] not null default '{}',
  watched_videos text[] not null default '{}',
  solved_drills text[] not null default '{}',
  updated_at timestamptz not null default now(),
  constraint user_progress_user_track_unique unique (user_id, track_id)
);

create index if not exists idx_user_progress_user_id on public.user_progress (user_id);

create table if not exists public.user_snippets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null,
  filename text not null,
  code text not null default '',
  updated_at timestamptz not null default now(),
  constraint user_snippets_user_track_file_unique unique (user_id, track_id, filename)
);

create index if not exists idx_user_snippets_user_id on public.user_snippets (user_id);

create table if not exists public.user_planner (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  study_date date not null default current_date,
  goals jsonb not null default '[]'::jsonb,
  streak_count integer not null default 0,
  updated_at timestamptz not null default now(),
  constraint user_planner_user_date_unique unique (user_id, study_date)
);

create index if not exists idx_user_planner_user_id on public.user_planner (user_id);

-- Enable Row Level Security (RLS) on every user-owned table
alter table public.user_progress enable row level security;
alter table public.user_snippets enable row level security;
alter table public.user_planner enable row level security;

-- user_progress policies
create policy "Users can view own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own progress"
  on public.user_progress for delete
  using (auth.uid() = user_id);

-- user_snippets policies
create policy "Users can view own snippets"
  on public.user_snippets for select
  using (auth.uid() = user_id);

create policy "Users can insert own snippets"
  on public.user_snippets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own snippets"
  on public.user_snippets for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own snippets"
  on public.user_snippets for delete
  using (auth.uid() = user_id);

-- user_planner policies
create policy "Users can view own planner"
  on public.user_planner for select
  using (auth.uid() = user_id);

create policy "Users can insert own planner"
  on public.user_planner for insert
  with check (auth.uid() = user_id);

create policy "Users can update own planner"
  on public.user_planner for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own planner"
  on public.user_planner for delete
  using (auth.uid() = user_id);
