// Quick check of a running copy of the site: pages, redirects, headers, files.
//   node cloudflare/check-site.mjs [base-url]     (default http://localhost:8787)
const BASE = (process.argv[2] || 'http://localhost:8787').replace(/\/$/, '');
let failed = 0;
const ok = (name, pass, detail = '') => {
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : `  (${detail})`}`);
  if (!pass) failed++;
};
const get = (path, init = {}) => fetch(BASE + path, { redirect: 'manual', ...init });
const to = (res) => (res.headers.get('location') || '').replace(BASE, '').replace('https://studydex.io', '');

for (const [path, type] of [
  ['/', 'text/html'], ['/study-guides', 'text/html'], ['/study-guides/dod-security-training', 'text/html'], ['/faq', 'text/html'],
  ['/sitemap.xml', 'xml'], ['/robots.txt', 'text/plain'], ['/llms.txt', 'text/plain'], ['/manifest.webmanifest', 'manifest'],
  ['/6860e1a5cf6b9002bc9063d8e8488a9f.txt', 'text/plain'], ['/icon.svg', 'image/svg'], ['/apple-icon', 'image/png'], ['/og?title=Test', 'image/png'], ['/login', 'text/html'],
]) {
  const res = await get(path);
  const body = await res.arrayBuffer();
  ok(`${path} opens`, res.status === 200 && (res.headers.get('content-type') || '').includes(type) && body.byteLength > 20, `${res.status} ${res.headers.get('content-type')} ${body.byteLength} B`);
}

const sitemap = await (await get('/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://studydex.io', '') || '/');
ok('sitemap lists the site', urls.length > 390, `${urls.length} URLs`);
const bad = [];
const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let u; (u = queue.pop()); ) {
    const res = await get(u);
    const html = await res.text();
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]?.replace('https://studydex.io', '') || '';
    if (res.status !== 200 || (canonical || '/') !== u || !/<h1[ >]/.test(html)) bad.push(`${u} ${res.status} ${canonical}`);
  }
}));
ok('every sitemap URL opens with its own canonical and an h1', !bad.length, bad.slice(0, 5).join(' | ') || `${urls.length} checked`);

const guide = urls.find((u) => u.split('/').length === 4 && u.startsWith('/study-guides/dod'));
const page = await get(guide);
const html = await page.text();
ok('guide page is complete', html.includes('FAQPage') && html.includes('G-QBQBBP901F') && html.includes('analytics.ahrefs.com'), guide);
ok('security headers are set', !!page.headers.get('content-security-policy') && !!page.headers.get('strict-transport-security'), page.headers.get('cache-control'));
const asset = html.match(/\/_next\/static\/[^"]+\.css/)[0];
ok('build assets are cached for a year', (await get(asset)).headers.get('cache-control')?.includes('immutable'), asset);
const image = html.match(/\/guides\/[^"&]+\.webp/)?.[0];
if (image) ok('guide images open', (await get(image)).headers.get('content-type') === 'image/webp', image);
const ad = html.match(/\/ads\/u\/[^"]+/)?.[0];
if (ad) ok('ad frame opens without a CSP', (await get(ad)).status === 200 && !(await get(ad)).headers.get('content-security-policy'), ad);

for (const [path, status, target] of [
  ['/app', null, null], ['/study-guides/economics/a-basic-concept-in-economics-is-that-all-resources-are', null, null],
  ['/no-such-page-check', 404, null], ['/study-guides/dod-security-training/no-such-guide-check', 404, null], ['/index.php', null, null], ['/faq/', 308, '/faq'], ['/admin', 307, '/login'],
]) {
  const res = await get(path);
  if (status === null) console.log(`INFO  ${path} answers ${res.status} ${to(res)}`);
  else ok(`${path} answers ${status}`, res.status === status && (!target || to(res).startsWith(target)), `${res.status} ${to(res)}`);
}
for (const path of ['/api/admin/posts?page=1', '/api/admin/stats', '/api/admin/redirects']) ok(`${path} refuses strangers`, (await get(path)).status === 401);
const post = (path, body) => get(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
ok('unknown page views are refused', (await post('/api/views', { slug: '/no-such-page' })).status === 404);

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exitCode = failed ? 1 : 0;
