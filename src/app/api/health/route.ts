import { NextResponse } from 'next/server';
import { getDb } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = getDb();
    db.prepare('SELECT 1').get();
    return NextResponse.json({ ok: true, service: 'codenapkin', db: 'sqlite' });
  } catch {
    return NextResponse.json({ ok: false, service: 'codenapkin', db: 'error' }, { status: 500 });
  }
}
