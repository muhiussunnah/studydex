/**
 * Keeps redirects in step with article URLs (called by the posts and
 * Writerify APIs):
 *   - recordSlugChange: a live article's slug was edited: 301 from the old
 *     URL to the new one, and older rules pointing at the old URL now point
 *     straight at the new one (no chains).
 *   - releaseLivePage: an article is live at a URL: an exact rule for that
 *     URL would hide it, so it is switched off.
 */
import { loadRows, newRow, saveRows } from '@/lib/db/tables';
import { normalizeSource } from '@/lib/redirects/rules';
import { invalidateRedirectCache, invalidateSlugCache } from '@/lib/redirects/live';

const today = () => new Date().toISOString().slice(0, 10);

export async function releaseLivePage(slug) {
  if (!slug) return 0;
  const key = normalizeSource(slug, 'exact');
  let count = 0;
  const rows = loadRows('redirects').map((r) => {
    if (r.match_type !== 'exact' || r.source !== key || !r.active) return r;
    count++;
    const note = [r.note, `Switched off ${today()}: a live page now uses this URL`].filter(Boolean).join(' · ');
    return { ...r, active: false, note };
  });
  invalidateSlugCache();
  if (count) {
    saveRows('redirects', rows);
    invalidateRedirectCache();
  }
  return count;
}

export async function recordSlugChange(oldSlug, newSlug) {
  if (!oldSlug || !newSlug) return;
  const oldKey = normalizeSource(oldSlug, 'exact');
  const newKey = normalizeSource(newSlug, 'exact');
  if (oldKey === newKey || oldKey === '/') return;

  const note = `Auto: slug changed to ${newSlug} on ${today()}`;
  const rows = [...loadRows('redirects')];
  const at = rows.findIndex((r) => r.source === oldKey && r.match_type === 'exact');
  if (at === -1) {
    rows.push(newRow('redirects', { source: oldKey, destination: newSlug, type: 301, match_type: 'exact', keep_query: true, note }, rows));
  } else {
    rows[at] = { ...rows[at], destination: newSlug, type: 301, active: true, note };
  }

  // Rules that pointed at the old URL go straight to the new one.
  const next = rows.map((r) => {
    const dest = String(r.destination || '').toLowerCase().replace(/\/+$/, '');
    return [301, 302].includes(Number(r.type)) && dest === oldKey && r.source !== oldKey ? { ...r, destination: newSlug } : r;
  });
  saveRows('redirects', next);
  await releaseLivePage(newSlug);
  invalidateRedirectCache();
}
