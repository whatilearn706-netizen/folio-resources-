import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';
import { getOrCreateSessionSecret, getUserById, type DbUser } from '@/lib/server/db';

export const SESSION_COOKIE_NAME = 'codenapkin_session';
export const OAUTH_STATE_COOKIE = 'codenapkin_oauth_state';
export const OAUTH_NEXT_COOKIE = 'codenapkin_oauth_next';

const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days

export function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get('x-forwarded-proto') || '';
  if (proto.toLowerCase().startsWith('https')) return true;
  return req.nextUrl.protocol === 'https:';
}

export function getPublicOrigin(req: NextRequest): string {
  const envOrigin = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  if (envOrigin && /^https?:\/\//i.test(envOrigin)) return envOrigin;
  const fwdHost = req.headers.get('x-forwarded-host');
  const fwdProto = req.headers.get('x-forwarded-proto') || 'https';
  if (fwdHost) return `${fwdProto}://${fwdHost}`;
  return req.nextUrl.origin;
}

export function sanitizeNextPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== 'string') return '/';
  return raw.startsWith('/') && !raw.startsWith('//') ? raw : '/';
}

export function signSessionToken(userId: string, sessionVersion = 0): string {
  const payload = Buffer.from(
    JSON.stringify({
      uid: userId,
      sv: sessionVersion,
      exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SEC,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getOrCreateSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): { uid: string; sv: number } | null {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac('sha256', getOrCreateSessionSecret())
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      uid?: string;
      sv?: number;
      exp?: number;
    };
    if (!data.uid || typeof data.exp !== 'number' || data.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return { uid: data.uid, sv: typeof data.sv === 'number' ? data.sv : 0 };
  } catch {
    return null;
  }
}

export function getSessionUser(req: NextRequest): DbUser | null {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const verified = verifySessionToken(token);
  if (!verified) return null;
  const user = getUserById(verified.uid);
  if (!user) return null;
  if ((user.session_version || 0) !== verified.sv) return null;
  return user;
}

export function buildCookieOptions(secure: boolean, maxAge = SESSION_MAX_AGE_SEC) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
    maxAge,
  };
}

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    (process.env.GOOGLE_CLIENT_ID || '').trim() &&
      (process.env.GOOGLE_CLIENT_SECRET || '').trim()
  );
}
