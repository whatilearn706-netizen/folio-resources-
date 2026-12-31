import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  buildCookieOptions,
  getPublicOrigin,
  isGoogleOAuthConfigured,
  isHttpsRequest,
  OAUTH_NEXT_COOKIE,
  OAUTH_STATE_COOKIE,
  sanitizeNextPath,
} from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const origin = getPublicOrigin(req);
  const nextPath = sanitizeNextPath(req.nextUrl.searchParams.get('next'));

  if (!isGoogleOAuthConfigured()) {
    const sep = nextPath.includes('?') ? '&' : '?';
    return NextResponse.redirect(`${origin}${nextPath}${sep}authError=google_not_configured`);
  }

  const state = crypto.randomBytes(16).toString('hex');
  const redirectUri = `${origin}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: (process.env.GOOGLE_CLIENT_ID || '').trim(),
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });

  const secure = origin.startsWith('https://') || isHttpsRequest(req);
  const res = NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
  res.cookies.set(OAUTH_STATE_COOKIE, state, buildCookieOptions(secure, 600));
  res.cookies.set(OAUTH_NEXT_COOKIE, nextPath, buildCookieOptions(secure, 600));
  return res;
}
