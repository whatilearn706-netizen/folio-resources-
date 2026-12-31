import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/server/auth';
import {
  getDb,
  sanitizeLedgerType,
  sanitizeStatus,
  sanitizeSurface,
  sanitizeTheme,
} from '@/lib/server/db';

export const dynamic = 'force-dynamic';

function dateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export async function GET(req: NextRequest) {
  const user = getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const db = getDb();
  const weekAgo = req.nextUrl.searchParams.get('since') || dateKey(-6);
  const profile = db
    .prepare(
      `SELECT user_id, current_streak, longest_streak, last_check_in_date, total_check_ins,
              napkin_coins, extra_napkin_skips, nappedowl_level, rank_score,
              active_compiler_theme, active_practice_theme
       FROM profiles WHERE user_id = ?`
    )
    .get(user.id) ?? null;

  const recentDays = db
    .prepare(
      `SELECT user_id, study_date, active_seconds, questions_solved, status, coin_used,
              coins_earned_today, created_at, updated_at
       FROM user_daily_study
       WHERE user_id = ? AND study_date >= ?
       ORDER BY study_date ASC`
    )
    .all(user.id, weekAgo)
    .map((r: unknown) => {
      const row = r as Record<string, unknown>;
      return { ...row, coin_used: Boolean(row.coin_used) };
    });

  const unlockedThemes = db
    .prepare(
      `SELECT user_id, theme_id, surface, unlocked_at
       FROM user_theme_unlocks WHERE user_id = ?`
    )
    .all(user.id);

  return NextResponse.json({ profile, recentDays, unlockedThemes });
}

export async function POST(req: NextRequest) {
  const user = getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const action = String(body.action || '');
  const db = getDb();

  if (action === 'daily_study') {
    const studyDate = typeof body.study_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.study_date)
      ? body.study_date
      : dateKey(0);
    const status = sanitizeStatus(body.status) || 'studied_partial';
    const activeSeconds = Math.max(0, Math.floor(Number(body.active_seconds) || 0));
    const questionsSolved = Math.max(0, Math.floor(Number(body.questions_solved) || 0));
    const coinUsed = body.coin_used ? 1 : 0;
    const coinsEarned = Math.max(0, Math.floor(Number(body.coins_earned_today) || 0));
    db.prepare(
      `INSERT INTO user_daily_study (user_id, study_date, active_seconds, status, coin_used, coins_earned_today, questions_solved, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, study_date) DO UPDATE SET
         active_seconds = excluded.active_seconds,
         status = excluded.status,
         coin_used = excluded.coin_used,
         coins_earned_today = excluded.coins_earned_today,
         questions_solved = excluded.questions_solved,
         updated_at = datetime('now')`
    ).run(user.id, studyDate, activeSeconds, status, coinUsed, coinsEarned, questionsSolved);
    return NextResponse.json({ ok: true });
  }

  if (action === 'profile_patch') {
    const patch = (body.patch || {}) as Record<string, unknown>;
    const sets: string[] = [];
    const vals: unknown[] = [];
    const numFields: Array<[string, number, number]> = [
      ['current_streak', 0, 100000],
      ['longest_streak', 0, 100000],
      ['total_check_ins', 0, 100000],
      ['napkin_coins', 0, 1000000],
      ['extra_napkin_skips', 0, 1000],
      ['nappedowl_level', 1, 6],
      ['rank_score', 0, 10000000],
    ];
    for (const [k, min, max] of numFields) {
      if (k in patch && patch[k] !== undefined && Number.isFinite(Number(patch[k]))) {
        sets.push(`${k} = ?`);
        vals.push(Math.min(max, Math.max(min, Math.floor(Number(patch[k])))));
      }
    }
    if (typeof patch.last_check_in_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(patch.last_check_in_date)) {
      sets.push('last_check_in_date = ?');
      vals.push(patch.last_check_in_date);
    }
    const ct = sanitizeTheme(patch.active_compiler_theme);
    if (ct) {
      sets.push('active_compiler_theme = ?');
      vals.push(ct);
    }
    const pt = sanitizeTheme(patch.active_practice_theme);
    if (pt) {
      sets.push('active_practice_theme = ?');
      vals.push(pt);
    }
    if (typeof patch.focus_mode === 'boolean') {
      sets.push('focus_mode = ?');
      vals.push(patch.focus_mode ? 1 : 0);
    }
    if (typeof patch.daily_study_time === 'string' && /^\d{2}:\d{2}$/.test(patch.daily_study_time)) {
      sets.push('daily_study_time = ?');
      vals.push(patch.daily_study_time);
    }
    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      vals.push(user.id);
      db.prepare(`UPDATE profiles SET ${sets.join(', ')} WHERE user_id = ?`).run(...vals);
    }
    return NextResponse.json({ ok: true });
  }

  if (action === 'reward_event') {
    const eventType = sanitizeLedgerType(body.event_type);
    if (!eventType) return NextResponse.json({ error: 'Invalid event_type' }, { status: 400 });
    const coinDelta = Math.trunc(Number(body.coin_delta) || 0);
    const refDate = typeof body.reference_date === 'string' ? body.reference_date.slice(0, 32) : null;
    const meta = JSON.stringify(body.metadata && typeof body.metadata === 'object' ? body.metadata : {});
    db.prepare(
      `INSERT INTO user_rewards_ledger (id, user_id, event_type, coin_delta, reference_date, metadata)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(crypto.randomUUID(), user.id, eventType, coinDelta, refDate, meta);
    return NextResponse.json({ ok: true });
  }

  if (action === 'theme_unlock') {
    const themeId = sanitizeTheme(body.theme_id);
    const surface = sanitizeSurface(body.surface);
    if (!themeId || !surface) {
      return NextResponse.json({ error: 'Invalid theme or surface' }, { status: 400 });
    }
    db.prepare(
      `INSERT OR IGNORE INTO user_theme_unlocks (user_id, theme_id, surface) VALUES (?, ?, ?)`
    ).run(user.id, themeId, surface);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}
