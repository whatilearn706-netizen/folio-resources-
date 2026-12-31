-- CodeNapkin (Built by Kollabrix)
-- Unified Production Schema for Supabase Project: codenapkin-in (ap-south-1)
-- Covers: Profiles, Napkin Streak (0->60m), Napkin Coin (max 3-day restore),
--         Napkin Themes (3Q x 5 days), NappedOwl (20-day streak levels 1..6),
--         11-Track Progress, Saved Compiler Snippets, Study Planner,
--         and Video Recommendations + Likes.
--
-- Security design:
--   * RLS enabled on every table in `public`
--   * Uses `TO authenticated` / `TO anon` (never deprecated `auth.role()`)
--   * Uses `(select auth.uid()) = user_id` for per-statement caching
--   * Every UPDATE policy includes both USING and WITH CHECK
--   * Internal trigger functions live in unexposed `app_private` schema
--   * Explicit least-privilege GRANTs for Data API roles

-- 0. Private schema for internal triggers (not exposed via Data API)
create schema if not exists app_private;
revoke all on schema app_private from public;

-- Safe updated_at trigger helper (SECURITY INVOKER, empty search_path)
create or replace function app_private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- 1. Learner Profiles & Reward Summary
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text unique,
  display_name text not null default 'Learner',
  avatar_url text,
  bio text,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  status text not null default 'active' check (status in ('active', 'suspended', 'deactivated')),
  is_portfolio_public boolean not null default false,

  -- Study & Streak Summary (Napkin Streak / Napkin Coin / NappedOwl)
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_check_in_date date,
  total_check_ins integer not null default 0 check (total_check_ins >= 0),
  napkin_coins integer not null default 0 check (napkin_coins >= 0),
  extra_napkin_skips integer not null default 0 check (extra_napkin_skips >= 0),
  nappedowl_level smallint not null default 1 check (nappedowl_level between 1 and 6),
  rank_score integer not null default 0 check (rank_score >= 0),

  -- Studio & Theme Preferences
  active_compiler_theme text not null default 'midnight'
    check (active_compiler_theme in ('cream-dot', 'warm-graph', 'midnight', 'blueprint', 'sage-linen')),
  active_practice_theme text not null default 'midnight'
    check (active_practice_theme in ('cream-dot', 'warm-graph', 'midnight', 'blueprint', 'sage-linen')),
  focus_mode boolean not null default true,
  daily_study_time text not null default '19:00',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_rank_score on public.profiles (rank_score desc);

-- 2. Daily Active Study Log (powers M-T-W-T-F-S-S row + 0->60m live ring)
create table if not exists public.user_daily_study (
  user_id uuid not null references auth.users (id) on delete cascade,
  study_date date not null default current_date,
  active_seconds integer not null default 0 check (active_seconds >= 0),
  questions_solved integer not null default 0 check (questions_solved >= 0),
  status text not null default 'studied_partial'
    check (status in ('studied_hour', 'studied_partial', 'coin_restored', 'missed')),
  coin_used boolean not null default false,
  coins_earned_today integer not null default 0 check (coins_earned_today >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, study_date),
  constraint user_daily_study_coin_status_check check (not coin_used or status = 'coin_restored')
);

create index if not exists idx_user_daily_study_user_date
  on public.user_daily_study (user_id, study_date desc);

-- 3. Rewards Audit Ledger (Coins, Extra Napkin Skips, Themes, NappedOwl upgrades)
create table if not exists public.user_rewards_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  event_type text not null check (
    event_type in (
      'hour_coin',
      'streak_restore_coin',
      'like_bonus_coin',
      'extra_napkin_skip',
      'theme_unlock',
      'nappedowl_upgrade'
    )
  ),
  coin_delta integer not null default 0,
  reference_date date,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_user_rewards_ledger_user_created
  on public.user_rewards_ledger (user_id, created_at desc);

-- 4. Unlocked Napkin Themes (3 questions/day x 5 days unlocks compiler & practice themes)
create table if not exists public.user_theme_unlocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  theme_id text not null check (theme_id in ('cream-dot', 'warm-graph', 'midnight', 'blueprint', 'sage-linen')),
  surface text not null check (surface in ('compiler', 'practice')),
  unlocked_at timestamptz not null default now(),
  primary key (user_id, theme_id, surface)
);

