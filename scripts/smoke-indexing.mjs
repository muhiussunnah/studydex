// Checks the two-engine Indexing Report against a running server with scripts/mock-bing.mjs.
//   node scripts/smoke-indexing.mjs http://localhost:3105
// The server needs BING_SCAN_TICK_MS=30 BING_SCAN_THROTTLE_MS=300 so the scan finishes in seconds.
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:3105';
const password = fs.readFileSync('.env.local', 'utf8').match(/^ADMIN_PASSWORD=(.*)$/m)?.[1]?.trim();

let failed = 0;
const ok = (name, pass, detail = '') => {
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const login = await fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'itsinjamul@gmail.com', password }),
});
ok('login', login.status === 200, String(login.status));
const cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

const API = `${BASE}/api/admin/indexing-report`;
const get = async (engine) => (await fetch(`${API}?engine=${engine}`, { headers: { cookie } })).json();
const post = async (body) => {
  const res = await fetch(API, { method: 'POST', headers: { cookie, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return { status: res.status, json: await res.json().catch(() => ({})) };
};

let g = await get('google');
let b = await get('bing');
ok('Bing is configured', b.config?.bing?.configured === true);
ok('Bing quota is reported', b.quota?.daily === 100 && b.quota?.monthly === 2800, JSON.stringify(b.quota));
ok('Bing report carries the scan state', b.scan && b.scan.running === false, JSON.stringify(b.scan));
ok('Google report has no quota or scan state', g.quota === null && g.scan === null);

const { json: urlsRes } = await post({ engine: 'bing', action: 'get-urls' });
ok('URL list comes from the sitemap', urlsRes.count > 700, String(urlsRes.count));
ok('homepage is first in the list', urlsRes.urls[0] === 'https://studydex.io/', urlsRes.urls[0]);
const urls = urlsRes.urls.slice(0, 40);

/* ── the scan runs on the server ── */
let r = await post({ engine: 'bing', action: 'scan-start', urls });
ok('scan starts', r.status === 200 && r.json.scan?.running === true, JSON.stringify(r.json).slice(0, 160));
ok('pages shown in search are saved before the scan', r.json.scan?.shown === 2, `shown ${r.json.scan?.shown}`);
ok('only the other pages are queued', r.json.scan?.total === urls.length - 2, `total ${r.json.scan?.total}`);
const again = await post({ engine: 'bing', action: 'scan-start', urls });
ok('a second start joins the running scan', again.json.scan?.running === true && again.json.scan?.shown === undefined);

const t0 = Date.now();
let sawThrottle = false;
let scan;
do {
  await sleep(150);
  scan = (await get('bing')).scan;
  if (scan?.throttled) sawThrottle = true;
} while (scan?.running && Date.now() - t0 < 60000);
ok('scan finishes', scan && scan.running === false && scan.error === null, JSON.stringify(scan));
ok('a throttled call waits and retries', sawThrottle);

b = await get('bing');
g = await get('google');
const states = {};
for (const x of b.results) states[x.coverage_state] = (states[x.coverage_state] || 0) + 1;
console.log('      states', JSON.stringify(states));
ok('Bing report holds every scanned URL', b.total === urls.length, `${b.total}/${urls.length}`);
ok('no row ended in error', !b.results.some((x) => x.status === 'error'));
ok('Google report is untouched by the Bing scan', g.total === 0 || !g.results.some((x) => 'impressions' in x), `google rows ${g.total}`);
ok('every row has a status', b.results.every((x) => x.status && x.coverage_state));

const home = b.results.find((x) => x.url === 'https://studydex.io/');
ok('homepage counts traffic from both hosts', home?.impressions === 340 && home?.clicks === 12, `${home?.impressions}/${home?.clicks}`);
ok('homepage is shown in search', home?.coverage_state === 'Indexed - shown in Bing search' && home?.status === 'indexed');

const byLen = (n) => b.results.find((x) => x.url.length % 6 === n && x.impressions === 0);
const expect = [
  [0, 'URL is unknown to Bing', 'not_indexed'],
  [1, 'URL is unknown to Bing', 'not_indexed'],
  [2, 'Discovered - not crawled yet', 'not_indexed'],
  [3, 'Bing got HTTP 404', 'not_indexed'],
  [4, 'Indexed - crawled by Bing', 'indexed'],
  [5, 'Indexed - crawled by Bing', 'indexed'],
];
for (const [n, state, status] of expect) {
  const row = byLen(n);
  if (!row) {
    console.log(`SKIP  no sample URL for case ${n}`);
    continue;
  }
  ok(`case ${n}: ${state}`, row.coverage_state === state && row.status === status, `${row.coverage_state} / ${row.status}`);
}
const crawled = byLen(4);
if (crawled) ok('crawl date is a real timestamp', /^20\d\d-/.test(crawled.last_crawl_time || ''), crawled.last_crawl_time);
const empty = byLen(1);
if (empty) ok("Bing's empty date is not shown as a crawl", empty.last_crawl_time === null, String(empty.last_crawl_time));
ok('index rate adds up', b.indexed + b.notIndexed + b.errors === b.total, `${b.indexed}+${b.notIndexed}+${b.errors}`);

/* ── a rerun skips what was just checked ── */
r = await post({ engine: 'bing', action: 'scan-start', urls });
ok('rerun has nothing left to check', r.json.scan?.running === false && r.json.scan?.total === 0, JSON.stringify(r.json.scan));

/* ── stop ── */
const more = urlsRes.urls.slice(40, 60);
r = await post({ engine: 'bing', action: 'scan-start', urls: more });
r = await post({ engine: 'bing', action: 'scan-stop' });
ok('stop ends the scan', r.json.scan?.running === false && r.json.scan?.left === 0);

/* ── submissions ── */
const notYet = b.results.filter((x) => x.status !== 'indexed').map((x) => x.url);
r = await post({ engine: 'bing', action: 'request-index', url: notYet[0] });
ok('single Bing submission works', r.status === 200 && r.json.success === true, JSON.stringify(r.json).slice(0, 120));
r = await post({ engine: 'bing', action: 'bulk-request', urls: notYet.slice(1, 6) });
ok('bulk Bing submission works', r.json.success === 5, JSON.stringify(r.json).slice(0, 120));
b = await get('bing');
ok('submission time is saved on the Bing row', b.results.filter((x) => x.index_requested_at).length === 6);

r = await post({ engine: 'bing', action: 'prune', dryRun: true });
ok('cleanup looks at the Bing table', r.status === 200, `stale ${r.json.count}`);

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
