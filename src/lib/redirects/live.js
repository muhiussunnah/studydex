/**
 * What src/middleware.ts needs on every request: the redirect rules, the publish
 * time of each guide, the list of live URLs and the counters. Imports nothing
 * from Node, because the middleware runs in the Edge runtime.
 *
 * State lives on globalThis so the middleware, the admin API and the Cloudflare
 * worker (separate bundles in one process) share it.
 *
 * Never throws into a request: if a table cannot be read, the site simply runs
 * without redirects and without logging.
 */
import { cloud, liveRows, liveStamp } from '@/lib/db/live-tables';
import { compileRules } from '@/lib/redirects/rules';
import guideTimes from '@/generated/guide-times.json';

const SLUGS_TTL_MS = 60 * 1000;
export const OVERLAY_TABLE = 'blog_posts_overlay';

export function redirectState() {
  globalThis.__studydexRedirects ??= {
    rules: null,
    rulesStamp: null,
    slugs: null,
    slugsAt: 0,
    slugsStamp: null,
    hits: new Map(),
    notFound: new Map(),
  };
  return globalThis.__studydexRedirects;
}

/** Patterns from the 404 log's ignore list ("/x", "/folder/*", "/prefix*"). */
export async function getIgnorePatterns() {
  try {
    return liveRows('not_found_ignore').map((r) => r.pattern);
  } catch (err) {
    console.error('[redirects] could not load the 404 ignore list:', err.message);
    return [];
  }
}

/** Compiled active rules. */
export async function getRedirectRules() {
  const s = redirectState();
  try {
    const stamp = liveStamp('redirects');
    if (s.rules && s.rulesStamp === stamp) return s.rules;
    s.rules = compileRules(liveRows('redirects'));
    s.rulesStamp = stamp;
    return s.rules;
  } catch (err) {
    console.error('[redirects] could not load rules:', err.message);
    return s.rules || compileRules([]);
  }
}

const isLiveRow = (r, now) =>
  !r._deleted && (r.status === 'published' || (r.status === 'scheduled' && !!r.scheduled_at && Date.parse(r.scheduled_at) <= now));

/**
 * Lowercased paths of every article, or null if unknown. A guide still waiting
 * for its drip date counts too, which only means its URL is not logged as a 404
 * before it goes live.
 */
export async function getLiveSlugs() {
  const s = redirectState();
  try {
    const stamp = liveStamp(OVERLAY_TABLE);
    if (s.slugs && s.slugsStamp === stamp && Date.now() - s.slugsAt < SLUGS_TTL_MS) return s.slugs;
    const slugs = new Set();
    for (const ref of Object.keys(guideTimes)) {
      slugs.add(`/study-guides/${ref.split('/')[0]}`.toLowerCase());
      slugs.add(`/study-guides/${ref}`.toLowerCase());
    }
    const now = Date.now();
    for (const row of liveRows(OVERLAY_TABLE)) {
      const key = String(row.slug || '').toLowerCase();
      if (!key) continue;
      if (isLiveRow(row, now)) slugs.add(key);
      else slugs.delete(key);
    }
    s.slugs = slugs;
    s.slugsAt = Date.now();
    s.slugsStamp = stamp;
    return slugs;
  } catch (err) {
    console.error('[redirects] could not load slugs:', err.message);
    return s.slugs;
  }
}

const publishTimes = new Map(Object.entries(guideTimes).map(([ref, at]) => [`/study-guides/${ref}`.toLowerCase(), at]));

/**
 * True for a guide whose time has not come yet. The middleware answers those
 * itself: a 404 rendered by the page would be cached, and Next.js builds the
 * next version of a cached 404 with the not-found head, so the guide would open
 * with "noindex" on it. A row saved in the admin wins over the bundled file.
 */
export function isWaitingGuide(pathname, now = Date.now()) {
  const key = pathname.toLowerCase().replace(/\/+$/, '');
  if (!key.startsWith('/study-guides/')) return false;
  try {
    const row = liveRows(OVERLAY_TABLE).find((r) => !r._deleted && String(r.slug || '').toLowerCase() === key);
    if (row) return row.status === 'scheduled' && !!row.scheduled_at && Date.parse(row.scheduled_at) > now;
  } catch (err) {
    console.error('[redirects] could not read the edited guides:', err.message);
  }
  return (publishTimes.get(key) ?? 0) > now;
}

/**
 * Count one use of a rule / record one 404. Only on Cloudflare, where
 * cloudflare/worker.mjs saves the counts after the response has been sent.
 */
export function countRedirectHit(id) {
  if (!id || !cloud()) return;
  const { hits } = redirectState();
  hits.set(id, (hits.get(id) || 0) + 1);
}

export function countNotFound(path, referrer) {
  if (!cloud()) return;
  const { notFound } = redirectState();
  if (notFound.size > 500) return; // flood guard between saves
  const row = notFound.get(path) || { hits: 0, referrer: null };
  row.hits += 1;
  if (referrer) row.referrer = String(referrer).slice(0, 500);
  notFound.set(path, row);
}

/** Make the next request read the rules / the list of live URLs again. */
export function invalidateRedirectCache() {
  redirectState().rulesStamp = null;
}

export function invalidateSlugCache() {
  redirectState().slugs = null;
}
