/**
 * Admin-managed menus for the header and footer (table menu_items).
 *
 * Locations:
 *   header → main navigation
 *   footer_product, footer_company, footer_resources, footer_legal → the footer columns
 *
 * Returns the seed menus when the table is empty or unreachable,
 * so the site never loses its navigation.
 */
import { cache } from 'react';
import { cachedRead } from '@/lib/db/cached';

import { MENU_SEED } from '@/lib/cms-seed';

const groupMenus = (rows) => ({
  header: rows.filter((m) => m.location === 'header'),
  footer_product: rows.filter((m) => m.location === 'footer_product'),
  footer_company: rows.filter((m) => m.location === 'footer_company'),
  footer_resources: rows.filter((m) => m.location === 'footer_resources'),
  footer_legal: rows.filter((m) => m.location === 'footer_legal'),
});

const loadMenus = cachedRead(
  async (db) => {
    const { data, error } = await db
      .from('menu_items')
      .select('id, location, label, url, target, sort_order')
      .eq('enabled', true)
      .order('sort_order', { ascending: true });
    if (error) throw new Error(error.message);
    return data ?? [];
  },
  ['menus'],
  { tags: ['menus'] }
);

export const getMenus = cache(async function getMenus() {
  const data = await loadMenus();
  return groupMenus(data && data.length ? data : MENU_SEED);
});
