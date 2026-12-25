import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import {
  getGA4Report,
  getGA4ActiveUsers,
  getSearchConsoleData,
  missingGA4Env,
  missingGoogleCredentials,
  searchConsoleSiteUrl,
  googleErrorMessage,
} from '@/lib/google-analytics';
import { getBingData, getBingSiteStatus, missingBingEnv, bingSiteUrl } from '@/lib/bing-webmaster';

export const dynamic = 'force-dynamic';

/**
 * Traffic numbers for the admin Dashboard, one source per request (one
 * per dashboard tab).
 *
 * GET ?source=ga|gsc|bing&period=7d|30d|this_month|last_month|this_year|last_year|365d|lifetime
 *
 * Never fails because a source is missing or broken: the answer carries
 * status { configured, connected, missing, error } and the page renders a
 * "not configured" / error card for it.
 */
const SOURCES = ['ga', 'gsc', 'bing'];
const PERIODS = ['7d', '30d', 'this_month', 'last_month', 'this_year', 'last_year', '365d', 'lifetime'];
const LIFETIME_START = '2020-01-01';
// Search Console keeps ~16 months of data.
const GSC_MAX_DAYS = 485;

const ymd = (d) => d.toISOString().slice(0, 10);

function utcToday() {
  const n = new Date();
  return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
}

function addDays(d, days) {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() + days);
  return x;
}

function resolvePeriod(period) {
  const today = utcToday();
  const y = today.getUTCFullYear();
  const m = today.getUTCMonth();
  switch (period) {
    case '7d':
      return { start: addDays(today, -6), end: today };
    case 'this_month':
      return { start: new Date(Date.UTC(y, m, 1)), end: today };
    case 'last_month':
      return { start: new Date(Date.UTC(y, m - 1, 1)), end: new Date(Date.UTC(y, m, 0)) };
    case 'this_year':
      return { start: new Date(Date.UTC(y, 0, 1)), end: today };
    case 'last_year':
      return { start: new Date(Date.UTC(y - 1, 0, 1)), end: new Date(Date.UTC(y - 1, 11, 31)) };
    case '365d':
      return { start: addDays(today, -364), end: today };
    case 'lifetime':
      return { start: new Date(`${LIFETIME_START}T00:00:00Z`), end: today, lifetime: true };
    case '30d':
    default:
      return { start: addDays(today, -29), end: today };
  }
}

/** One row per day from start to end, filling days without data with zeros. */
function fillDays(range, rows, empty) {
  const map = new Map(rows.map((r) => [r.date, r]));
  if (map.size === 0) return [];
  // "Lifetime" starts at the first day that has data, not in 2020.
  const start = range.lifetime ? new Date(`${[...map.keys()].sort()[0]}T00:00:00Z`) : range.start;
  const out = [];
  for (let d = new Date(start); d <= range.end; d = addDays(d, 1)) {
    const key = ymd(d);
    out.push(map.get(key) || { date: key, ...empty });
  }
  return out;
}

function totalsOf(daily) {
  const clicks = daily.reduce((s, d) => s + d.clicks, 0);
  const impressions = daily.reduce((s, d) => s + d.impressions, 0);
  return { clicks, impressions, ctr: impressions ? Number(((clicks / impressions) * 100).toFixed(1)) : 0 };
}

const status = (missing, connected, error, extra = {}) => ({
  configured: missing.length === 0,
  connected,
  missing,
  error,
  ...extra,
});

async function gaReport(range, startDate, endDate) {
  const missing = missingGA4Env();
  if (missing.length) return { status: status(missing, false, null) };

  const [reportRes, users7dRes, todayRes] = await Promise.allSettled([
    getGA4Report(startDate, endDate),
    getGA4ActiveUsers('6daysAgo', 'today'),
    getGA4ActiveUsers('today', 'today'),
  ]);
  if (reportRes.status === 'rejected') {
    const error = googleErrorMessage(reportRes.reason);
    console.error('[admin/analytics] GA4 error:', error);
    return { status: status(missing, false, error) };
  }
  const ga = reportRes.value;
  return {
    status: status(missing, true, null),
    overview: {
      users: ga.overview.activeUsers,
      newUsers: ga.overview.newUsers,
      sessions: ga.overview.sessions,
      pageViews: ga.overview.pageViews,
      users7d: users7dRes.status === 'fulfilled' ? users7dRes.value : 0,
      usersToday: todayRes.status === 'fulfilled' ? todayRes.value : 0,
    },
    daily: fillDays(range, ga.daily, { users: 0, pageViews: 0 }),
    topPages: ga.topPages,
    topCountries: ga.topCountries,
    searchEngines: ga.searchEngines,
    topSources: ga.topSources,
  };
}

async function gscReport(range, endDate) {
  const missing = missingGoogleCredentials();
  const siteUrl = searchConsoleSiteUrl();
  if (missing.length) return { status: status(missing, false, null, { siteUrl }) };

  const earliest = addDays(utcToday(), -GSC_MAX_DAYS);
  const startDate = ymd(range.start < earliest ? earliest : range.start);
  try {
    const gsc = await getSearchConsoleData(startDate, endDate);
    const weighted = gsc.daily.reduce((s, d) => s + d.position * d.impressions, 0);
    const totals = totalsOf(gsc.daily);
    return {
      status: status(missing, true, null, { siteUrl }),
      totals: { ...totals, position: totals.impressions ? Number((weighted / totals.impressions).toFixed(1)) : 0 },
      daily: fillDays(range, gsc.daily.map(({ position: _position, ...d }) => d), { clicks: 0, impressions: 0 }),
      topKeywords: gsc.topKeywords,
      topPages: gsc.topSearchPages,
      topCountries: gsc.topCountries,
    };
  } catch (err) {
    const error = googleErrorMessage(err);
    console.error('[admin/analytics] Search Console error:', error);
    return { status: status(missing, false, error, { siteUrl }) };
  }
}

async function bingReport(range, startDate, endDate) {
  const missing = missingBingEnv();
  const siteUrl = bingSiteUrl();
  if (missing.length) return { status: status(missing, false, null, { siteUrl }) };
  const [dataRes, siteRes] = await Promise.allSettled([getBingData(startDate, endDate), getBingSiteStatus()]);
  const site = siteRes.status === 'fulfilled' ? siteRes.value : null;
  if (dataRes.status === 'rejected') {
    const error = String(dataRes.reason?.message || dataRes.reason).slice(0, 300);
    console.error('[admin/analytics] Bing error:', error);
    return { status: status(missing, false, error, { siteUrl }), site };
  }
  const bing = dataRes.value;
  return {
    status: status(missing, true, null, { siteUrl }),
    site,
    totals: totalsOf(bing.daily),
    daily: fillDays(range, bing.daily, { clicks: 0, impressions: 0 }),
    topKeywords: bing.topKeywords,
    topPages: bing.topPages,
  };
}

export async function GET(req) {
  const { error } = await requireAdmin();
  if (error) return error;

  const params = req.nextUrl.searchParams;
  const source = SOURCES.includes(params.get('source')) ? params.get('source') : 'ga';
  const period = PERIODS.includes(params.get('period')) ? params.get('period') : '30d';
  const range = resolvePeriod(period);
  const startDate = ymd(range.start);
  const endDate = ymd(range.end);

  const report =
    source === 'gsc'
      ? await gscReport(range, endDate)
      : source === 'bing'
        ? await bingReport(range, startDate, endDate)
        : await gaReport(range, startDate, endDate);

  return NextResponse.json({ source, period, range: { start: startDate, end: endDate }, ...report });
}
