/**
 * Runs from the cron trigger (wrangler.jsonc). Guides ship in the deploy with a
 * future `publishAt`, so nothing happens on the server at the moment one becomes
 * public. This refreshes the lists that should show it, opens each guide that has
 * just gone live (which also builds and caches the page), and tells IndexNow
 * (Bing and others) about it.
 */
import guideTimes from '../src/generated/guide-times.json';

const SITE = 'https://studydex.io';
/** How far back a run looks, to make up for missed runs. */
const LOOKBACK_MS = 26 * 3_600_000;
/**
 * Lists (hubs, sitemap) are visited on every run for this long after a guide
 * opened. A visit only rebuilds a list that is older than its revalidate time
 * (10 minutes), so one visit right after the publish time is not enough.
 */
const REFRESH_MS = 45 * 60_000;
/** The key is public by design: it is served at /<key>.txt to prove ownership. */
const INDEXNOW_KEY = '6860e1a5cf6b9002bc9063d8e8488a9f';

/** Pages that list a guide which opened within the last REFRESH_MS. */
export function listsToRefresh(times, now) {
  const recent = Object.keys(times).filter((ref) => times[ref] > now - REFRESH_MS && times[ref] <= now);
  if (!recent.length) return [];
  return [...new Set([...recent.map((ref) => `/study-guides/${ref.split('/')[0]}`), '/study-guides', '/', '/sitemap.xml'])];
}

/** Guides ("subject/slug") whose publish time passed within the lookback window and that were not announced yet. */
export function dueGuides(times, seen, now) {
  return Object.entries(times)
    .filter(([ref, at]) => at > now - LOOKBACK_MS && at <= now && !seen.includes(ref))
    .map(([ref]) => ref);
}

async function announced(db) {
  const { results } = await db.prepare("SELECT pk FROM cms_rows WHERE tbl = 'announced'").all();
  return results.map((r) => r.pk);
}

export async function announce(env, now = Date.now()) {
  const open = (path) => env.WORKER_SELF_REFERENCE.fetch(SITE + path, { headers: { 'user-agent': 'StudyDex-Announcer' } });
  for (const path of listsToRefresh(guideTimes, now)) await open(path).then((res) => res.body?.cancel());

  const due = dueGuides(guideTimes, await announced(env.DB), now);
  if (!due.length) return { due: 0 };
  const ready = [];
  for (const ref of due) {
    const res = await open(`/study-guides/${ref}`);
    await res.body?.cancel();
    if (res.status === 200) ready.push(ref);
    else console.warn(`[announce] /study-guides/${ref} answered ${res.status}, trying again next run`);
  }
  if (!ready.length) return { due: due.length, sent: 0 };

  const key = env.INDEXNOW_KEY || INDEXNOW_KEY;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList: ready.map((ref) => `${SITE}/study-guides/${ref}`),
    }),
  });
  console.log(`[announce] IndexNow ${res.status}: ${ready.join(' ')}`);
  if (res.ok) {
    const save = env.DB.prepare("INSERT OR IGNORE INTO cms_rows (tbl, pk, pos, json) VALUES ('announced', ?, 0, ?)");
    await env.DB.batch(ready.map((ref) => save.bind(ref, JSON.stringify({ ref, at: new Date(now).toISOString() }))));
  }
  return { due: due.length, sent: ready.length, indexnow: res.status };
}
