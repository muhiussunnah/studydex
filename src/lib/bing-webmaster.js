/**
 * Bing Webmaster Tools reads for the admin Dashboard and Indexing Report ("Bing" tabs).
 *
 * Env vars:
 *   BING_WEBMASTER_API_KEY  Bing Webmaster Tools → Settings → API access → API key
 *   BING_SITE_URL           optional; the site exactly as verified in Bing.
 *                           Default: https://studydex.io/
 *   BING_API_BASE           optional; points the client at a mock server in local tests.
 *
 * Bing keeps about six months of data and updates it once a day, so the raw
 * answers are cached in memory for a while and filtered per period here.
 * Server-only.
 */
import { SITE_URL } from '@/lib/site';

const API = process.env.BING_API_BASE || 'https://ssl.bing.com/webmaster/api.svc/json';
const CACHE_MS = 15 * 60 * 1000;
const TOP_LIMIT = 50;
const cache = new Map();
let siteStatus = null;
let quotaCache = null;

export function missingBingEnv() {
  return (process.env.BING_WEBMASTER_API_KEY || '').trim() ? [] : ['BING_WEBMASTER_API_KEY'];
}

export function bingSiteUrl() {
  const raw = (process.env.BING_SITE_URL || '').trim() || `${SITE_URL}/`;
  return raw.endsWith('/') ? raw : `${raw}/`;
}

