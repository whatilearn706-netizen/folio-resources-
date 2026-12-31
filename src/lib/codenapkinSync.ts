'use client';

import { createClient } from '@/lib/supabase/client';
import type {
  CodeNapkinTrackId,
  DailyStudyStatus,
  NapkinThemeId,
  NapkinThemeSurface,
  Profile,
  RewardLedgerEventType,
  UserDailyStudy,
  UserPlannerItem,
  UserProgress,
  UserSnippet,
  UserThemeUnlock,
} from '@/types/database';

export interface RewardsCloudSnapshot {
  profile: Pick<
    Profile,
    | 'user_id'
    | 'current_streak'
    | 'longest_streak'
    | 'last_check_in_date'
    | 'total_check_ins'
    | 'napkin_coins'
    | 'extra_napkin_skips'
    | 'nappedowl_level'
    | 'rank_score'
    | 'active_compiler_theme'
    | 'active_practice_theme'
  > | null;
  recentDays: UserDailyStudy[];
  unlockedThemes: UserThemeUnlock[];
}

export interface BeginnerCloudSnapshot {
  focusMode?: boolean;
  dailyStudyTime?: string;
  progress: UserProgress[];
  snippets: UserSnippet[];
  planner: UserPlannerItem[];
}

export function localDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export async function getSignedInUserId(): Promise<string | null> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user?.id) return null;
    return data.user.id;
  } catch {
    return null;
  }
}

export async function loadRewardsSnapshot(
  userId: string
): Promise<RewardsCloudSnapshot | null> {
  try {
    const supabase = createClient();
    const weekAgo = localDateKey(-6);

    const [profileRes, daysRes, themesRes] = await Promise.all([
      supabase
        .from('profiles')
        .select(
          'user_id, current_streak, longest_streak, last_check_in_date, total_check_ins, napkin_coins, extra_napkin_skips, nappedowl_level, rank_score, active_compiler_theme, active_practice_theme'
        )
        .eq('user_id', userId)
        .maybeSingle(),
      supabase
        .from('user_daily_study')
        .select('*')
        .eq('user_id', userId)
        .gte('study_date', weekAgo)
        .order('study_date', { ascending: true }),
      supabase.from('user_theme_unlocks').select('*').eq('user_id', userId),
    ]);

    return {
      profile: (profileRes.data as RewardsCloudSnapshot['profile']) ?? null,
      recentDays: (daysRes.data as UserDailyStudy[]) ?? [],
      unlockedThemes: (themesRes.data as UserThemeUnlock[]) ?? [],
    };
  } catch {
    return null;
  }
}

export async function upsertDailyStudy(
  userId: string,
  studyDate: string,
  patch: {
    active_seconds: number;
    status: DailyStudyStatus;
    coin_used?: boolean;
    coins_earned_today?: number;
    questions_solved?: number;
  }
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_daily_study').upsert(
      {
        user_id: userId,
        study_date: studyDate,
        active_seconds: Math.max(0, Math.floor(patch.active_seconds)),
        status: patch.status,
        coin_used: patch.coin_used ?? false,
        coins_earned_today: Math.max(0, Math.floor(patch.coins_earned_today ?? 0)),
        questions_solved: Math.max(0, Math.floor(patch.questions_solved ?? 0)),
      },
      { onConflict: 'user_id,study_date' }
    );
  } catch {
    // Keep local timer resilient even while offline
  }
}

export async function updateProfileRewards(
  userId: string,
  patch: Partial<
    Pick<
      Profile,
      | 'current_streak'
      | 'longest_streak'
      | 'last_check_in_date'
      | 'total_check_ins'
      | 'napkin_coins'
      | 'extra_napkin_skips'
      | 'nappedowl_level'
      | 'rank_score'
      | 'active_compiler_theme'
      | 'active_practice_theme'
      | 'focus_mode'
      | 'daily_study_time'
    >
  >
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('profiles').update(patch).eq('user_id', userId);
  } catch {
    // Non-fatal background sync
  }
}

