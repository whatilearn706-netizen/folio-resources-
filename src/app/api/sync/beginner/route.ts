import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/server/auth';
import { getDb, safeJsonArray, sanitizeDay, sanitizeTrack } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const user = getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const db = getDb();
  const profile = db
    .prepare('SELECT focus_mode, daily_study_time FROM profiles WHERE user_id = ?')
    .get(user.id) as { focus_mode?: number; daily_study_time?: string } | undefined;

  const progress = (
    db.prepare('SELECT * FROM user_progress WHERE user_id = ?').all(user.id) as Array<Record<string, unknown>>
  ).map((r) => ({
    ...r,
    completed_chapters: safeJsonArray(r.completed_chapters),
    watched_videos: safeJsonArray(r.watched_videos),
    solved_drills: safeJsonArray(r.solved_drills),
    solved_external: safeJsonArray(r.solved_external),
    struggled_topics: safeJsonArray(r.struggled_topics),
  }));

  const snippets = db
    .prepare('SELECT * FROM user_snippets WHERE user_id = ? ORDER BY updated_at DESC')
    .all(user.id);

  const planner = (
    db.prepare('SELECT * FROM user_planner WHERE user_id = ?').all(user.id) as Array<Record<string, unknown>>
  ).map((r) => ({
    ...r,
    is_recall: Boolean(r.is_recall),
    completed: Boolean(r.completed),
  }));

  return NextResponse.json({
    focusMode: typeof profile?.focus_mode === 'number' ? Boolean(profile.focus_mode) : undefined,
    dailyStudyTime: typeof profile?.daily_study_time === 'string' ? profile.daily_study_time : undefined,
    progress,
    snippets,
    planner,
  });
}

export async function POST(req: NextRequest) {
  const user = getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const action = String(body.action || '');
  const db = getDb();

  if (action === 'track_progress') {
    const trackId = sanitizeTrack(body.track_id);
    if (!trackId) return NextResponse.json({ error: 'Invalid track_id' }, { status: 400 });
    db.prepare(
      `INSERT INTO user_progress (id, user_id, track_id, completed_chapters, watched_videos, solved_drills, solved_external, struggled_topics, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, track_id) DO UPDATE SET
         completed_chapters = excluded.completed_chapters,
         watched_videos = excluded.watched_videos,
         solved_drills = excluded.solved_drills,
         solved_external = excluded.solved_external,
         struggled_topics = excluded.struggled_topics,
         updated_at = datetime('now')`
    ).run(
      crypto.randomUUID(),
      user.id,
      trackId,
      JSON.stringify(safeJsonArray(body.completed_chapters)),
      JSON.stringify(safeJsonArray(body.watched_videos)),
      JSON.stringify(safeJsonArray(body.solved_drills)),
      JSON.stringify(safeJsonArray(body.solved_external)),
      JSON.stringify(safeJsonArray(body.struggled_topics))
    );
    return NextResponse.json({ ok: true });
  }

  if (action === 'snippet_upsert') {
    const trackId = sanitizeTrack(body.track_id);
    const filename = typeof body.filename === 'string' ? body.filename.trim().slice(0, 120) : '';
    if (!trackId || !filename) {
      return NextResponse.json({ error: 'Invalid snippet payload' }, { status: 400 });
    }
    const topicId = typeof body.topic_id === 'string' ? body.topic_id.slice(0, 120) : null;
    const code = typeof body.code === 'string' ? body.code.slice(0, 100_000) : '';
    db.prepare(
      `INSERT INTO user_snippets (id, user_id, track_id, filename, topic_id, code, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, track_id, filename) DO UPDATE SET
         topic_id = excluded.topic_id,
         code = excluded.code,
         updated_at = datetime('now')`
    ).run(crypto.randomUUID(), user.id, trackId, filename, topicId, code);
    return NextResponse.json({ ok: true });
  }

  if (action === 'snippet_delete') {
    const trackId = sanitizeTrack(body.track_id);
    const filename = typeof body.filename === 'string' ? body.filename.trim().slice(0, 120) : '';
    if (!trackId || !filename) {
      return NextResponse.json({ error: 'Invalid snippet payload' }, { status: 400 });
    }
    db.prepare('DELETE FROM user_snippets WHERE user_id = ? AND track_id = ? AND filename = ?').run(
      user.id,
      trackId,
      filename
    );
    return NextResponse.json({ ok: true });
  }

  if (action === 'planner_replace') {
    const items = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
    const tx = db.transaction(() => {
      db.prepare('DELETE FROM user_planner WHERE user_id = ?').run(user.id);
      const ins = db.prepare(
        `INSERT INTO user_planner (id, user_id, track_id, day_of_week, scheduled_time, title, duration_min, is_recall, completed, topic_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );
      for (const raw of items) {
        const item = raw as Record<string, unknown>;
        const trackId = sanitizeTrack(item.track_id);
        const day = sanitizeDay(item.day_of_week);
        const title = typeof item.title === 'string' ? item.title.trim().slice(0, 160) : '';
        if (!trackId || !day || !title) continue;
        const time = typeof item.scheduled_time === 'string' ? item.scheduled_time.slice(0, 16) : '19:00';
        const dur = Math.min(480, Math.max(1, Math.floor(Number(item.duration_min) || 30)));
        const topicId = typeof item.topic_id === 'string' ? item.topic_id.slice(0, 120) : null;
        ins.run(
          crypto.randomUUID(),
          user.id,
          trackId,
          day,
          time,
          title,
          dur,
          item.is_recall ? 1 : 0,
          item.completed ? 1 : 0,
          topicId
        );
      }
    });
    tx();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}
