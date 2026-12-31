'use client';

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

async function postJson(url: string, body: Record<string, unknown>): Promise<void> {
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(body),
  });
}

export async function getSignedInUserId(): Promise<string | null> {
  try {
    const res = await fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as { user?: { id?: string } | null };
    return data.user?.id ?? null;
  } catch {
    return null;
  }
}

export async function loadRewardsSnapshot(
  _userId: string
): Promise<RewardsCloudSnapshot | null> {
  try {
    const weekAgo = localDateKey(-6);
    const res = await fetch(`/api/sync/rewards?since=${encodeURIComponent(weekAgo)}`, {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as RewardsCloudSnapshot;
  } catch {
    return null;
  }
}

export async function upsertDailyStudy(
  _userId: string,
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
    await postJson('/api/sync/rewards', {
      action: 'daily_study',
      study_date: studyDate,
      ...patch,
    });
  } catch {
    // Keep local timer resilient even while offline
  }
}

export async function updateProfileRewards(
  _userId: string,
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
    await postJson('/api/sync/rewards', {
      action: 'profile_patch',
      patch,
    });
  } catch {
    // Non-fatal background sync
  }
}

export async function appendRewardEvent(
  _userId: string,
  event: {
    event_type: RewardLedgerEventType;
    coin_delta: number;
    reference_date?: string | null;
    metadata?: Record<string, unknown>;
  }
): Promise<void> {
  try {
    await postJson('/api/sync/rewards', {
      action: 'reward_event',
      ...event,
    });
  } catch {
    // Non-fatal background sync
  }
}

export async function ensureThemeUnlocked(
  _userId: string,
  themeId: NapkinThemeId,
  surface: NapkinThemeSurface
): Promise<void> {
  try {
    await postJson('/api/sync/rewards', {
      action: 'theme_unlock',
      theme_id: themeId,
      surface,
    });
  } catch {
    // Non-fatal
  }
}

export async function loadBeginnerCloudState(
  _userId: string
): Promise<BeginnerCloudSnapshot | null> {
  try {
    const res = await fetch('/api/sync/beginner', {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as BeginnerCloudSnapshot;
  } catch {
    return null;
  }
}

export async function upsertTrackProgress(
  _userId: string,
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
    await postJson('/api/sync/beginner', {
      action: 'track_progress',
      track_id: trackId,
      ...payload,
    });
  } catch {
    // Non-fatal
  }
}

export async function upsertCloudSnippet(
  _userId: string,
  snippet: {
    track_id: CodeNapkinTrackId;
    filename: string;
    topic_id?: string | null;
    code: string;
  }
): Promise<void> {
  try {
    await postJson('/api/sync/beginner', {
      action: 'snippet_upsert',
      ...snippet,
    });
  } catch {
    // Non-fatal
  }
}

export async function deleteCloudSnippet(
  _userId: string,
  trackId: CodeNapkinTrackId,
  filename: string
): Promise<void> {
  try {
    await postJson('/api/sync/beginner', {
      action: 'snippet_delete',
      track_id: trackId,
      filename,
    });
  } catch {
    // Non-fatal
  }
}

export async function replaceCloudPlanner(
  _userId: string,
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
    await postJson('/api/sync/beginner', {
      action: 'planner_replace',
      items,
    });
  } catch {
    // Non-fatal
  }
}
