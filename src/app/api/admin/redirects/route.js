import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';
import { SITE_URL } from '@/lib/site';
import {
  validateRule,
  compileRules,
  matchRedirect,
  buildDestination,
  resolveChain,
  pathKey,
  pathOf,
  displaySource,
  isJunkPath,
  matchesIgnore,
  normalizeIgnorePattern,
  SITE_PAGES,
} from '@/lib/redirects/rules';
import { getLiveSlugs, invalidateRedirectCache } from '@/lib/redirects/live';

export const dynamic = 'force-dynamic';

/**
 * Redirect Manager API (admin only).
 *
 * GET ?view=rules   → { redirects: [...] }
 * GET ?view=404     → { rows: [...], ignored: [...] }  (404 log, newest first, + whether a
 *                     rule now covers it; junk and ignored paths are purged first)
 * GET ?view=export  → CSV download of every rule
 *
 * POST { action: 'save', rule, confirm? }  → create / update. Problems that
 *        block saving come back as 400 { error }; things worth a second look
 *        (chains, hiding a live page, destination 404s) as 409 { warnings }
 *        unless confirm is true.
 * POST { action: 'delete', id } | { action: 'toggle', id, active }
 * POST { action: 'import', rows, overwrite? } → bulk create (CSV upload)
 * POST { action: 'test', url }  → which rule matches and where it ends
 * POST { action: 'delete-404', path } | { action: 'clear-404' }
 * POST { action: 'ignore-404', pattern } | { action: 'unignore-404', pattern }
 *        pattern: "/exact", "/folder/*" or "/prefix*" — never logged again
 */

const json = (body, status = 200) => NextResponse.json(body, { status });

