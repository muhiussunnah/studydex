import { marked } from 'marked';
import { DEFAULT_AUTHOR_NAME, DEFAULT_AUTHOR_ROLE } from '@/lib/site';
import { loadBundledGuides } from '@/lib/guides-bundled';
import { autoExcerpt, readTime } from '@/lib/content-helpers';
import { readTable, tableStamp, writeTable } from './store';

/**
 * The blog_posts table as the admin sees it: every markdown guide bundled with
 * the deploy, with the admin's edits layered on top.
 *
 * Only what the admin changed is stored (cms-data/blog_posts_overlay.json):
 * edited and new rows in full, deleted guides as { id, _deleted: true }. So the
 * repo's markdown stays the source for untouched guides, and new guides in a
 * future deploy appear on their own. Untouched rows keep their object identity
 * through the query builder, which is how savePosts() tells them apart.
 */
export const OVERLAY_TABLE = 'blog_posts_overlay';

function state() {
  if (!globalThis.__sdPosts) globalThis.__sdPosts = { base: null, rows: null, stamp: null };
  return globalThis.__sdPosts;
}

function guideToRow(g) {
  const now = Date.now();
  const when = g.publishAt || `${g.updated}T00:00:00.000Z`;
  const scheduled = !!g.publishAt && Date.parse(g.publishAt) > now;
  const content = marked.parse(g.body, { async: false, gfm: true, breaks: false });
  return {
    id: g.id,
    title: g.title,
    slug: `/study-guides/${g.subject}/${g.slug}`,
    excerpt: autoExcerpt(g.answer),
    content,
    answer: g.answer,
    faq: g.faq,
    widget: g.widget ?? null,
    related: g.related,
    volume: g.volume,
    featured_image: null,
    featured_image_alt: null,
    category: g.subjectLabel,
    views: 0,
    read_time: readTime(content),
    status: scheduled ? 'scheduled' : 'published',
    author_name: DEFAULT_AUTHOR_NAME,
    author_role: DEFAULT_AUTHOR_ROLE,
    author_image: null,
    author_url: null,
    author_links: null,
    meta_title: null,
    meta_description: null,
    layout: 'with-sidebar',
    page_type: 'article',
    custom_css: null,
    custom_schema: null,
    scheduled_at: scheduled ? g.publishAt : null,
    published_at: scheduled ? null : when,
    created_at: when,
    updated_at: `${g.updated}T00:00:00.000Z`,
  };
}

function baseRows() {
  const s = state();
  if (!s.base) s.base = new Map(loadBundledGuides().map((g) => [g.id, guideToRow(g)]));
  return s.base;
}

export function loadPosts() {
  const s = state();
  const stamp = tableStamp(OVERLAY_TABLE);
  if (s.rows && s.stamp === stamp) return s.rows;
  const overlay = readTable(OVERLAY_TABLE, []);
  const base = baseRows();
  const changed = new Map(overlay.map((r) => [r.id, r]));
  const rows = [];
  for (const [id, row] of base) {
    const edit = changed.get(id);
    if (!edit) rows.push(row);
    else if (!edit._deleted) rows.push(edit);
  }
  for (const r of overlay) if (!base.has(r.id) && !r._deleted) rows.push(r);
  s.rows = rows;
  s.stamp = stamp;
  return rows;
}

export function savePosts(rows) {
  const base = baseRows();
  const ids = new Set(rows.map((r) => r.id));
  const overlay = rows.filter((r) => base.get(r.id) !== r);
  for (const id of base.keys()) if (!ids.has(id)) overlay.push({ id, _deleted: true });
  writeTable(OVERLAY_TABLE, overlay);
  const s = state();
  s.rows = rows;
  s.stamp = tableStamp(OVERLAY_TABLE);
}
