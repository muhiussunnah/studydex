/**
 * Adify placements, devices and page rules. Client-safe: the admin form and the
 * public renderer both read this file.
 */
export const AD_PLACEMENTS = [
  {
    id: 'sitewide_script',
    label: 'Sitewide script',
    hint: 'Runs once on every page, outside a frame. For Adsterra Social Bar. Never use it for Popunder codes.',
    framed: false,
  },
  { id: 'header_strip', label: 'Header strip', hint: 'Under the top menu, on every matching page.', framed: true },
  { id: 'after_title', label: 'Under the title', hint: 'Right below the article title. The best spot for impressions.', framed: true },
  {
    id: 'in_content',
    label: 'In-content (after paragraph)',
    hint: 'Inside the article, after a paragraph you choose. It can repeat further down.',
    framed: true,
  },
  { id: 'end_of_article', label: 'End of article', hint: 'After the article text.', framed: true },
  { id: 'sidebar', label: 'Sidebar', hint: 'Beside the article on wide screens (1280 px and up).', framed: true },
  { id: 'footer_strip', label: 'Footer strip', hint: 'Above the footer, on every matching page.', framed: true },
  { id: 'sticky_bottom', label: 'Sticky bottom bar', hint: 'Stays at the bottom of the screen. Visitors can close it.', framed: true },
];

export const AD_DEVICES = [
  { id: 'all', label: 'All devices' },
  { id: 'desktop', label: 'Desktop only' },
  { id: 'mobile', label: 'Mobile only' },
];

export const AD_PAGES = [
  { id: 'all', label: 'All pages' },
  { id: 'articles', label: 'Study guides and blog posts' },
  { id: 'guides', label: 'Study guides only' },
  { id: 'blog', label: 'Blog posts only' },
  { id: 'home', label: 'Homepage only' },
  { id: 'custom', label: 'Only these paths' },
];

export const placementLabel = (id) => AD_PLACEMENTS.find((p) => p.id === id)?.label || id;
export const pagesLabel = (id) => AD_PAGES.find((p) => p.id === id)?.label || id;

const GUIDE_PAGE = /^\/study-guides\/[^/]+\/[^/]+/;
const BLOG_PAGE = /^\/blog\/[^/]+/;
const NEVER = /^\/(admin|login|app|api)(\/|$)/;

/** Does a unit run on this path? Ads never run on admin, login or app pages. */
export function unitMatchesPath(unit, path) {
  const p = String(path || '/');
  if (NEVER.test(p)) return false;
  switch (unit.pages) {
    case 'articles':
      return GUIDE_PAGE.test(p) || BLOG_PAGE.test(p);
    case 'guides':
      return GUIDE_PAGE.test(p);
    case 'blog':
      return BLOG_PAGE.test(p);
    case 'home':
      return p === '/';
    case 'custom':
      return String(unit.page_filter || '')
        .split(/[\s,]+/)
        .map((x) => x.trim())
        .filter(Boolean)
        .some((rule) => (rule.endsWith('*') ? p.startsWith(rule.slice(0, -1)) : p === rule));
    default:
      return true;
  }
}

/** Class that shows a framed unit only on its device. display:none keeps a lazy iframe from loading. */
export const deviceClass = (device) => (device === 'desktop' ? 'sd-ad--desktop' : device === 'mobile' ? 'sd-ad--mobile' : '');
