import { loadRows } from '@/lib/db/tables';
import { deviceClass, unitMatchesPath } from '@/lib/ad-placements';

/**
 * Server side of Adify (/admin/adify). Every framed unit is its own document at
 * /ads/u/<id>: the tag runs in a same-origin frame without the site's CSP, so
 * Adsterra's creative can count the impression, and the sandbox has no
 * allow-top-navigation, so an ad can never redirect the page.
 */
const SANDBOX = 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox';

const attr = (v) => String(v ?? '').replace(/[&"<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[c]);

export function adsEnabled() {
  const row = loadRows('site_settings').find((s) => s.key === 'ads_enabled');
  return row?.value !== 'false';
}

/** Active units, in the admin's order. Empty when the master switch is off. */
export function activeUnits() {
  if (!adsEnabled()) return [];
  return loadRows('ad_units')
    .filter((u) => u.active !== false && String(u.code || '').trim())
    .sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0));
}

export function unitsFor(placement, path) {
  return activeUnits().filter((u) => u.placement === placement && unitMatchesPath(u, path));
}

/** The frame for one unit, as HTML (also used inside article bodies). */
export function adFrameHtml(unit) {
  const width = Number(unit.width) || 300;
  const height = Number(unit.height) || 250;
  // A device-only unit is hidden with CSS on the other device: only a lazy frame stays unloaded there.
  const loading = unit.loading === 'eager' && unit.device === 'all' ? 'eager' : 'lazy';
  return (
    `<div class="sd-ad ${deviceClass(unit.device)}">` +
    `<iframe title="Advertisement" src="/ads/u/${attr(unit.id)}" width="${width}" height="${height}" loading="${loading}" ` +
    `referrerpolicy="no-referrer-when-downgrade" sandbox="${SANDBOX}" scrolling="no"></iframe></div>`
  );
}

/** Positions right after each top-level </p>, skipping paragraphs inside lists, tables and quotes. */
function paragraphEnds(html) {
  const ends = [];
  const token = /<(\/?)(blockquote|table|ul|ol|details|figure|aside)\b[^>]*>|<\/p>/gi;
  let depth = 0;
  let m;
  while ((m = token.exec(html))) {
    if (m[2]) depth = Math.max(0, depth + (m[1] ? -1 : 1));
    else if (depth === 0) ends.push(m.index + m[0].length);
  }
  return ends;
}

/**
 * Insert in-content units after their paragraphs. A short article just gets the
 * units that fit: the article text itself is never cut or reordered.
 */
export function injectInContentAds(html, units) {
  if (!units.length || !html) return html;
  const ends = paragraphEnds(html);
  const inserts = new Map();
  for (const unit of units) {
    const first = Math.max(1, Number(unit.paragraph) || 2);
    const every = Math.max(0, Number(unit.repeat_every) || 0);
    const max = Math.max(1, Number(unit.max_per_page) || 1);
    for (let n = 0, para = first; n < max && para <= ends.length; n++) {
      const pos = ends[para - 1];
      inserts.set(pos, (inserts.get(pos) || '') + adFrameHtml(unit));
      if (!every) break;
      para += every;
    }
  }
  let out = '';
  let last = 0;
  for (const pos of [...inserts.keys()].sort((a, b) => a - b)) {
    out += html.slice(last, pos) + inserts.get(pos);
    last = pos;
  }
  return out + html.slice(last);
}
