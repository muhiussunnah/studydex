import { NextResponse } from 'next/server';
import { isAdminEmail } from '@/lib/admin';
import {
  checkCredentials, createSessionToken, isAuthConfigured, rateLimit, clientIp,
  SESSION_COOKIE, sessionCookieOptions,
} from '@/lib/auth';
import { ADMIN_UI_COOKIE } from '@/lib/tracking';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** POST { email, password } → sets the admin session cookie. */
export async function POST(req) {
  if (!isAuthConfigured()) {
    return NextResponse.json({ error: 'Admin login is not set up yet: add ADMIN_PASSWORD in Cloudflare → Workers → studydex → Settings → Variables and Secrets.' }, { status: 503 });
  }

  // 10 attempts per 15 minutes per IP.
  if (!rateLimit(`login:${clientIp(req)}`, 10, 15 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many attempts. Wait a while and try again.' }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  // Trim: a copied password often carries a stray space/newline.
  const password = typeof body.password === 'string' ? body.password.trim() : '';

  if (!checkCredentials(email, password, isAdminEmail)) {
    // Slow down guessing a little.
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: 'Wrong email or password.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSessionToken(email), sessionCookieOptions(req));
  // Readable "don't track" marker: no analytics for this admin on any page.
  res.cookies.set(ADMIN_UI_COOKIE, '1', { ...sessionCookieOptions(req), httpOnly: false });
  return res;
}
