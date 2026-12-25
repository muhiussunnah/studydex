/**
 * The CMS tables on Cloudflare D1.
 *
 * The site reads tables synchronously, D1 answers asynchronously. So worker.mjs
 * calls refresh() before a request reaches Next.js: it loads the tables that
 * request may read into this isolate, and only those that changed. Writes change
 * the copy in memory at once and are queued; worker.mjs saves the queue with
 * flush() before the response leaves.
 *
 * Only changed rows are written, so two admins (or two isolates) editing
 * different records never overwrite each other.
 */

/** Everything a public page can read. */
export const PUBLIC_TABLES = [
  'ad_units', 'blog_posts_overlay', 'external_links_nofollow', 'footer_badges', 'homepage_blocks',
  'menu_items', 'not_found_ignore', 'redirects', 'site_scripts', 'site_settings', 'social_links',
];

/** Everything else, read by the admin and the APIs only. */
export const ADMIN_TABLES = ['contact_messages', 'indexing_cache', 'indexing_cache_bing', 'not_found_log', 'page_views', 'rank_keywords'];

const ALL_TABLES = [...PUBLIC_TABLES, ...ADMIN_TABLES];

const KEY_COLUMN = {
  site_settings: 'key', page_views: 'slug', not_found_log: 'path', not_found_ignore: 'pattern',
  indexing_cache: 'url', indexing_cache_bing: 'url',
};
const keyOf = (table, row) => String(row[KEY_COLUMN[table] ?? 'id']);

const BUMP = 'INSERT INTO cms_tables (tbl, stamp) VALUES (?, 1) ON CONFLICT (tbl) DO UPDATE SET stamp = stamp + 1';
const UPSERT =
  'INSERT INTO cms_rows (tbl, pk, pos, json) VALUES (?, ?, ?, ?) ON CONFLICT (tbl, pk) DO UPDATE SET json = excluded.json';
const REMOVE = 'DELETE FROM cms_rows WHERE tbl = ? AND pk = ?';
const COUNT_VIEW = `INSERT INTO cms_rows (tbl, pk, pos, json)
  VALUES ('page_views', ?1, 0, json_object('slug', ?1, 'views', 1, 'updated_at', ?2))
  ON CONFLICT (tbl, pk) DO UPDATE SET json = json_set(json, '$.views', COALESCE(json_extract(json, '$.views'), 0) + 1, '$.updated_at', ?2)
  RETURNING json_extract(json, '$.views') AS views`;
const COUNT_404 = `INSERT INTO cms_rows (tbl, pk, pos, json)
  VALUES ('not_found_log', ?1, 0, json_object('path', ?1, 'hits', ?2, 'first_seen', ?3, 'last_seen', ?3, 'referrer', ?4))
  ON CONFLICT (tbl, pk) DO UPDATE SET json = json_set(json,
    '$.hits', COALESCE(json_extract(json, '$.hits'), 0) + ?2,
    '$.last_seen', ?3,
    '$.referrer', COALESCE(?4, json_extract(json, '$.referrer')))`;
const COUNT_HIT = `UPDATE cms_rows
  SET json = json_set(json, '$.hits', COALESCE(json_extract(json, '$.hits'), 0) + ?2, '$.last_hit_at', ?3)
  WHERE tbl = 'redirects' AND pk = ?1`;
const TRIM_404 = `DELETE FROM cms_rows WHERE tbl = 'not_found_log' AND pk NOT IN (
  SELECT pk FROM cms_rows WHERE tbl = 'not_found_log' ORDER BY json_extract(json, '$.last_seen') DESC LIMIT 5000)`;

export class CloudTables {
  constructor(env) {
    this.env = env;
    /** Stamp of every table that exists in D1. */
    this.known = new Map();
    /** table -> { rows, stamp, edits, positions } */
    this.cache = new Map();
    this.pending = [];
    this.checkedAt = 0;
    this.refreshing = null;
  }

  // ── Used by the site (src/lib/db/live-tables.js) ──

  read(name, fallback) {
    const entry = this.cache.get(name);
    if (entry) return entry.rows;
    // The table has data that this request did not load. Defaults would be wrong
    // here, and a later write would replace real rows, so fail loudly.
    if (this.known.has(name)) throw new Error(`Table ${name} is not loaded for this kind of request`);
    return fallback;
  }

  stamp(name) {
    const entry = this.cache.get(name);
    return entry ? `${entry.stamp}.${entry.edits}` : 'none';
  }

