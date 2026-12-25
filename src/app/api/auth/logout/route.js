import { NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionCookieOptions } from '@/lib/auth';
import { ADMIN_UI_COOKIE } from '@/lib/tracking';

export const runtime = 'nodejs';

/** POST → clears the admin session cookie (and its "don't track" marker). */
export async function POST(req) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, '', { ...sessionCookieOptions(req), maxAge: 0 });
  res.cookies.set(ADMIN_UI_COOKIE, '', { ...sessionCookieOptions(req), httpOnly: false, maxAge: 0 });
  return res;
}
