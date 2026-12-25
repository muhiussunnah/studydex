import { randomUUID } from 'node:crypto';
import { AD_UNIT_SEED, MENU_SEED, SCRIPT_SEED, SETTINGS_SEED } from '@/lib/cms-seed';
import { loadPosts, savePosts } from './blog-posts';
import { readTable, writeTable } from './store';

/**
 * Table definitions: primary key, id style, column defaults, unique keys and
 * first-run seed rows. `adapter` replaces the plain table (blog_posts mixes
 * the bundled markdown guides with the admin's edits).
 */
const nowIso = () => new Date().toISOString();

const uuidTable = (defaults = {}, extra = {}) => ({ pk: 'id', id: 'uuid', defaults, ...extra });
const intTable = (defaults = {}, extra = {}) => ({ pk: 'id', id: 'int', defaults, ...extra });
const keyTable = (pk, defaults = {}, extra = {}) => ({ pk, id: null, defaults, ...extra });

export const TABLES = {
  blog_posts: intTable(
    {
      excerpt: null, content: '', featured_image: null, featured_image_alt: null, category: null, views: 0,
      read_time: '5 min', status: 'draft', author_name: null, author_role: null, author_image: null,
      author_url: null, author_links: null, meta_title: null, meta_description: null, layout: 'with-sidebar',
      page_type: 'article', custom_css: null, custom_schema: null, scheduled_at: null, published_at: null,
      answer: '', faq: [], widget: null, related: [], volume: 0,
    },
    { unique: [['slug']], adapter: { load: loadPosts, save: savePosts } }
  ),
  page_views: keyTable('slug', { views: 0 }),
  site_settings: keyTable(
    'key',
    { value: null, type: 'text', group_name: 'general', label: null, description: null, sort_order: 0 },
    { seed: () => SETTINGS_SEED }
  ),
  social_links: uuidTable({ bg_color: '#f3f4f6', icon_color: '#4b5563', sort_order: 0, enabled: true }),
  footer_badges: uuidTable({ alt_text: null, width: 120, height: null, sort_order: 0, enabled: true }),
  menu_items: uuidTable({ target: '_self', sort_order: 0, enabled: true }, { seed: () => MENU_SEED }),
  site_scripts: uuidTable({ position: 'head', enabled: true, sort_order: 0 }, { seed: () => SCRIPT_SEED }),
  homepage_blocks: uuidTable({ order_index: 0, data: {}, visible: true }),
  external_links_nofollow: uuidTable({ note: null, enabled: true }, { unique: [['pattern', 'match_type']] }),
  rank_keywords: intTable(
    { position: null, prev_position: null, change: null, volume: null, rank_url: null, checked_at: null },
    { unique: [['keyword']] }
  ),
  indexing_cache: keyTable('url'),
  indexing_cache_bing: keyTable('url'),
  contact_messages: intTable({ name: null, email: null, subject: null, message: null }),
  redirects: intTable(
    { destination: '', type: 301, match_type: 'exact', keep_query: true, note: null, active: true, hits: 0, last_hit_at: null },
    { unique: [['source', 'match_type']] }
  ),
  not_found_log: keyTable('path', { hits: 1, referrer: null }),
  not_found_ignore: keyTable('pattern'),
  ad_units: uuidTable(
    {
      name: 'Ad unit', code: '', placement: 'after_title', width: 300, height: 250, device: 'all',
      pages: 'all', page_filter: null, paragraph: 2, repeat_every: 0, max_per_page: 1, sticky: false,
      loading: 'lazy', active: true, sort_order: 0,
    },
    { seed: () => AD_UNIT_SEED }
  ),
};

export function tableDef(name) {
  const def = TABLES[name];
  if (!def) throw new Error(`Unknown table: ${name}`);
  return def;
}

export function loadRows(name) {
  const def = tableDef(name);
  if (def.adapter) return def.adapter.load();
  return readTable(name, def.seed ? def.seed() : []);
}

export function saveRows(name, rows) {
  const def = tableDef(name);
  if (def.adapter) def.adapter.save(rows);
  else writeTable(name, rows);
}

/** Fill in id, timestamps and column defaults for a new row. */
export function newRow(name, values, rows) {
  const def = tableDef(name);
  const row = { ...def.defaults };
  for (const [k, v] of Object.entries(values)) if (v !== undefined) row[k] = v;
  if (def.id === 'uuid' && row.id == null) row.id = randomUUID();
  if (def.id === 'int' && row.id == null) {
    // Small ids for rows made in the CMS. Bundled guides use hash ids far above them.
    const top = rows.reduce((max, r) => (Number(r.id) < 1000000 && Number(r.id) > max ? Number(r.id) : max), 0);
    row.id = top + 1;
  }
  const stamp = nowIso();
  if (row.created_at == null) row.created_at = stamp;
  if (row.updated_at == null) row.updated_at = stamp;
  return row;
}

/** Column list a unique violation would name, or null. */
export function uniqueViolation(name, row, rows, ignorePk) {
  const def = tableDef(name);
  const checks = [[def.pk], ...(def.unique || [])];
  for (const cols of checks) {
    const clash = rows.some(
      (r) =>
        r !== row &&
        (ignorePk === undefined || r[def.pk] !== ignorePk) &&
        cols.every((c) => String(r[c] ?? '').toLowerCase() === String(row[c] ?? '').toLowerCase())
    );
    if (clash) return cols;
  }
  return null;
}
