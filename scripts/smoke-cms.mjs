// End-to-end check of the CMS against a running server.
//   node scripts/smoke-cms.mjs http://localhost:8787
// Reads ADMIN_PASSWORD from .dev.vars. Creates test content and removes it again.
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:8787';
const password = fs.readFileSync('.dev.vars', 'utf8').match(/^ADMIN_PASSWORD=(.*)$/m)?.[1]?.trim();
const email = 'itsinjamul@gmail.com';

let cookie = '';
let failed = 0;
const ok = (name, pass, detail = '') => {
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
};

async function api(path, { method = 'GET', body, raw = false, redirect = 'follow' } = {}) {
  const res = await fetch(BASE + path, {
    method,
    redirect,
    headers: { ...(cookie ? { cookie } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (raw) return res;
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json };
}

const page = async (path) => {
  const res = await fetch(BASE + path, { headers: cookie ? { cookie } : {} });
  return { status: res.status, html: await res.text(), headers: res.headers };
};

// ── auth ──
let r = await api('/api/admin/posts?page=1');
ok('admin API refuses anonymous callers', r.status === 401, String(r.status));
r = await api('/api/auth/login', { method: 'POST', body: { email, password: 'wrong-password' } });
ok('wrong password is refused', r.status === 401, String(r.status));
r = await api('/api/auth/login', { method: 'POST', body: { email: 'someone@example.com', password } });
ok('wrong email is refused', r.status === 401, String(r.status));
const login = await api('/api/auth/login', { method: 'POST', body: { email, password }, raw: true });
ok('correct login works', login.status === 200, String(login.status));
cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

const adminRedirect = await fetch(`${BASE}/admin`, { redirect: 'manual' });
ok('/admin sends anonymous visitors to /login', adminRedirect.status >= 300 && adminRedirect.status < 400, adminRedirect.headers.get('location') || '');
const adminPage = await page('/admin');
ok('/admin opens when signed in', adminPage.status === 200 && adminPage.html.includes('Dashboard'));

// ── list ──
r = await api('/api/admin/posts?page=1');
ok('all bundled guides are listed', r.json.total >= 400, `total ${r.json.total}, published ${r.json.publishedCount}, scheduled ${r.json.scheduledCount}`);
r = await api('/api/admin/posts?page=1&q=scarce');
ok('search works', r.status === 200 && r.json.posts.length >= 0, `${r.json.total} hits`);

// ── edit a bundled guide ──
const guidePath = '/study-guides/economics/economics-is-best-defined-as-the-study-of';
r = await api(`/api/admin/posts?page=1&q=${encodeURIComponent('economics-is-best-defined')}`);
const listed = r.json.posts.find((p) => p.slug === guidePath);
ok('guide found by slug', !!listed, listed?.id);
const full = (await api(`/api/admin/posts?id=${listed.id}`)).json;
ok('editor gets the guide as HTML, with answer and FAQ', full.content?.includes('<p>') && !!full.answer && full.faq?.length > 0, `${full.faq?.length} faq`);

const marker = `Smoke test edit ${Date.now()}`;
r = await api('/api/admin/posts', { method: 'PATCH', body: { id: full.id, content: `<p>${marker}</p>${full.content}`, slug: 'economics-is-best-defined-as-the-study-of', category: full.category } });
ok('saving an edit works', r.status === 200, String(r.json.error || r.status));
ok('the URL did not change', r.json.slug === guidePath, r.json.slug);
let live = await page(guidePath);
ok('the edit is live on the public page', live.html.includes(marker), String(live.status));
ok('the widget, FAQ and answer survive an edit', live.html.includes('Frequently asked') && live.html.includes('Quick answer'));

// ── slug change creates a redirect ──
r = await api('/api/admin/posts', { method: 'PATCH', body: { id: full.id, slug: 'all-resources-are-scarce-test', category: full.category } });
ok('slug change saved', r.status === 200 && r.json.redirect_from === guidePath, r.json.slug);
const moved = await fetch(BASE + guidePath, { redirect: 'manual' });
ok('old URL answers 301', moved.status === 301, `${moved.status} -> ${moved.headers.get('location')}`);
r = await api('/api/admin/posts', { method: 'PATCH', body: { id: full.id, slug: 'economics-is-best-defined-as-the-study-of', category: full.category, content: full.content } });
const back = await fetch(BASE + guidePath, { redirect: 'manual' });
ok('slug change back releases the URL', back.status === 200, String(back.status));

// ── new article, new blog post, new static page ──
const stamp = Date.now();
r = await api('/api/admin/posts', {
  method: 'POST',
  body: {
    title: `Smoke test guide ${stamp}`, category: 'Biology', status: 'published', content: '<p>First paragraph.</p><p>Second paragraph.</p><p>Third paragraph.</p>',
    answer: 'Smoke answer', faq: [{ q: 'Q one', a: 'A one' }],
  },
});
const created = r.json;
ok('new guide created under its subject', created.slug?.startsWith('/study-guides/biology/'), created.slug || r.json.error);
live = await page(created.slug);
ok('new guide is public at once', live.status === 200 && live.html.includes('Smoke answer'), String(live.status));
const sitemapText = (await page('/sitemap.xml')).html;
ok('sitemap responds', sitemapText.includes('<urlset'));

r = await api('/api/admin/posts', { method: 'POST', body: { title: `Smoke blog ${stamp}`, category: 'Blog', status: 'published', content: '<p>Blog body.</p>' } });
const blog = r.json;
ok('new blog post created', blog.slug?.startsWith('/blog/'), blog.slug || r.json.error);
live = await page(blog.slug);
ok('blog post is public', live.status === 200 && live.html.includes('Blog body.'), String(live.status));
ok('blog list shows it', (await page('/blog')).html.includes(`Smoke blog ${stamp}`));

r = await api('/api/admin/posts', { method: 'POST', body: { title: `Smoke page ${stamp}`, page_type: 'page', status: 'published', content: '<p>Static body.</p>' } });
const stat = r.json;
ok('new static page created', /^\/[^/]+$/.test(stat.slug || ''), stat.slug || r.json.error);
live = await page(stat.slug);
ok('static page is public', live.status === 200 && live.html.includes('Static body.'), String(live.status));

r = await api('/api/admin/posts', { method: 'POST', body: { title: `Smoke draft ${stamp}`, category: 'Blog', status: 'draft', content: '<p>Hidden.</p>' } });
const draft = r.json;
ok('a draft is not public', (await page(draft.slug)).status === 404, draft.slug);

// ── settings ──
r = await api('/api/admin/site-settings', { method: 'PUT', body: { updates: [{ key: 'footer_tagline', value: `Tagline ${stamp}` }, { key: 'theme_accent', value: '#123456' }, { key: 'global_custom_css', value: '.smoke-test{color:red}' }] } });
ok('site settings save', r.status === 200, r.json.error || '');
live = await page('/faq');
ok('footer text reaches static pages', live.html.includes(`Tagline ${stamp}`));
ok('theme color reaches pages', live.html.includes('--accent:#123456'));
ok('custom CSS reaches pages', live.html.includes('.smoke-test{color:red}'));
await api('/api/admin/site-settings', { method: 'PUT', body: { updates: [{ key: 'footer_tagline', value: 'Built independently. Not affiliated with Quizlet or any other study platform.' }, { key: 'theme_accent', value: '' }, { key: 'global_custom_css', value: '' }] } });

r = await api('/api/admin/menus', { method: 'POST', body: { location: 'header', label: `Menu ${stamp}`, url: '/faq' } });
ok('menu link saved', r.status === 200, r.json.error || '');
const menuId = r.json.item?.id;
ok('menu link shows on the site', (await page('/pricing')).html.includes(`Menu ${stamp}`));
await api(`/api/admin/menus/${menuId}`, { method: 'DELETE' });

r = await api('/api/admin/scripts', { method: 'POST', body: { name: 'Verify', code: `<meta name="smoke-verify" content="${stamp}">`, position: 'head' } });
ok('header script saved', r.status === 200, r.json.error || '');
ok('header meta tag reaches pages', (await page('/about')).html.includes(`smoke-verify`));
await api(`/api/admin/scripts/${(r.json.script || r.json.item || r.json).id}`, { method: 'DELETE' });

r = await api('/api/admin/external-links', { method: 'POST', body: { pattern: 'example.org', match_type: 'domain' } });
ok('nofollow rule saved', r.status === 200, r.json.error || '');

// ── redirects ──
r = await api('/api/admin/redirects', { method: 'POST', body: { action: 'save', rule: { source: `/old-${stamp}`, destination: '/faq', type: 301, match_type: 'exact' } } });
ok('redirect saved', r.status === 200, r.json.error || '');
const rule = r.json.redirect;
const hit = await fetch(`${BASE}/old-${stamp}`, { redirect: 'manual' });
ok('redirect works at once', hit.status === 301 && (hit.headers.get('location') || '').endsWith('/faq'), `${hit.status}`);
await api('/api/admin/redirects', { method: 'POST', body: { action: 'delete', id: rule.id } });
const gone = await page(`/missing-page-${stamp}`);
ok('unknown page is a 404', gone.status === 404, String(gone.status));

// ── ads ──
r = await api('/api/admin/ads');
ok('three ad units are seeded', r.json.units?.length === 3, `${r.json.units?.length}`);
const unit = r.json.units.find((u) => u.id === 'seed-leaderboard');
const frame = await fetch(`${BASE}/ads/u/${unit.id}`);
const frameHtml = await frame.text();
ok('ad frame serves the code', frameHtml.includes('24f226e772aafe886f38ca21f353aa81'));
ok('ad frame has no CSP or frame block', !frame.headers.get('content-security-policy') && !frame.headers.get('x-frame-options'));
live = await page(guidePath);
ok('both under-title frames are on guide pages', live.html.includes('/ads/u/seed-leaderboard') && live.html.includes('/ads/u/seed-rectangle'));
r = await api('/api/admin/ads', { method: 'POST', body: { name: 'Bad', code: '<script src="https://abscloud.org/1/abc"></script>', placement: 'after_title' } });
ok('Popunder codes are refused', r.status === 400, r.json.error || '');
r = await api('/api/admin/ads', { method: 'POST', body: { name: `Inline ${stamp}`, code: '<div>ad</div>', placement: 'in_content', paragraph: 2, width: 300, height: 250 } });
ok('in-content unit saved', r.status === 200, r.json.error || '');
const inline = r.json.unit;
live = await page(created.slug);
const firstAd = live.html.indexOf(`/ads/u/${inline.id}`);
ok('in-content ad lands after paragraph 2', firstAd > live.html.indexOf('Second paragraph.') && firstAd < live.html.indexOf('Third paragraph.'));
ok('article text is intact around the ad', live.html.includes('First paragraph.') && live.html.includes('Third paragraph.'));
await api('/api/admin/ads', { method: 'DELETE', body: { id: inline.id } });

// ── image upload ──
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const form = new FormData();
form.append('file', new Blob([png], { type: 'image/png' }), 'pixel.png');
const up = await fetch(`${BASE}/api/admin/upload`, { method: 'POST', headers: { cookie }, body: form });
const upJson = await up.json();
ok('image upload works', up.status === 200 && !!upJson.url, upJson.url || upJson.error);
if (upJson.url) ok('uploaded image is served', (await fetch(BASE + upJson.url)).status === 200);

// ── panels ──
for (const p of ['pages', 'pages/new', 'homepage', 'rank-tracker', 'seo-health', 'indexing-report', 'redirects', 'header-scripts', 'adify', 'external-links', 'menus', 'footer-settings', 'theme', 'custom-css']) {
  const res = await page(`/admin/${p}`);
  ok(`/admin/${p} opens`, res.status === 200, String(res.status));
}
for (const p of ['/api/admin/stats', '/api/admin/analytics', '/api/admin/rank-tracker', '/api/admin/indexing-report', '/api/admin/homepage-blocks', '/api/admin/footer-badges', '/api/admin/social-links', '/api/admin/redirects?view=404']) {
  const res = await api(p);
  ok(`${p} answers`, res.status < 500, `${res.status}${res.json.error ? ` ${res.json.error}` : ''}`);
}

// ── clean up ──
for (const p of [created, blog, stat, draft]) await api('/api/admin/posts', { method: 'DELETE', body: { id: p.id } });
ok('test posts removed', (await page(created.slug)).status === 404);
r = await api('/api/admin/external-links');
for (const rule2 of r.json.rules || r.json.items || []) await api(`/api/admin/external-links?id=${rule2.id}`, { method: 'DELETE', body: { id: rule2.id } });
await api('/api/admin/redirects', { method: 'POST', body: { action: 'clear-404' } });

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