  write(name, rows) {
    if (this.known.has(name) && !this.cache.has(name)) throw new Error(`Table ${name} is not loaded for this kind of request`);
    const before = this.cache.get(name);
    const old = new Map((before?.rows ?? []).map((r) => [keyOf(name, r), r]));
    const positions = new Map(before?.positions ?? []);
    let last = Math.max(0, ...positions.values());
    const kept = new Set();
    for (const row of rows) {
      const key = keyOf(name, row);
      kept.add(key);
      if (!positions.has(key)) positions.set(key, ++last);
      if (old.get(key) === row) continue;
      const json = JSON.stringify(row);
      if (old.has(key) && JSON.stringify(old.get(key)) === json) continue;
      this.pending.push([UPSERT, name, key, positions.get(key), json]);
    }
    for (const key of old.keys()) {
      if (kept.has(key)) continue;
      positions.delete(key);
      this.pending.push([REMOVE, name, key]);
    }
    this.pending.push([BUMP, name]);
    this.cache.set(name, { rows, positions, stamp: before?.stamp ?? 0, edits: (before?.edits ?? 0) + 1 });
  }

  /** +1 for a page, counted inside D1 so simultaneous visits all count. */
  async countView(slug) {
    const [res] = await this.env.DB.batch([
      this.env.DB.prepare(COUNT_VIEW).bind(slug, new Date().toISOString()),
      this.env.DB.prepare(BUMP).bind('page_views'),
    ]);
    return Number(res.results[0]?.views) || 1;
  }

  // ── Used by worker.mjs ──

  /** Bring `names` up to date. Skips the check when the last one is younger than `maxAgeMs`. */
  async refresh(names, maxAgeMs = 0) {
    if (maxAgeMs && Date.now() - this.checkedAt < maxAgeMs && names.every((n) => this.cache.has(n) || !this.known.has(n))) return;
    if (this.refreshing) await this.refreshing.catch(() => {});
    this.refreshing = this.load(names);
    try {
      await this.refreshing;
    } finally {
      this.refreshing = null;
    }
  }

  async load(names) {
    const db = this.env.DB;
    const { results: tables } = await db.prepare('SELECT tbl, stamp FROM cms_tables').all();
    this.known = new Map(tables.map((t) => [t.tbl, t.stamp]));
    const stale = names.filter((n) => this.known.has(n) && this.cache.get(n)?.stamp !== this.known.get(n));
    if (stale.length) {
      const select = db.prepare('SELECT pk, pos, json FROM cms_rows WHERE tbl = ? ORDER BY pos, pk');
      const loaded = await db.batch(stale.map((n) => select.bind(n)));
      stale.forEach((name, i) => {
        const found = loaded[i].results;
        this.cache.set(name, {
          rows: found.map((r) => JSON.parse(r.json)),
          positions: new Map(found.map((r) => [r.pk, r.pos])),
          stamp: this.known.get(name),
          edits: 0,
        });
      });
    }
    this.checkedAt = Date.now();
  }

  refreshAll() {
    return this.refresh(ALL_TABLES);
  }

  /** Save queued writes. On failure the copy in memory is dropped, so nobody sees a change that was not saved. */
  async flush() {
    if (!this.pending.length) return;
    const writes = this.pending;
    this.pending = [];
    try {
      for (let i = 0; i < writes.length; i += 90) {
        await this.env.DB.batch(writes.slice(i, i + 90).map(([sql, ...args]) => this.env.DB.prepare(sql).bind(...args)));
      }
    } catch (err) {
      this.cache.clear();
      this.checkedAt = 0;
      throw err;
    }
  }

  /** Save the counters the middleware collected (src/lib/redirects/live.js). */
  async saveCounters(state) {
    if (!state || (!state.hits.size && !state.notFound.size)) return;
    const hits = [...state.hits];
    const missing = [...state.notFound];
    state.hits.clear();
    state.notFound.clear();
    const now = new Date().toISOString();
    const db = this.env.DB;
    const writes = [
      ...hits.map(([id, n]) => db.prepare(COUNT_HIT).bind(String(id), n, now)),
      ...missing.map(([path, m]) => db.prepare(COUNT_404).bind(path, m.hits, now, m.referrer)),
    ];
    if (missing.length) writes.push(db.prepare(BUMP).bind('not_found_log'));
    for (let i = 0; i < writes.length; i += 90) await db.batch(writes.slice(i, i + 90));
  }

  trimNotFoundLog() {
    return this.env.DB.prepare(TRIM_404).run();
  }
}
