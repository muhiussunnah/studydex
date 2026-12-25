import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { revalidateSite } from '@/lib/cache';
import { adsEnabled } from '@/lib/ads';
import { AD_DEVICES, AD_PAGES, AD_PLACEMENTS } from '@/lib/ad-placements';

/**
 * Adify ad units (table ad_units).
 *
 * GET                     -> { units, enabled }
 * POST  { ...unit }       -> { unit }
 * PATCH { id, ...fields } -> { unit }
 * DELETE { id }           -> { ok: true }
 * PUT   { enabled }       -> master switch for every unit
 *
 * Popunder and redirect codes are refused: the site must never send a visitor
 * elsewhere when they click an article title.
 */
export const dynamic = 'force-dynamic';

const json = (body, status = 200) => NextResponse.json(body, { status });

const POPUNDER = /abscloud\.org\/1\/|\/pop(under)?[./]|popunder/i;

const isOneOf = (list, v) => list.some((x) => x.id === v);
const num = (v, fallback, max) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : fallback;
};

function clean(input, existing = {}) {
  const has = (k) => Object.prototype.hasOwnProperty.call(input, k);
  const pick = (k, fallback) => (has(k) ? input[k] : (existing[k] ?? fallback));

  const code = String(pick('code', '')).trim();
  if (POPUNDER.test(code)) return { error: 'This looks like a Popunder code. Popunder is not allowed on StudyDex.' };

  const placement = pick('placement', 'after_title');
  if (!isOneOf(AD_PLACEMENTS, placement)) return { error: 'Choose a placement.' };
  const device = pick('device', 'all');
  if (!isOneOf(AD_DEVICES, device)) return { error: 'Choose a device.' };
  const pages = pick('pages', 'all');
  if (!isOneOf(AD_PAGES, pages)) return { error: 'Choose which pages show this unit.' };

  const name = String(pick('name', '')).trim();
  if (!name) return { error: 'Give the unit a name.' };

  return {
    value: {
      name: name.slice(0, 120),
      code,
      placement,
      device,
      pages,
      page_filter: String(pick('page_filter', '') || '').trim().slice(0, 2000) || null,
      width: num(pick('width', 300), 300, 2000),
      height: num(pick('height', 250), 250, 2000),
      paragraph: Math.max(1, num(pick('paragraph', 2), 2, 200)),
      repeat_every: num(pick('repeat_every', 0), 0, 200),
      max_per_page: Math.max(1, num(pick('max_per_page', 1), 1, 20)),
      sticky: pick('sticky', false) === true,
      loading: pick('loading', 'lazy') === 'eager' ? 'eager' : 'lazy',
      active: pick('active', true) !== false,
      sort_order: num(pick('sort_order', 0), 0, 100000),
    },
  };
}

export async function GET() {
  const { db, error } = await requireAdmin();
  if (error) return error;
  const { data, error: e } = await db.from('ad_units').select('*').order('sort_order').order('created_at');
  if (e) return json({ error: e.message }, 500);
  return json({ units: data ?? [], enabled: adsEnabled() });
}

export async function POST(req) {
  const { db, error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ error: 'Invalid JSON body' }, 400);

  const { value, error: invalid } = clean(body);
  if (invalid) return json({ error: invalid }, 400);
  if (!value.code) return json({ error: 'Paste the ad code.' }, 400);

  const { data: rows } = await db.from('ad_units').select('sort_order');
  value.sort_order = (rows ?? []).reduce((max, r) => Math.max(max, Number(r.sort_order) || 0), 0) + 1;

  const { data, error: e } = await db.from('ad_units').insert(value).select().single();
  if (e) return json({ error: e.message }, 500);
  revalidateSite();
  return json({ unit: data });
}

export async function PATCH(req) {
  const { db, error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  if (!body?.id) return json({ error: 'Unit ID required' }, 400);

  const { data: existing } = await db.from('ad_units').select('*').eq('id', body.id).maybeSingle();
  if (!existing) return json({ error: 'Unit not found' }, 404);

  const { value, error: invalid } = clean(body, existing);
  if (invalid) return json({ error: invalid }, 400);
  if (!value.code) return json({ error: 'Paste the ad code.' }, 400);

  const { data, error: e } = await db.from('ad_units').update(value).eq('id', body.id).select().single();
  if (e) return json({ error: e.message }, 500);
  revalidateSite();
  return json({ unit: data });
}

export async function DELETE(req) {
  const { db, error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  if (!body?.id) return json({ error: 'Unit ID required' }, 400);
  const { error: e } = await db.from('ad_units').delete().eq('id', body.id);
  if (e) return json({ error: e.message }, 500);
  revalidateSite();
  return json({ ok: true });
}

export async function PUT(req) {
  const { db, error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  const value = body?.enabled === false ? 'false' : 'true';
  const { error: e } = await db.from('site_settings').upsert({ key: 'ads_enabled', value }, { onConflict: 'key' });
  if (e) return json({ error: e.message }, 500);
  revalidateSite();
  return json({ ok: true, enabled: value === 'true' });
}
