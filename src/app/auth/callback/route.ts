import { NextRequest, NextResponse } from 'next/server';
import { getPublicOrigin, sanitizeNextPath } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

/**
 * Legacy `/auth/callback` route preserved for compatibility:
 * forwards OAuth callbacks to `/api/auth/google/callback` or redirects cleanly.
 */
export async function GET(req: NextRequest) {
  const origin = getPublicOrigin(req);
  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  if (code && state) {
    return NextResponse.redirect(
      `${origin}/api/auth/google/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`
    );
  }
  const safeNext = sanitizeNextPath(req.nextUrl.searchParams.get('next'));
  return NextResponse.redirect(`${origin}${safeNext}`);
}
