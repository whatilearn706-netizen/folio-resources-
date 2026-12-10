-- PROPOSAL ONLY — FOR PROJECT OWNER REVIEW (AGENTS.md Rule #2)
-- This table is NOT queried by the frontend yet; local progress currently
-- persists in browser localStorage so the app works with zero Supabase setup.
-- Once approved and applied in Supabase, both the web app and future mobile app
-- can sync learner progress per authenticated user.

CREATE TABLE IF NOT EXISTS public.codex_lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL CHECK (track_id IN ('beginner', 'intermediate', 'pro')),
  lesson_id TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  challenge_solved BOOLEAN NOT NULL DEFAULT FALSE,
  quiz_passed BOOLEAN NOT NULL DEFAULT FALSE,
  xp_earned INTEGER NOT NULL DEFAULT 0 CHECK (xp_earned >= 0),
  depth_mode TEXT NOT NULL DEFAULT 'simple' CHECK (depth_mode IN ('simple', 'engineer')),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_codex_lesson_progress_user_track
  ON public.codex_lesson_progress (user_id, track_id);

ALTER TABLE public.codex_lesson_progress ENABLE ROW LEVEL SECURITY;

-- Users can only read their own learning progress
CREATE POLICY "Users can read own lesson progress"
  ON public.codex_lesson_progress
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert their own learning progress
CREATE POLICY "Users can insert own lesson progress"
  ON public.codex_lesson_progress
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update their own learning progress
CREATE POLICY "Users can update own lesson progress"
  ON public.codex_lesson_progress
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can only delete their own learning progress (e.g. reset progress)
CREATE POLICY "Users can delete own lesson progress"
  ON public.codex_lesson_progress
  FOR DELETE
  USING (auth.uid() = user_id);