export async function appendRewardEvent(
  userId: string,
  event: {
    event_type: RewardLedgerEventType;
    coin_delta: number;
    reference_date?: string | null;
    metadata?: Record<string, unknown>;
  }
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_rewards_ledger').insert({
      user_id: userId,
      event_type: event.event_type,
      coin_delta: event.coin_delta,
      reference_date: event.reference_date ?? null,
      metadata: event.metadata ?? {},
    });
  } catch {
    // Non-fatal background sync
  }
}

export async function ensureThemeUnlocked(
  userId: string,
  themeId: NapkinThemeId,
  surface: NapkinThemeSurface
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_theme_unlocks').upsert(
      { user_id: userId, theme_id: themeId, surface },
      { onConflict: 'user_id,theme_id,surface' }
    );
  } catch {
    // Non-fatal
  }
}

export async function loadBeginnerCloudState(
  userId: string
): Promise<BeginnerCloudSnapshot | null> {
  try {
    const supabase = createClient();
    const [profileRes, progressRes, snippetsRes, plannerRes] = await Promise.all([
      supabase
        .from('profiles')
        .select('focus_mode, daily_study_time')
        .eq('user_id', userId)
        .maybeSingle(),
      supabase.from('user_progress').select('*').eq('user_id', userId),
      supabase
        .from('user_snippets')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false }),
      supabase.from('user_planner').select('*').eq('user_id', userId),
    ]);

    return {
      focusMode:
        typeof profileRes.data?.focus_mode === 'boolean'
          ? profileRes.data.focus_mode
          : undefined,
      dailyStudyTime:
        typeof profileRes.data?.daily_study_time === 'string'
          ? profileRes.data.daily_study_time
          : undefined,
      progress: (progressRes.data as UserProgress[]) ?? [],
      snippets: (snippetsRes.data as UserSnippet[]) ?? [],
      planner: (plannerRes.data as UserPlannerItem[]) ?? [],
    };
  } catch {
    return null;
  }
}

export async function upsertTrackProgress(
  userId: string,
  trackId: CodeNapkinTrackId,
  payload: {
    completed_chapters: string[];
    watched_videos: string[];
    solved_drills: string[];
    solved_external: string[];
    struggled_topics: string[];
  }
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_progress').upsert(
      {
        user_id: userId,
        track_id: trackId,
        completed_chapters: payload.completed_chapters,
        watched_videos: payload.watched_videos,
        solved_drills: payload.solved_drills,
        solved_external: payload.solved_external,
        struggled_topics: payload.struggled_topics,
      },
      { onConflict: 'user_id,track_id' }
    );
  } catch {
    // Non-fatal
  }
}

export async function upsertCloudSnippet(
  userId: string,
  snippet: {
    track_id: CodeNapkinTrackId;
    filename: string;
    topic_id?: string | null;
    code: string;
  }
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_snippets').upsert(
      {
        user_id: userId,
        track_id: snippet.track_id,
        filename: snippet.filename,
        topic_id: snippet.topic_id ?? null,
        code: snippet.code,
      },
      { onConflict: 'user_id,track_id,filename' }
    );
  } catch {
    // Non-fatal
  }
}

export async function deleteCloudSnippet(
  userId: string,
  trackId: CodeNapkinTrackId,
  filename: string
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase
      .from('user_snippets')
      .delete()
      .eq('user_id', userId)
      .eq('track_id', trackId)
      .eq('filename', filename);
  } catch {
    // Non-fatal
  }
}

export async function replaceCloudPlanner(
  userId: string,
  items: Array<{
    track_id: CodeNapkinTrackId;
    day_of_week: UserPlannerItem['day_of_week'];
    scheduled_time: string;
    title: string;
    duration_min: number;
    is_recall: boolean;
    completed: boolean;
    topic_id?: string | null;
  }>
): Promise<void> {
  try {
    const supabase = createClient();
    await supabase.from('user_planner').delete().eq('user_id', userId);
    if (items.length === 0) return;
    await supabase.from('user_planner').insert(
      items.map((item) => ({
        user_id: userId,
        track_id: item.track_id,
        day_of_week: item.day_of_week,
        scheduled_time: item.scheduled_time,
        title: item.title,
        duration_min: item.duration_min,
        is_recall: item.is_recall,
        completed: item.completed,
        topic_id: item.topic_id ?? null,
      }))
    );
  } catch {
    // Non-fatal
  }
}
