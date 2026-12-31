import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser, isGoogleOAuthConfigured } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const user = getSessionUser(req);
  return NextResponse.json({
    user: user
      ? {
          id: user.id,
          email: user.email,
          display_name: user.display_name,
          avatar_url: user.avatar_url,
          provider: user.provider,
        }
      : null,
    providers: {
      google: isGoogleOAuthConfigured(),
    },
  });
}
