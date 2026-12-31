import { NextRequest, NextResponse } from 'next/server';
import {
  buildCookieOptions,
  getPublicOrigin,
  isGoogleOAuthConfigured,
  isHttpsRequest,
  OAUTH_NEXT_COOKIE,
  OAUTH_STATE_COOKIE,
  sanitizeNextPath,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/server/auth';
import { upsertOAuthUser } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const origin = getPublicOrigin(req);
  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const storedState = req.cookies.get(OAUTH_STATE_COOKIE)?.value;
  const nextPath = sanitizeNextPath(req.cookies.get(OAUTH_NEXT_COOKIE)?.value);

  const fail = (reason: string) => {
    const sep = nextPath.includes('?') ? '&' : '?';
    const res = NextResponse.redirect(`${origin}${nextPath}${sep}authError=${encodeURIComponent(reason)}`);
    res.cookies.delete(OAUTH_STATE_COOKIE);
    res.cookies.delete(OAUTH_NEXT_COOKIE);
    return res;
  };

  if (!code || !state || !storedState || state !== storedState) {
    return fail('invalid_oauth_state');
  }
  if (!isGoogleOAuthConfigured()) {
    return fail('google_not_configured');
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: (process.env.GOOGLE_CLIENT_ID || '').trim(),
        client_secret: (process.env.GOOGLE_CLIENT_SECRET || '').trim(),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenRes.ok || !tokenJson.access_token) {
      return fail('token_exchange_failed');
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });
    const googleUser = (await userRes.json()) as {
      email?: string;
      verified_email?: boolean;
      name?: string;
      picture?: string;
    };

    if (!googleUser.email || !googleUser.verified_email) {
      return fail('email_not_verified');
    }

    const user = upsertOAuthUser({
      email: googleUser.email,
      displayName: googleUser.name || googleUser.email.split('@')[0] || 'Learner',
      avatarUrl: googleUser.picture || null,
      provider: 'google',
    });

    const secure = origin.startsWith('https://') || isHttpsRequest(req);
    const token = signSessionToken(user.id, user.session_version || 0);
    const res = NextResponse.redirect(`${origin}${nextPath}`);
    res.cookies.delete(OAUTH_STATE_COOKIE);
    res.cookies.delete(OAUTH_NEXT_COOKIE);
    res.cookies.set(SESSION_COOKIE_NAME, token, buildCookieOptions(secure));
    return res;
  } catch {
    return fail('google_signin_failed');
  }
}
