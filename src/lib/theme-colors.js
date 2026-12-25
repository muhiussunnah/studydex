/**
 * Builds the <style> block that applies the admin's Theme Colors (/admin/theme)
 * on top of the defaults in globals.css. Empty values keep the default.
 *
 * Accent and hover apply to both light and dark mode. Link, background and text
 * are light-mode colors: applying them in dark mode would make text unreadable.
 */

export const THEME_KEYS = ['theme_accent', 'theme_accent_hover', 'theme_mint', 'theme_bg', 'theme_text'];

/** "#ff8faf" / "#f8a" / "rgb(255, 143, 175)" -> "255 143 175", or null. */
export function toRgbChannels(value) {
  const v = (value || '').trim();
  let m = v.match(/^#([0-9a-f]{3})$/i);
  if (m) {
    const [r, g, b] = m[1].split('').map((c) => parseInt(c + c, 16));
    return `${r} ${g} ${b}`;
  }
  m = v.match(/^#([0-9a-f]{6})$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  }
  m = v.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/i);
  if (m) return `${m[1]} ${m[2]} ${m[3]}`;
  return null;
}

/** Strip anything that could close the <style> tag. */
function sanitize(value) {
  return value.replace(/<\/?style[^>]*>/gi, '').replace(/<script/gi, '').replace(/[{};<>]/g, '');
}

export function buildThemeCSS(settings) {
  if (!settings) return '';
  const val = (k) => (typeof settings[k] === 'string' ? settings[k].trim() : '');
  const both = [];
  const light = [];

  const accent = val('theme_accent');
  if (toRgbChannels(accent)) both.push(`--accent:${sanitize(accent)};`);

  const hover = val('theme_accent_hover');
  if (toRgbChannels(hover)) both.push(`--accent-hover:${sanitize(hover)};`);

  const link = val('theme_mint');
  if (toRgbChannels(link)) light.push(`--link:${sanitize(link)};`);

  const text = val('theme_text');
  if (text) light.push(`--foreground:${sanitize(text)};`);

  const bg = val('theme_bg');
  const isGradient = /gradient\(/i.test(bg);
  if (bg && !isGradient) light.push(`--background:${sanitize(bg)};`);

  let css = '';
  if (both.length) css += `:root,.dark{${both.join('')}}\n`;
  if (light.length) css += `html:not(.dark){${light.join('')}}\n`;
  if (bg && isGradient) css += `html:not(.dark) body{background:${sanitize(bg)};}\n`;
  return css;
}
