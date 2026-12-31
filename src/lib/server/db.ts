import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export interface DbUser {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  provider: string;
  session_version: number;
  created_at: string;
}

const DEFAULT_DB_PATH =
  process.env.NODE_ENV === 'production'
    ? '/var/lib/codenapkin-data/codenapkin.sqlite'
    : path.join(process.cwd(), 'data', 'codenapkin.sqlite');

const ALLOWED_THEMES = new Set([
  'cream-dot',
  'warm-graph',
  'midnight',
  'blueprint',
  'sage-linen',
]);
const ALLOWED_SURFACES = new Set(['compiler', 'practice']);
const ALLOWED_TRACKS = new Set([
  'java',
  'python',
  'html',
  'css',
  'javascript',
  'react',
  'sql',
  'mysql',
  'excel',
  'cpp',
  'c',
]);
const ALLOWED_DAYS = new Set(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
const ALLOWED_STATUSES = new Set([
  'studied_hour',
  'studied_partial',
  'coin_restored',
  'missed',
]);
const ALLOWED_LEDGER = new Set([
  'hour_coin',
  'streak_restore_coin',
  'like_bonus_coin',
  'extra_napkin_skip',
  'theme_unlock',
  'nappedowl_upgrade',
]);

let instance: Database.Database | null = null;

function initSchema(db: Database.Database) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      display_name TEXT NOT NULL DEFAULT 'Learner',
      avatar_url TEXT,
      provider TEXT NOT NULL DEFAULT 'google',
      session_version INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS kv_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      username TEXT UNIQUE,
      display_name TEXT NOT NULL DEFAULT 'Learner',
      avatar_url TEXT,
      bio TEXT,
      role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'deactivated')),
      is_portfolio_public INTEGER NOT NULL DEFAULT 0,
      current_streak INTEGER NOT NULL DEFAULT 0 CHECK (current_streak >= 0),
      longest_streak INTEGER NOT NULL DEFAULT 0 CHECK (longest_streak >= 0),
      last_check_in_date TEXT,
      total_check_ins INTEGER NOT NULL DEFAULT 0 CHECK (total_check_ins >= 0),
      napkin_coins INTEGER NOT NULL DEFAULT 0 CHECK (napkin_coins >= 0),
      extra_napkin_skips INTEGER NOT NULL DEFAULT 0 CHECK (extra_napkin_skips >= 0),
      nappedowl_level INTEGER NOT NULL DEFAULT 1 CHECK (nappedowl_level BETWEEN 1 AND 6),
      rank_score INTEGER NOT NULL DEFAULT 0 CHECK (rank_score >= 0),
      active_compiler_theme TEXT NOT NULL DEFAULT 'midnight',
      active_practice_theme TEXT NOT NULL DEFAULT 'midnight',
      focus_mode INTEGER NOT NULL DEFAULT 1,
      daily_study_time TEXT NOT NULL DEFAULT '19:00',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS user_daily_study (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      study_date TEXT NOT NULL,
      active_seconds INTEGER NOT NULL DEFAULT 0 CHECK (active_seconds >= 0),
      questions_solved INTEGER NOT NULL DEFAULT 0 CHECK (questions_solved >= 0),
      status TEXT NOT NULL DEFAULT 'studied_partial'
        CHECK (status IN ('studied_hour', 'studied_partial', 'coin_restored', 'missed')),
      coin_used INTEGER NOT NULL DEFAULT 0,
      coins_earned_today INTEGER NOT NULL DEFAULT 0 CHECK (coins_earned_today >= 0),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, study_date)
    );

    CREATE TABLE IF NOT EXISTS user_rewards_ledger (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      event_type TEXT NOT NULL,
      coin_delta INTEGER NOT NULL DEFAULT 0,
      reference_date TEXT,
      metadata TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_rewards_ledger_user_created
      ON user_rewards_ledger (user_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS user_theme_unlocks (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      theme_id TEXT NOT NULL,
      surface TEXT NOT NULL,
      unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, theme_id, surface)
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      completed_chapters TEXT NOT NULL DEFAULT '[]',
      watched_videos TEXT NOT NULL DEFAULT '[]',
      solved_drills TEXT NOT NULL DEFAULT '[]',
      solved_external TEXT NOT NULL DEFAULT '[]',
      struggled_topics TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE (user_id, track_id)
    );

    CREATE TABLE IF NOT EXISTS user_snippets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      filename TEXT NOT NULL,
      topic_id TEXT,
      code TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE (user_id, track_id, filename)
    );

    CREATE TABLE IF NOT EXISTS user_planner (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      day_of_week TEXT NOT NULL,
      scheduled_time TEXT NOT NULL,
      title TEXT NOT NULL,
      duration_min INTEGER NOT NULL DEFAULT 30 CHECK (duration_min > 0 AND duration_min <= 480),
      is_recall INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      topic_id TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_planner_user_day ON user_planner (user_id, day_of_week);

    CREATE TABLE IF NOT EXISTS video_recommendations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      track_id TEXT NOT NULL,
      title TEXT NOT NULL,
      video_url TEXT NOT NULL,
      notes TEXT,
      likes_count INTEGER NOT NULL DEFAULT 0 CHECK (likes_count >= 0),
      reach_score INTEGER NOT NULL DEFAULT 0 CHECK (reach_score >= 0),
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS video_likes (
      video_id TEXT NOT NULL REFERENCES video_recommendations(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (video_id, user_id)
    );
  `);
}

export function getDb(): Database.Database {
  if (instance) return instance;
  const dbPath = (process.env.CODENAPKIN_DB_PATH || DEFAULT_DB_PATH).trim();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new Database(dbPath);
  initSchema(db);
  instance = db;
  return db;
}

export function getOrCreateSessionSecret(): string {
  const envSecret = (process.env.CODENAPKIN_SESSION_SECRET || '').trim();
  if (envSecret.length >= 24) return envSecret;
  const db = getDb();
  const row = db.prepare('SELECT value FROM kv_meta WHERE key = ?').get('session_secret') as
    | { value: string }
    | undefined;
  if (row?.value) return row.value;
  const created = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO kv_meta (key, value) VALUES (?, ?)').run('session_secret', created);
  return created;
}

export function upsertOAuthUser(input: {
  email: string;
  displayName: string;
  avatarUrl?: string | null;
  provider: string;
}): DbUser {
  const db = getDb();
  const email = input.email.trim().toLowerCase();
  const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as DbUser | undefined;
  if (existing) {
    db.prepare(
      'UPDATE users SET display_name = ?, avatar_url = COALESCE(?, avatar_url) WHERE id = ?'
    ).run(input.displayName || existing.display_name, input.avatarUrl ?? null, existing.id);
    db.prepare(
      'UPDATE profiles SET display_name = ?, avatar_url = COALESCE(?, avatar_url), updated_at = datetime(\'now\') WHERE user_id = ?'
    ).run(input.displayName || existing.display_name, input.avatarUrl ?? null, existing.id);
    return db.prepare('SELECT * FROM users WHERE id = ?').get(existing.id) as DbUser;
  }

  const id = `cn_${crypto.randomUUID()}`;
  const baseHandle = email.split('@')[0].replace(/[^a-z0-9_]/g, '').slice(0, 18) || 'learner';
  const taken = db.prepare('SELECT 1 FROM profiles WHERE username = ?').get(baseHandle);
  const username = taken ? `${baseHandle}_${crypto.randomInt(10, 999)}` : baseHandle;

  const tx = db.transaction(() => {
    db.prepare(
      'INSERT INTO users (id, email, display_name, avatar_url, provider) VALUES (?, ?, ?, ?, ?)'
    ).run(id, email, input.displayName || 'Learner', input.avatarUrl ?? null, input.provider);
    db.prepare(
      'INSERT INTO profiles (user_id, username, display_name, avatar_url) VALUES (?, ?, ?, ?)'
    ).run(id, username, input.displayName || 'Learner', input.avatarUrl ?? null);
    db.prepare(
      'INSERT OR IGNORE INTO user_theme_unlocks (user_id, theme_id, surface) VALUES (?, ?, ?)'
    ).run(id, 'midnight', 'compiler');
    db.prepare(
      'INSERT OR IGNORE INTO user_theme_unlocks (user_id, theme_id, surface) VALUES (?, ?, ?)'
    ).run(id, 'midnight', 'practice');
  });
  tx();

  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as DbUser;
}

export function getUserById(userId: string): DbUser | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as DbUser | undefined;
  return row ?? null;
}

export function sanitizeTheme(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_THEMES.has(v) ? v : null;
}

export function sanitizeSurface(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_SURFACES.has(v) ? v : null;
}

export function sanitizeTrack(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_TRACKS.has(v) ? v : null;
}

export function sanitizeDay(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_DAYS.has(v) ? v : null;
}

export function sanitizeStatus(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_STATUSES.has(v) ? v : null;
}

export function sanitizeLedgerType(v: unknown): string | null {
  return typeof v === 'string' && ALLOWED_LEDGER.has(v) ? v : null;
}

export function safeJsonArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.filter((x): x is string => typeof x === 'string').slice(0, 500);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }
  return [];
}