async function allRules(db) {
  const { data, error } = await db.from('redirects').select('*').order('created_at', { ascending: false }).order('id', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

async function liveSlugs() {
  return [...((await getLiveSlugs()) ?? [])];
}

function changed() {
  invalidateRedirectCache();
  // Redirect sources must never be listed in the sitemap.
  revalidatePath('/sitemap.xml');
}

/** Warnings for a valid rule (see the header comment). */
async function warningsFor(db, value, id) {
  const warnings = [];
  const rows = (await allRules(db)).filter((r) => String(r.id) !== String(id));
  const others = compileRules(rows);
  const live = new Set([...SITE_PAGES, ...(await liveSlugs())]);

  // 1. Hides a live page?
  const self = compileRules([{ ...value, id: 'new', active: true }]);
  const hidden = [...live].filter((p) => p !== '/' && matchRedirect(self, p));
  if (hidden.length) {
    warnings.push({
      code: 'live-page',
      message: `This source matches ${hidden.length === 1 ? 'a live page' : `${hidden.length} live pages`} (${hidden.slice(0, 3).join(', ')}${hidden.length > 3 ? ' …' : ''}). Visitors would be sent away from ${hidden.length === 1 ? 'it' : 'them'}.`,
    });
  }

  // 2. Destination is itself redirected → offer the final URL.
  if (value.type !== 410 && value.destination.startsWith('/')) {
    const chain = resolveChain(others, value.destination, new URL(SITE_URL).origin);
    if (chain.loop) {
      warnings.push({ code: 'loop', blocking: true, message: 'The destination redirects back in a loop. Fix the other rules first.' });
    } else if (chain.gone) {
      warnings.push({ code: 'gone', message: `The destination ${value.destination} is marked 410 Gone by another rule.` });
    } else if (chain.hops.length) {
      warnings.push({
        code: 'chain',
        message: `The destination ${value.destination} is redirected again (${chain.hops.length} more hop${chain.hops.length > 1 ? 's' : ''}). Point straight to ${chain.final} instead?`,
        finalDestination: chain.final,
      });
    } else {
      // 3. Destination exists?
      const destKey = pathKey(value.destination);
      if (!live.has(destKey)) {
        warnings.push({ code: 'destination-404', message: `${value.destination} is not a live page on studydex.io (it would show a 404).` });
      }
    }
  }
  return warnings;
}

async function save(db, body) {
  const input = body.rule || {};
  const { value, errors } = validateRule(input, SITE_URL);
  if (errors.length) return json({ error: errors.join(' '), errors }, 400);

  const id = input.id ? Number(input.id) : null;
  const clash = (await allRules(db)).find(
    (r) => r.source === value.source && r.match_type === value.match_type && Number(r.id) !== id
  );
  if (clash) return json({ error: `A ${value.match_type} redirect for ${value.source} already exists.` }, 400);

  const warnings = await warningsFor(db, value, id);
  const blocking = warnings.filter((w) => w.blocking);
  if (blocking.length) return json({ error: blocking.map((w) => w.message).join(' ') }, 400);
  if (warnings.length && !body.confirm) return json({ warnings, value }, 409);

  const { data: rows, error } = id
    ? await db.from('redirects').update(value).eq('id', id).select()
    : await db.from('redirects').insert(value).select();
  if (error) return json({ error: error.message }, 500);
  if (!rows.length) return json({ error: 'Redirect not found.' }, 404);
  changed();
  return json({ redirect: rows[0], warnings });
}

async function importRows(db, body) {
  const input = Array.isArray(body.rows) ? body.rows.slice(0, 5000) : [];
  const overwrite = body.overwrite === true;
  const result = { created: 0, updated: 0, skipped: 0, errors: [] };

  for (let i = 0; i < input.length; i++) {
    const r = input[i] || {};
    const { value, errors } = validateRule(
      {
        source: r.source,
        destination: r.destination,
        type: r.type || 301,
        match_type: r.match_type || (String(r.source || '').trim().endsWith('*') ? 'prefix' : 'exact'),
        keep_query: !/^(no|false|0)$/i.test(String(r.keep_query ?? '').trim()),
        note: r.note || 'CSV import',
        active: !/^(no|false|0)$/i.test(String(r.active ?? '').trim()),
      },
      SITE_URL
    );
    if (errors.length) {
      result.errors.push({ line: r.line || i + 2, source: r.source || '', message: errors.join(' ') });
      continue;
    }
    const existing = (await allRules(db)).find((x) => x.source === value.source && x.match_type === value.match_type);
    if (!existing) {
      await db.from('redirects').insert(value);
      result.created++;
    } else if (overwrite) {
      await db.from('redirects').update(value).eq('id', existing.id);
      result.updated++;
    } else {
      result.skipped++;
    }
  }
  if (result.created || result.updated) changed();
  return json(result);
}

async function testUrl(db, body) {
  const raw = String(body.url || '').trim();
  if (!raw) return json({ error: 'Enter a URL or path.' }, 400);
  const path = pathOf(raw);
  const query = raw.includes('?') ? '?' + raw.split('?')[1].split('#')[0] : '';
  const rules = compileRules((await allRules(db)).filter((r) => r.active));
  const origin = new URL(SITE_URL).origin;
  const live = new Set([...SITE_PAGES, ...(await liveSlugs())]);

  const match = matchRedirect(rules, path);
  if (!match) {
    const key = pathKey(path);
    return json({
      path,
      matched: false,
      status: path.length > 1 && path.endsWith('/') ? 308 : live.has(key) ? 200 : 404,
      note: path.length > 1 && path.endsWith('/') ? 'Trailing slash: one 308 hop to the same path without it.' : live.has(key) ? 'A live page, no redirect.' : 'No rule matches and no page lives here: a 404.',
    });
  }
  if (match.rule.type === 410) {
    return json({ path, matched: true, rule: match.rule, status: 410, destination: null, chain: [] });
  }
  const dest = buildDestination(match, `${origin}${path}${query}`);
  const destination = dest.origin === origin ? dest.pathname + dest.search : dest.href;
  const chain = dest.origin === origin ? resolveChain(rules, dest.pathname, origin) : { hops: [], final: dest.href };
  const finalPath = chain.final && chain.final.startsWith('/') ? chain.final : null;
  return json({
    path,
    matched: true,
    rule: match.rule,
    status: match.rule.type,
    destination,
    chain: chain.hops.map((h) => ({ id: h.id, source: h.source, destination: h.destination, type: h.type })),
    loop: !!chain.loop,
    final: chain.gone ? '410 Gone' : chain.final,
    finalIsLive: finalPath ? live.has(pathKey(finalPath)) : null,
  });
}

function toCsv(rows) {
  const cell = (v) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ['source', 'destination', 'type', 'match_type', 'keep_query', 'active', 'note', 'hits', 'last_hit_at', 'created_at'];
  const lines = rows.map((r) =>
    [displaySource(r), r.destination, r.type, r.match_type, r.keep_query ? 'yes' : 'no', r.active ? 'yes' : 'no', r.note, r.hits, r.last_hit_at, r.created_at]
      .map(cell)
      .join(',')
  );
  return [head.join(','), ...lines].join('\n') + '\n';
}

export async function GET(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    const db = getDb();
    const view = req.nextUrl.searchParams.get('view') || 'rules';

    if (view === 'export') {
      const csv = toCsv(await allRules(db));
      return new NextResponse(csv, {
        headers: {
          'content-type': 'text/csv; charset=utf-8',
          'content-disposition': `attachment; filename="studydex-redirects-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      });
    }

    if (view === '404') {
      const ignored = ((await db.from('not_found_ignore').select('pattern').order('pattern')).data ?? []).map((r) => r.pattern);
      const rows = (await db.from('not_found_log').select('*').order('last_seen', { ascending: false }).limit(2000)).data ?? [];
      // Housekeeping: drop bot probes and ignored paths logged before the
      // filters knew about them.
      const junk = rows.filter((r) => isJunkPath(r.path) || matchesIgnore(r.path, ignored)).map((r) => r.path);
      if (junk.length) await db.from('not_found_log').delete().in('path', junk);
      const junkSet = new Set(junk);
      const rules = compileRules((await allRules(db)).filter((r) => r.active));
      return json({
        ignored,
        rows: rows
          .filter((r) => !junkSet.has(r.path))
          .slice(0, 1000)
          .map((r) => ({ ...r, covered: !!matchRedirect(rules, r.path) })),
      });
    }

    return json({ redirects: await allRules(db) });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}

export async function POST(req) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ error: 'Invalid JSON body' }, 400);

  try {
    const db = getDb();
    switch (body.action) {
      case 'save':
        return await save(db, body);
      case 'delete': {
        await db.from('redirects').delete().eq('id', Number(body.id));
        changed();
        return json({ ok: true });
      }
      case 'toggle': {
        const { data: rows } = await db.from('redirects').update({ active: !!body.active }).eq('id', Number(body.id)).select();
        changed();
        return json({ redirect: rows?.[0] || null });
      }
      case 'import':
        return await importRows(db, body);
      case 'test':
        return await testUrl(db, body);
      case 'delete-404':
        await db.from('not_found_log').delete().eq('path', String(body.path || ''));
        return json({ ok: true });
      case 'clear-404':
        await db.from('not_found_log').delete().neq('path', '');
        return json({ ok: true });
      case 'ignore-404': {
        const pattern = normalizeIgnorePattern(body.pattern);
        if (!pattern) return json({ error: 'Enter a path such as /jira or /telescope/*' }, 400);
        await db.from('not_found_ignore').upsert({ pattern }, { onConflict: 'pattern', ignoreDuplicates: true });
        const logged = (await db.from('not_found_log').select('path')).data ?? [];
        const removed = logged.map((r) => r.path).filter((p) => matchesIgnore(p, [pattern]));
        if (removed.length) await db.from('not_found_log').delete().in('path', removed);
        return json({ ok: true, pattern, removed });
      }
      case 'unignore-404':
        await db.from('not_found_ignore').delete().eq('pattern', String(body.pattern || ''));
        return json({ ok: true });
      default:
        return json({ error: `Unknown action "${body.action}"` }, 400);
    }
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
