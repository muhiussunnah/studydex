/**
 * Entry point of the studydex Worker. OpenNext builds the Next.js app into
 * .open-next/worker.js; this wraps it with what the app needs from Cloudflare:
 *
 *   - the CMS tables from D1, loaded before and saved after each request
 *   - a shared limit on sign-in attempts
 *   - www -> apex, and no indexing of the workers.dev address
 *   - the cron job that announces newly published guides
 */
import site from '../.open-next/worker.js';
import { announce } from './announce.mjs';
import { CloudTables, PUBLIC_TABLES } from './tables.mjs';

export { BucketCachePurge, DOQueueHandler, DOShardedTagCache } from '../.open-next/worker.js';

/** Public pages may use tables checked up to this long ago. Admin requests always check. */
const PUBLIC_MAX_AGE_MS = 15_000;

const isRead = (request) => request.method === 'GET' || request.method === 'HEAD';
const unavailable = (message) =>
  Response.json({ error: message }, { status: 503, headers: { 'cache-control': 'no-store', 'retry-after': '30' } });

async function handle(request, env, ctx) {
  const url = new URL(request.url);
  if (url.hostname === 'www.studydex.io') {
    url.hostname = 'studydex.io';
    url.protocol = 'https:';
    return Response.redirect(url.href, 301);
  }

  if (url.pathname === '/api/auth/login' && request.method === 'POST') {
    const { success } = await env.LOGIN_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
    if (!success) return Response.json({ error: 'Too many attempts. Try again in a minute.' }, { status: 429 });
  }

  const tables = (globalThis.__sdCloud ??= new CloudTables(env));
  tables.env = env;

  const countsView = url.pathname === '/api/views' && request.method === 'POST';
  const isPublic = countsView || (isRead(request) && !/^\/(admin|api)(\/|$)/.test(url.pathname));
  try {
    if (!isPublic) await tables.refreshAll();
    // Next.js is rebuilding a cached page: it must see the newest data.
    else await tables.refresh(PUBLIC_TABLES, request.headers.has('x-prerender-revalidate') ? 0 : PUBLIC_MAX_AGE_MS);
  } catch (err) {
    console.error('[worker] could not load the CMS tables:', err);
    // A public page still works with the tables loaded earlier, or the defaults.
    if (!isPublic) return unavailable('The database did not answer. Try again in a moment.');
  }

  const response = await site.fetch(request, env, ctx);

  try {
    await tables.flush();
  } catch (err) {
    console.error('[worker] could not save:', err);
    return unavailable('Your change could not be saved. Try again in a moment.');
  }
  ctx.waitUntil(
    tables.saveCounters(globalThis.__studydexRedirects).catch((err) => console.error('[worker] could not save the counters:', err)),
  );

  if (url.hostname.endsWith('.workers.dev')) {
    const copy = new Response(response.body, response);
    copy.headers.set('x-robots-tag', 'noindex');
    return copy;
  }
  return response;
}

export default {
  fetch: handle,
  async scheduled(event, env) {
    const result = await announce(env);
    if (result.due) console.log('[cron]', JSON.stringify(result));
    // Once a day, shortly after midnight UTC.
    const at = new Date(event.scheduledTime);
    if (at.getUTCHours() === 0 && at.getUTCMinutes() < 10) await new CloudTables(env).trimNotFoundLog();
  },
};
