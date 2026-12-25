import { cloud } from './live-tables';
import { loadRows, saveRows } from './tables';
import { createQueryClient } from './query-builder';
import { storage } from './storage';

/** The CMS tables are always available: D1 on the live site, files on a developer's machine. */
export const hasDatabase = () => true;

const RPC = {
  // Views live in page_views only: writing them onto blog_posts would copy
  // every viewed bundled guide into the admin's edit list.
  increment_page_view({ p_slug: slug }) {
    if (cloud()) return cloud().countView(slug);
    const rows = [...loadRows('page_views')];
    const at = rows.findIndex((r) => r.slug === slug);
    const stamp = new Date().toISOString();
    const views = (at === -1 ? 0 : Number(rows[at].views) || 0) + 1;
    if (at === -1) rows.push({ slug, views, updated_at: stamp });
    else rows[at] = { ...rows[at], views, updated_at: stamp };
    saveRows('page_views', rows);
    return views;
  },
};

async function rpc(fn, args = {}) {
  try {
    if (!RPC[fn]) throw new Error(`Unknown function: ${fn}`);
    return { data: await RPC[fn](args), error: null };
  } catch (err) {
    return { data: null, error: { message: err?.message || String(err) } };
  }
}

/**
 * The CMS query client. Server-only: call it from Route Handlers and Server
 * Components after authorising the caller where needed.
 *
 *   const db = getDb();
 *   const { data, error } = await db.from('menu_items').select('*').eq('enabled', true);
 */
export function getDb() {
  return createQueryClient(storage, rpc);
}