-- 5. 11-Track Learning Progress
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null check (
    track_id in (
      'java', 'python', 'html', 'css', 'javascript',
      'react', 'sql', 'mysql', 'excel', 'cpp', 'c'
    )
  ),
  completed_chapters text[] not null default '{}',
  watched_videos text[] not null default '{}',
  solved_drills text[] not null default '{}',
  solved_external text[] not null default '{}',
  struggled_topics text[] not null default '{}',
  updated_at timestamptz not null default now(),
  constraint user_progress_user_track_unique unique (user_id, track_id)
);

create index if not exists idx_user_progress_user_id on public.user_progress (user_id);

-- 6. Saved Compiler Code Snippets
create table if not exists public.user_snippets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null check (
    track_id in (
      'java', 'python', 'html', 'css', 'javascript',
      'react', 'sql', 'mysql', 'excel', 'cpp', 'c'
    )
  ),
  filename text not null,
  topic_id text,
  code text not null default '',
  updated_at timestamptz not null default now(),
  constraint user_snippets_user_track_file_unique unique (user_id, track_id, filename)
);

create index if not exists idx_user_snippets_user_id on public.user_snippets (user_id);

-- 7. Study Planner Items
create table if not exists public.user_planner (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null check (
    track_id in (
      'java', 'python', 'html', 'css', 'javascript',
      'react', 'sql', 'mysql', 'excel', 'cpp', 'c'
    )
  ),
  day_of_week text not null check (day_of_week in ('Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun')),
  scheduled_time text not null,
  title text not null,
  duration_min integer not null default 30 check (duration_min > 0 and duration_min <= 480),
  is_recall boolean not null default false,
  completed boolean not null default false,
  topic_id text,
  updated_at timestamptz not null default now()
);

create index if not exists idx_user_planner_user_day
  on public.user_planner (user_id, day_of_week);

-- 8. Student Video Recommendations (rank -> reach -> likes -> +bonus Napkin Coins)
create table if not exists public.video_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null check (
    track_id in (
      'java', 'python', 'html', 'css', 'javascript',
      'react', 'sql', 'mysql', 'excel', 'cpp', 'c'
    )
  ),
  title text not null,
  video_url text not null check (video_url like 'https://%'),
  notes text,
  likes_count integer not null default 0 check (likes_count >= 0),
  reach_score integer not null default 0 check (reach_score >= 0),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_video_recs_track_reach
  on public.video_recommendations (track_id, reach_score desc, likes_count desc)
  where is_published = true;
create index if not exists idx_video_recs_user_id
  on public.video_recommendations (user_id);

-- 9. Likes on Video Recommendations
create table if not exists public.video_likes (
  video_id uuid not null references public.video_recommendations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (video_id, user_id)
);

create index if not exists idx_video_likes_user_id on public.video_likes (user_id);

-- 10. updated_at triggers
drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function app_private.set_updated_at();

drop trigger if exists trg_user_daily_study_updated_at on public.user_daily_study;
create trigger trg_user_daily_study_updated_at
  before update on public.user_daily_study
  for each row execute function app_private.set_updated_at();

drop trigger if exists trg_user_progress_updated_at on public.user_progress;
create trigger trg_user_progress_updated_at
  before update on public.user_progress
  for each row execute function app_private.set_updated_at();

drop trigger if exists trg_user_snippets_updated_at on public.user_snippets;
create trigger trg_user_snippets_updated_at
  before update on public.user_snippets
  for each row execute function app_private.set_updated_at();

drop trigger if exists trg_user_planner_updated_at on public.user_planner;
create trigger trg_user_planner_updated_at
  before update on public.user_planner
  for each row execute function app_private.set_updated_at();

drop trigger if exists trg_video_recommendations_updated_at on public.video_recommendations;
create trigger trg_video_recommendations_updated_at
  before update on public.video_recommendations
  for each row execute function app_private.set_updated_at();