async function request(method, { query = {}, body } = {}) {
  const qs = new URLSearchParams({ ...query, apikey: process.env.BING_WEBMASTER_API_KEY.trim() });
  const res = await fetch(`${API}/${method}?${qs}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json; charset=utf-8' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    // Bing answers errors as JSON, but a proxy page is possible.
  }
  if (!res.ok) {
    const reason = json?.Message || json?.message || `HTTP ${res.status}`;
    const err = new Error(`Bing ${method}: ${reason}`);
    err.bingCode = json?.ErrorCode;
    err.httpStatus = res.status;
    throw err;
  }
  return json?.d;
}

/** GET a per-site list (traffic, queries, pages, sitemaps), cached for CACHE_MS. */
async function call(method, { fresh = false } = {}) {
  const siteUrl = bingSiteUrl();
  const cacheKey = `${method}|${siteUrl}`;
  const hit = cache.get(cacheKey);
  if (!fresh && hit && Date.now() - hit.at < CACHE_MS) return hit.data;

  try {
    const d = await request(method, { query: { siteUrl } });
    const data = Array.isArray(d) ? d : [];
    cache.set(cacheKey, { at: Date.now(), data });
    return data;
  } catch (err) {
    // A running scan uses most of Bing's allowance: older numbers beat an error page.
    if (hit && isBingThrottle(err)) return hit.data;
    throw err;
  }
}

const sameSite = (a, b) => String(a || '').replace(/\/+$/, '').toLowerCase() === String(b || '').replace(/\/+$/, '').toLowerCase();

/**
 * Setup check for the Bing tab: is the site in this Bing account and
 * verified, and which sitemaps does Bing know about?
 */
export async function getBingSiteStatus() {
  const siteUrl = bingSiteUrl();
  if (siteStatus && Date.now() - siteStatus.at < CACHE_MS) return siteStatus.data;
  let sites;
  try {
    sites = (await request('GetUserSites')) || [];
  } catch (err) {
    if (siteStatus && isBingThrottle(err)) return siteStatus.data;
    throw err;
  }
  const site = sites.find((s) => sameSite(s.Url, siteUrl));
  const sitemaps = site ? await call('GetFeeds') : [];
  const data = {
    siteUrl,
    inAccount: !!site,
    verified: !!site?.IsVerified,
    otherSites: sites.filter((s) => !sameSite(s.Url, siteUrl)).map((s) => s.Url).slice(0, 10),
    sitemaps: sitemaps.map((f) => ({
      url: f.Url,
      status: f.Status || '',
      urlCount: Number(f.UrlCount) || 0,
      submitted: bingDate(f.Submitted),
      lastCrawled: bingDate(f.LastCrawled),
    })),
  };
  siteStatus = { at: Date.now(), data };
  return data;
}

/** Add a sitemap to the site in Bing Webmaster Tools (SubmitFeed). */
export async function submitBingSitemap(feedUrl) {
  await request('SubmitFeed', { body: { siteUrl: bingSiteUrl(), feedUrl } });
  cache.delete(`GetFeeds|${bingSiteUrl()}`);
  siteStatus = null;
}

/** "/Date(1316156400000-0700)/" → "2011-09-16" (the epoch value is UTC). */
function bingDate(value) {
  const ms = Number(/\/Date\((-?\d+)/.exec(String(value || ''))?.[1]);
  return Number.isFinite(ms) ? new Date(ms).toISOString().slice(0, 10) : '';
}

const inRange = (date, start, end) => date && date >= start && date <= end;

/** Sum Bing's weekly query / page rows per key inside the range. */
function aggregate(rows, start, end) {
  const map = new Map();
  for (const row of rows) {
    if (!inRange(bingDate(row.Date), start, end)) continue;
    const key = row.Query || '';
    const g = map.get(key) || { key, clicks: 0, impressions: 0, posWeighted: 0 };
    const impressions = Number(row.Impressions) || 0;
    g.clicks += Number(row.Clicks) || 0;
    g.impressions += impressions;
    const pos = Number(row.AvgImpressionPosition);
    if (pos > 0) g.posWeighted += pos * impressions;
    map.set(key, g);
  }
  return [...map.values()]
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, TOP_LIMIT)
    .map((g) => ({
      key: g.key,
      clicks: g.clicks,
      impressions: g.impressions,
      ctr: g.impressions ? Number(((g.clicks / g.impressions) * 100).toFixed(1)) : 0,
      position: g.impressions && g.posWeighted ? Number((g.posWeighted / g.impressions).toFixed(1)) : 0,
    }));
}

/** Daily clicks, top keywords and top pages for "YYYY-MM-DD" start/end. Throws on API errors. */
export async function getBingData(start, end) {
  const [traffic, queries, pages] = await Promise.all([
    call('GetRankAndTrafficStats'),
    call('GetQueryStats'),
    call('GetPageStats'),
  ]);

  const daily = traffic
    .map((row) => ({
      date: bingDate(row.Date),
      clicks: Number(row.Clicks) || 0,
      impressions: Number(row.Impressions) || 0,
    }))
    .filter((d) => inRange(d.date, start, end))
    .sort((a, b) => a.date.localeCompare(b.date));

  const origin = new URL(SITE_URL).host.replace(/^www\./, '').replace(/\./g, '\\.');
  const originRe = new RegExp(`^https?://(www\\.)?${origin}`, 'i');

  return {
    siteUrl: bingSiteUrl(),
    daily,
    topKeywords: aggregate(queries, start, end).map(({ key, ...r }) => ({ keyword: key, ...r })),
    topPages: aggregate(pages, start, end).map(({ key, ...r }) => ({
      page: key.replace(originRe, '') || '/',
      url: key,
      ...r,
    })),
  };
}

/* ── Per-URL status (Indexing Report) ─────────────────────── */

// ApiFault codes that hit every URL: 3 InvalidApiKey, 6 UserBlocked, 14 NotAuthorized.
const FATAL_CODES = new Set([3, 6, 14]);
// 4 ThrottleUser, 5 ThrottleHost: Bing allows about 10 calls a minute.
const THROTTLE_CODES = new Set([4, 5]);
// 7 InvalidUrl, 11 NotFound: Bing simply has nothing on this URL.
const UNKNOWN_CODES = new Set([7, 11]);

export function isBingThrottle(err) {
  return THROTTLE_CODES.has(err?.bingCode) || err?.httpStatus === 429;
}

export function isFatalBingError(err) {
  return FATAL_CODES.has(err?.bingCode) || err?.httpStatus === 401 || err?.httpStatus === 403;
}

/** "/Date(1316156400000-0700)/" -> ISO timestamp, or null for Bing's empty 0001-01-01 date. */
function bingTimestamp(value) {
  const ms = Number(/\/Date\((-?\d+)/.exec(String(value || ''))?.[1]);
  return Number.isFinite(ms) && ms > Date.UTC(2000, 0, 1) ? new Date(ms).toISOString() : null;
}

/** Bing reports traffic for both hosts, e.g. https://www.studydex.io/ for the homepage. */
export const pageKey = (url) =>
  String(url || '')
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/+$/, '');

let trafficMemo = { rows: null, totals: new Map() };

/** Clicks and impressions per page, summed over everything Bing reports (about six months). */
export async function bingPageTraffic() {
  const rows = await call('GetPageStats');
  if (trafficMemo.rows === rows) return trafficMemo.totals;
  const totals = new Map();
  for (const row of rows) {
    const key = pageKey(row.Query);
    const t = totals.get(key) || { impressions: 0, clicks: 0 };
    t.impressions += Number(row.Impressions) || 0;
    t.clicks += Number(row.Clicks) || 0;
    totals.set(key, t);
  }
  trafficMemo = { rows, totals };
  return totals;
}

/**
 * Bing's public API has no "indexed" field. Its URL Inspection page does, but
 * that page only works with a signed-in browser. A crawl date is the closest
 * signal the API gives: checked against URL Inspection on 2026-11-02, all 26
 * sampled pages were indexed, whether they had impressions or not.
 */
export function classifyBingUrl({ httpStatus, crawledAt, discoveredAt, impressions }) {
  if (impressions > 0) return { status: 'indexed', coverage_state: 'Indexed - shown in Bing search' };
  if (httpStatus >= 400) return { status: 'not_indexed', coverage_state: `Bing got HTTP ${httpStatus}` };
  if (httpStatus >= 300) return { status: 'not_indexed', coverage_state: `Redirected (HTTP ${httpStatus})` };
  if (crawledAt) return { status: 'indexed', coverage_state: 'Indexed - crawled by Bing' };
  if (discoveredAt) return { status: 'not_indexed', coverage_state: 'Discovered - not crawled yet' };
  return { status: 'not_indexed', coverage_state: 'URL is unknown to Bing' };
}

/** What Bing knows about one URL, as a row for the indexing_cache_bing table. One API call. */
export async function inspectBingUrl(url) {
  const siteUrl = bingSiteUrl();
  const [info, totals] = await Promise.all([
    request('GetUrlInfo', { query: { siteUrl, url } }).catch((err) => {
      if (UNKNOWN_CODES.has(err?.bingCode)) return null;
      throw err;
    }),
    bingPageTraffic(),
  ]);
  const httpStatus = Number(info?.HttpStatus) || 0;
  const crawledAt = bingTimestamp(info?.LastCrawledDate);
  const discoveredAt = bingTimestamp(info?.DiscoveryDate);
  const listed = totals.get(pageKey(url));
  const impressions = listed?.impressions || 0;
  return {
    url,
    ...classifyBingUrl({ httpStatus, crawledAt, discoveredAt, impressions }),
    last_crawl_time: crawledAt,
    discovery_date: discoveredAt,
    http_status: httpStatus || null,
    impressions,
    clicks: listed?.clicks || 0,
  };
}

/** How many URLs Bing accepts through SubmitUrl today and this month. Cached: every call counts. */
export async function getBingSubmissionQuota() {
  if (quotaCache && Date.now() - quotaCache.at < CACHE_MS) return quotaCache.data;
  const d = await request('GetUrlSubmissionQuota', { query: { siteUrl: bingSiteUrl() } });
  const data = { daily: Number(d?.DailyQuota) || 0, monthly: Number(d?.MonthlyQuota) || 0 };
  quotaCache = { at: Date.now(), data };
  return data;
}

/** Ask Bing to crawl URLs (500 at most in one batch). */
export async function submitBingUrls(urls) {
  const siteUrl = bingSiteUrl();
  if (urls.length === 1) await request('SubmitUrl', { body: { siteUrl, url: urls[0] } });
  else await request('SubmitUrlBatch', { body: { siteUrl, urlList: urls } });
  quotaCache = null;
}
