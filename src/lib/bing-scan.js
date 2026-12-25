import { getDb } from '@/lib/db';
import { bingPageTraffic, classifyBingUrl, inspectBingUrl, isFatalBingError, isBingThrottle, pageKey } from '@/lib/bing-webmaster';

/**
 * The Bing side of the Indexing Report. Bing gives this site about 10 API calls
 * a minute and has no working bulk endpoint, so a full scan takes about an hour.
 * It runs here on the server, one URL per tick, so it keeps going when the admin
 * page is closed. Rows are saved as they come in: if the server restarts, the
 * next scan carries on where this one stopped.
 *
 * State lives on globalThis because route handlers are separate bundles.
 */
const TABLE = 'indexing_cache_bing';
// 8 a minute leaves room for the Dashboard's own Bing calls.
const TICK_MS = Number(process.env.BING_SCAN_TICK_MS) || 7500;
const THROTTLE_WAIT_MS = Number(process.env.BING_SCAN_THROTTLE_MS) || 65000;
// A rerun skips what was just checked, so a stopped scan resumes instead of restarting.
const FRESH_MS = 12 * 60 * 60 * 1000;
// Rows saved by the first version of the report, which used a different rule.
const OLD_STATE = 'Crawled - no Bing impressions yet';

function state() {
  if (!globalThis.__sdBingScan) {
    globalThis.__sdBingScan = { running: false, queue: [], done: 0, total: 0, throttled: false, error: null, timer: null, startedAt: null };
  }
  return globalThis.__sdBingScan;
}

export function bingScanStatus() {
  const s = state();
  return { running: s.running, done: s.done, total: s.total, left: s.queue.length, throttled: s.throttled, error: s.error, startedAt: s.startedAt };
}

export function stopBingScan() {
  const s = state();
  clearTimeout(s.timer);
  s.running = false;
  s.queue = [];
  s.throttled = false;
  return bingScanStatus();
}

function finish(s, error = null) {
  s.running = false;
  s.queue = [];
  s.throttled = false;
  s.error = error;
}

async function tick() {
  const s = state();
  if (!s.running) return;
  const url = s.queue[0];
  if (!url) return finish(s);

  const db = getDb();
  let wait = TICK_MS;
  try {
    const record = await inspectBingUrl(url);
    await db.from(TABLE).upsert({ ...record, checked_at: new Date().toISOString() }, { onConflict: 'url' });
    s.queue.shift();
    s.done += 1;
    s.throttled = false;
  } catch (err) {
    if (isBingThrottle(err)) {
      // Keep this URL at the front and try again once Bing's minute has passed.
      s.throttled = true;
      wait = THROTTLE_WAIT_MS;
    } else if (isFatalBingError(err)) {
      return finish(s, err.message);
    } else {
      await db
        .from(TABLE)
        .upsert({ url, status: 'error', coverage_state: String(err?.message || 'API Error').slice(0, 200), checked_at: new Date().toISOString() }, { onConflict: 'url' });
      s.queue.shift();
      s.done += 1;
    }
  }

  if (!s.running) return;
  if (!s.queue.length) return finish(s);
  s.timer = setTimeout(() => tick().catch((err) => finish(s, err?.message || String(err))), wait);
}

/**
 * Start a scan of `urls`. Pages Bing has shown in search are saved straight away
 * from one traffic report. The rest are checked one by one.
 */
export async function startBingScan(urls) {
  const s = state();
  if (s.running) return bingScanStatus();

  const db = getDb();
  const [traffic, { data: existing }] = await Promise.all([bingPageTraffic(), db.from(TABLE).select('url, checked_at, coverage_state')]);
  const cutoff = Date.now() - FRESH_MS;
  const fresh = new Set(
    (existing ?? [])
      .filter((r) => r.coverage_state !== OLD_STATE && r.checked_at && Date.parse(r.checked_at) > cutoff)
      .map((r) => r.url)
  );

  const now = new Date().toISOString();
  const shown = [];
  const queue = [];
  for (const url of urls) {
    const hit = traffic.get(pageKey(url));
    if (hit?.impressions > 0) {
      shown.push({ url, ...classifyBingUrl({ impressions: hit.impressions }), impressions: hit.impressions, clicks: hit.clicks, checked_at: now });
    } else if (!fresh.has(url)) {
      queue.push(url);
    }
  }
  if (shown.length) await db.from(TABLE).upsert(shown, { onConflict: 'url' });

  Object.assign(s, { queue, done: 0, total: queue.length, running: queue.length > 0, throttled: false, error: null, startedAt: now });
  if (s.running) s.timer = setTimeout(() => tick().catch((err) => finish(s, err?.message || String(err))), 0);
  return { ...bingScanStatus(), shown: shown.length };
}