-- 11. Auto-create starter profile & default Midnight theme on auth.users signup
-- Lives in unexposed `app_private` schema with empty search_path.
create or replace function app_private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  fallback_name text;
begin
  fallback_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    split_part(coalesce(new.email, 'learner'), '@', 1)
  );

  insert into public.profiles (user_id, display_name, avatar_url)
  values (
    new.id,
    fallback_name,
    nullif(trim(new.raw_user_meta_data ->> 'avatar_url'), '')
  )
  on conflict (user_id) do nothing;

  insert into public.user_theme_unlocks (user_id, theme_id, surface)
  values
    (new.id, 'midnight', 'compiler'),
    (new.id, 'midnight', 'practice')
  on conflict (user_id, theme_id, surface) do nothing;

  return new;
end;
$$;

revoke all on function app_private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function app_private.handle_new_user();

-- 12. Keep video_recommendations.likes_count in sync automatically
create or replace function app_private.sync_video_like_count()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_video uuid;
begin
  target_video := case when tg_op = 'DELETE' then old.video_id else new.video_id end;
  update public.video_recommendations
  set likes_count = (
    select count(*)::integer from public.video_likes where video_id = target_video
  )
  where id = target_video;
  return null;
end;
$$;

revoke all on function app_private.sync_video_like_count() from public, anon, authenticated;

drop trigger if exists trg_video_likes_sync on public.video_likes;
create trigger trg_video_likes_sync
  after insert or delete on public.video_likes
  for each row execute function app_private.sync_video_like_count();

-- 13. Enable Row Level Security (RLS) on every exposed table
alter table public.profiles enable row level security;
alter table public.user_daily_study enable row level security;
alter table public.user_rewards_ledger enable row level security;
alter table public.user_theme_unlocks enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_snippets enable row level security;
alter table public.user_planner enable row level security;
alter table public.video_recommendations enable row level security;
alter table public.video_likes enable row level security;

-- 14. RLS Policies (strict ownership + TO authenticated/anon)

-- profiles
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- user_daily_study
create policy "daily_study_select_own"
  on public.user_daily_study for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "daily_study_insert_own"
  on public.user_daily_study for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "daily_study_update_own"
  on public.user_daily_study for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "daily_study_delete_own"
  on public.user_daily_study for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- user_rewards_ledger (users read/insert own entries; no arbitrary delete/tamper)
create policy "rewards_ledger_select_own"
  on public.user_rewards_ledger for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "rewards_ledger_insert_own"
  on public.user_rewards_ledger for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- user_theme_unlocks
create policy "theme_unlocks_select_own"
  on public.user_theme_unlocks for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "theme_unlocks_insert_own"
  on public.user_theme_unlocks for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- user_progress
create policy "progress_select_own"
  on public.user_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "progress_insert_own"
  on public.user_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "progress_update_own"
  on public.user_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "progress_delete_own"
  on public.user_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- user_snippets
create policy "snippets_select_own"
  on public.user_snippets for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "snippets_insert_own"
  on public.user_snippets for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "snippets_update_own"
  on public.user_snippets for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "snippets_delete_own"
  on public.user_snippets for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- user_planner
create policy "planner_select_own"
  on public.user_planner for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "planner_insert_own"
  on public.user_planner for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "planner_update_own"
  on public.user_planner for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "planner_delete_own"
  on public.user_planner for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- video_recommendations (published rows readable publicly; authors manage own rows)
create policy "video_recs_select_published_or_own"
  on public.video_recommendations for select
  to anon, authenticated
  using (is_published = true or (select auth.uid()) = user_id);

create policy "video_recs_insert_own"
  on public.video_recommendations for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "video_recs_update_own"
  on public.video_recommendations for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "video_recs_delete_own"
  on public.video_recommendations for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- video_likes (authenticated users manage only their own likes)
create policy "video_likes_select_own"
  on public.video_likes for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "video_likes_insert_own"
  on public.video_likes for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "video_likes_delete_own"
  on public.video_likes for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 15. Explicit Data API Grants (least privilege)
grant usage on schema public to anon, authenticated;

grant select on public.video_recommendations to anon;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_daily_study to authenticated;
grant select, insert on public.user_rewards_ledger to authenticated;
grant select, insert on public.user_theme_unlocks to authenticated;
grant select, insert, update, delete on public.user_progress to authenticated;
grant select, insert, update, delete on public.user_snippets to authenticated;
grant select, insert, update, delete on public.user_planner to authenticated;
grant select, insert, update, delete on public.video_recommendations to authenticated;
grant select, insert, delete on public.video_likes to authenticated;
