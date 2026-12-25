import { footerNav, mainNav } from '@/config/nav';
import { site } from '@/config/site';

/**
 * First-run content of the CMS tables: the menus, footer text and ad units the
 * site already had before the admin panel existed. Used until the admin saves
 * that table for the first time.
 */
const SEED_DATE = '2026-11-01T00:00:00.000Z';

export const FOOTER_COLUMNS = [
  { location: 'footer_product', title: 'Product', settingKey: 'footer_product_heading' },
  { location: 'footer_company', title: 'Company', settingKey: 'footer_company_heading' },
  { location: 'footer_resources', title: 'Resources', settingKey: 'footer_resources_heading' },
  { location: 'footer_legal', title: 'Legal', settingKey: 'footer_legal_heading' },
];

const menuItem = (location, label, url, i) => ({
  id: `seed-${location}-${i + 1}`,
  location,
  label,
  url,
  target: '_self',
  sort_order: i + 1,
  enabled: true,
  created_at: SEED_DATE,
  updated_at: SEED_DATE,
});

export const MENU_SEED = [
  ...mainNav.map((m, i) => menuItem('header', m.label, m.href, i)),
  ...FOOTER_COLUMNS.flatMap(({ location, title }) => {
    const group = footerNav.find((g) => g.title === title);
    return (group?.items ?? []).map((m, i) => menuItem(location, m.label, m.href, i));
  }),
];

/** Header scripts (/admin/header-scripts). The data-key is public: it is in every page's HTML. */
export const SCRIPT_SEED = [
  {
    id: 'seed-ahrefs-analytics',
    name: 'Ahrefs Web Analytics',
    code: '<script src="https://analytics.ahrefs.com/analytics.js" data-key="pCehX1rQ+I7AQi476AS/xA" async></script>',
    position: 'head',
    enabled: true,
    sort_order: 0,
    created_at: SEED_DATE,
    updated_at: SEED_DATE,
  },
];

const setting = (key, value, group_name, label, type = 'text', description = null, sort_order = 0) => ({
  key,
  value,
  type,
  group_name,
  label,
  description,
  sort_order,
  updated_at: SEED_DATE,
});

export const SETTINGS_SEED = [
  setting('footer_description', `${site.brand.tagline} ${site.brand.description}`, 'brand', 'Footer description', 'textarea', null, 1),
  setting('contact_email', site.contact.email, 'brand', 'Contact email', 'email', null, 2),
  ...FOOTER_COLUMNS.map((c, i) => setting(c.settingKey, c.title, 'columns', `${c.title} column heading`, 'text', null, i + 1)),
  setting('copyright_text', '© {year} StudyDex. All rights reserved.', 'bottom', 'Copyright text', 'text', '{year} is replaced with the current year.', 1),
  setting('footer_tagline', 'Built independently. Not affiliated with Quizlet or any other study platform.', 'bottom', 'Bottom-right tagline', 'text', null, 2),
  setting('global_custom_css', '', 'styling', 'Global Custom CSS', 'textarea', "Injected into every page's <head> after the site stylesheet, so these rules win.", 1),
  setting('theme_accent', '', 'theme', 'Accent color', 'text', 'Brand color for buttons, links and highlights. Empty = default.', 1),
  setting('theme_accent_hover', '', 'theme', 'Accent hover color', 'text', 'Darker accent for hover states. Empty = default.', 2),
  setting('theme_mint', '', 'theme', 'Link color', 'text', 'Text links in articles (light mode). Empty = default.', 3),
  setting('theme_bg', '', 'theme', 'Page background', 'text', 'Light-mode page background. Empty = default.', 4),
  setting('theme_text', '', 'theme', 'Text color', 'text', 'Light-mode text color. Empty = default.', 5),
  setting('homepage_text', '', 'homepage', 'Homepage text', 'textarea', 'Managed in Homepage.', 1),
  setting('ads_enabled', 'true', 'ads', 'All ads sitewide', 'boolean', 'Master switch for every ad unit.', 1),
];

const banner = (key, width, height) =>
  `<script>\n  atOptions = { 'key': '${key}', 'format': 'iframe', 'height': ${height}, 'width': ${width}, 'params': {} };\n</script>\n<script src="https://bauval.org/22/${key}"></script>`;

const adUnit = (id, name, values, sort_order) => ({
  id,
  name,
  device: 'all',
  pages: 'all',
  page_filter: null,
  paragraph: 2,
  repeat_every: 0,
  max_per_page: 1,
  sticky: false,
  loading: 'lazy',
  active: true,
  sort_order,
  created_at: SEED_DATE,
  updated_at: SEED_DATE,
  ...values,
});

export const AD_UNIT_SEED = [
  adUnit(
    'seed-social-bar',
    'Social Bar — Sitewide',
    {
      placement: 'sitewide_script',
      code: '<script src="https://bauval.org/14/c208676dab69bb753a7e20d6af895a65"></script>',
      width: 0,
      height: 0,
      loading: 'eager',
    },
    1
  ),
  adUnit(
    'seed-leaderboard',
    'Leaderboard 728×90 — Under title',
    {
      placement: 'after_title',
      code: banner('24f226e772aafe886f38ca21f353aa81', 728, 90),
      width: 728,
      height: 90,
      device: 'desktop',
      pages: 'guides',
      loading: 'lazy',
    },
    2
  ),
  adUnit(
    'seed-rectangle',
    'Rectangle 300×250 — Under title',
    {
      placement: 'after_title',
      code: banner('2ee9b729d08eb10075fd20237d3ebbc3', 300, 250),
      width: 300,
      height: 250,
      device: 'mobile',
      pages: 'guides',
      loading: 'lazy',
    },
    3
  ),
];
