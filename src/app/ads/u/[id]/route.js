import { loadRows } from '@/lib/db/tables';
import { adsEnabled } from '@/lib/ads';

/**
 * One ad unit as its own document, loaded in an <iframe> by the site. This path
 * is excluded from the middleware, so the frame has no CSP or X-Frame-Options
 * and the ad network's script runs exactly as pasted.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'public, max-age=60',
  'X-Robots-Tag': 'noindex',
};

const page = (code) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Advertisement</title>` +
  `<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>${code}</body></html>`;

export async function GET(_req, { params }) {
  const { id } = await params;
  const unit = loadRows('ad_units').find((u) => String(u.id) === String(id));
  const live = unit && unit.active !== false && adsEnabled();
  return new Response(page(live ? unit.code : ''), { status: unit ? 200 : 404, headers: HEADERS });
}
