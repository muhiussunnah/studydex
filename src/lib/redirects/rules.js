/**
 * Redirect rules: normalising, matching and validation. Pure functions,
 * shared by the request proxy (src/proxy.js), the admin API, the sitemap
 * and the admin "Test URL" tool, so they all agree on what matches.
 *
 * Match types:
 *   exact  — the path, ignoring case and a trailing slash ("/home" = "/Home/")
 *   prefix — the path itself or anything below it ("/author" → "/author/x/y")
 *   regex  — JavaScript regex tested against the path (case-insensitive);
 *            "$1"… in the destination are replaced with the groups
 */

export const REDIRECT_TYPES = [301, 302, 410];
export const MATCH_TYPES = ['exact', 'prefix', 'regex'];

// Pages that exist besides the articles (keep in sync with src/app).
export const SITE_PAGES = [
  '/', '/about', '/app', '/app/login', '/blog', '/contact', '/faq', '/features', '/gallery', '/indexnow-key', '/legal/privacy',
  '/legal/terms', '/llms.txt', '/login', '/manifest.webmanifest', '/pricing', '/robots.txt', '/sitemap.xml', '/study-guides',
];

// Never redirected (and never valid as a source): the admin, the APIs,
// Next.js internals and the login page — a bad rule must not lock anyone out.
const PROTECTED_PREFIXES = ['/admin', '/api', '/_next', '/login'];

/** Path from a path or full URL: leading "/", no query/hash, decoded. */
export function pathOf(input) {
  let s = String(input || '').trim();
  s = s.replace(/^https?:\/\/[^/]+/i, '');
  s = s.split('#')[0].split('?')[0];
  if (!s.startsWith('/')) s = '/' + s;
  try {
    s = decodeURI(s);
  } catch {
    // keep the raw form if it is not valid percent-encoding
  }
  return s.replace(/\/{2,}/g, '/');
}

/** Comparison key: lowercase, no trailing slash (except "/"). */
export function pathKey(input) {
  const p = pathOf(input).toLowerCase();
  return p.length > 1 ? p.replace(/\/+$/, '') || '/' : p;
}

export function isProtectedPath(path) {
  const key = pathKey(path);
  return PROTECTED_PREFIXES.some((p) => key === p || key.startsWith(p + '/'));
}

/** Stored form of a source for its match type. */
export function normalizeSource(source, matchType) {
  if (matchType === 'regex') return String(source || '').trim();
  let key = pathKey(source);
  if (matchType === 'prefix') key = key.replace(/\/\*+$/, '').replace(/\*+$/, '') || '/';
  return key.length > 1 ? key.replace(/\/+$/, '') : key;
}

/** How the admin shows a source: prefixes as "/author/*". */
export function displaySource(rule) {
  if (rule.match_type === 'prefix') return `${rule.source === '/' ? '' : rule.source}/*`;
  return rule.source;
}

function compileRegex(source) {
  try {
    return new RegExp(source, 'i');
  } catch {
    return null;
  }
}

/** Active rows → lookup structure used by matchRedirect(). */
export function compileRules(rows) {
  const exact = new Map();
  const prefix = [];
  const regex = [];
  for (const r of rows || []) {
    if (!r || r.active === false) continue;
    const rule = {
      id: r.id,
      source: r.source,
      destination: r.destination || '',
      type: Number(r.type) || 301,
      matchType: r.match_type,
      keepQuery: r.keep_query !== false,
    };
    if (rule.matchType === 'exact') exact.set(pathKey(rule.source), rule);
    else if (rule.matchType === 'prefix') prefix.push(rule);
    else if (rule.matchType === 'regex') {
      const re = compileRegex(rule.source);
      if (re) regex.push({ ...rule, re });
    }
  }
  // Most specific prefix first.
  prefix.sort((a, b) => b.source.length - a.source.length);
  return { exact, prefix, regex, count: exact.size + prefix.length + regex.length };
}

/** First matching rule for a path (exact → longest prefix → regex), or null. */
export function matchRedirect(compiled, pathname) {
  if (!compiled || !compiled.count || isProtectedPath(pathname)) return null;
  const key = pathKey(pathname);

  const hit = compiled.exact.get(key);
  if (hit) return { rule: hit, groups: [] };

  for (const rule of compiled.prefix) {
    const p = rule.source.toLowerCase();
    if (p === '/' || key === p || key.startsWith(p + '/')) return { rule, groups: [] };
  }

  const path = pathOf(pathname);
  const plain = path.length > 1 ? path.replace(/\/+$/, '') : path;
  for (const rule of compiled.regex) {
    const m = rule.re.exec(plain);
    if (m) return { rule, groups: m.slice(1) };
  }
  return null;
}

/**
 * Where a matched request goes. `requestUrl` is the full incoming URL; the
 * result is absolute. Query strings are kept unless the rule says not to
 * (the destination's own parameters win on conflicts).
 */
export function buildDestination(match, requestUrl) {
  const { rule, groups } = match;
  const incoming = new URL(requestUrl);
  let dest = rule.destination || '/';
  if (groups.length) dest = dest.replace(/\$(\d)/g, (_, i) => groups[Number(i) - 1] ?? '');
  const url = new URL(dest, incoming.origin);
  if (rule.keepQuery) {
    for (const [k, v] of incoming.searchParams) if (!url.searchParams.has(k)) url.searchParams.append(k, v);
  }
  return url;
}

const isFullUrl = (s) => /^https?:\/\//i.test(s);

/**
 * Check one rule from the admin form. Returns { value, errors } where value
 * is the normalised row (source, destination, type, match_type, keep_query,
 * note, active). `siteOrigin` decides whether a full destination URL is
 * on this site.
 */
export function validateRule(input, siteOrigin) {
  const errors = [];
  const type = Number(input.type ?? 301);
  const matchType = MATCH_TYPES.includes(input.match_type) ? input.match_type : 'exact';
  if (!REDIRECT_TYPES.includes(type)) errors.push('Type must be 301, 302 or 410.');

  const rawSource = String(input.source || '').trim();
  if (!rawSource) errors.push('Source is required.');

  let source = '';
  if (rawSource) {
    if (matchType === 'regex') {
      source = rawSource;
      if (source.length > 300) errors.push('The regex is too long (max 300 characters).');
      const re = compileRegex(source);
      if (!re) errors.push('The regex is not valid.');
      else if (re.test('/') || re.test('/study-guides') || re.test('/zz-studydex-probe-404')) {
        errors.push('This regex would catch the homepage or ordinary pages. Make it more specific.');
      } else if (PROTECTED_PREFIXES.some((p) => re.test(p) || re.test(p + '/x'))) {
        errors.push('Rules cannot touch /admin, /api, /_next or /login.');
      }
    } else {
      // Same-site full URLs are fine as sources; other hosts are not.
      if (isFullUrl(rawSource) && siteOrigin && new URL(rawSource).host.replace(/^www\./, '') !== new URL(siteOrigin).host.replace(/^www\./, '')) {
        errors.push('The source must be a path on this site, e.g. /old-page.');
      }
      source = normalizeSource(rawSource, matchType);
      if (source === '/') errors.push(matchType === 'prefix' ? 'A prefix of "/" would redirect the whole site.' : 'The homepage cannot be redirected.');
      else if (isProtectedPath(source)) errors.push('Rules cannot touch /admin, /api, /_next or /login.');
    }
  }

  let destination = String(input.destination || '').trim();
  if (type === 410) {
    destination = '';
  } else if (!destination) {
    errors.push('Destination is required for 301 and 302 redirects.');
  } else if (isFullUrl(destination)) {
    try {
      const u = new URL(destination);
      // Same site: store as a path so it keeps working on any domain alias.
      if (siteOrigin && u.host.replace(/^www\./, '') === new URL(siteOrigin).host.replace(/^www\./, '')) {
        destination = (u.pathname || '/') + u.search + u.hash;
      }
    } catch {
      errors.push('The destination URL is not valid.');
    }
  } else {
    destination = destination.startsWith('/') ? destination : '/' + destination;
  }

  // A rule pointing at itself would loop forever.
  if (source && destination && !isFullUrl(destination) && matchType !== 'regex') {
    const destKey = pathKey(destination);
    if (destKey === pathKey(source)) errors.push('Source and destination are the same, the redirect would loop.');
    else if (matchType === 'prefix' && destKey.startsWith(source.toLowerCase() + '/')) {
      errors.push('The destination is inside the prefix, the redirect would loop.');
    }
  }

  const note = String(input.note || '').trim().slice(0, 500) || null;
  return {
    errors,
    value: {
      source,
      destination,
      type,
      match_type: matchType,
      keep_query: input.keep_query !== false,
      note,
      active: input.active !== false,
    },
  };
}

/**
 * Follow a destination through the other rules: where does a visitor
 * really end up? Returns { final, hops, loop } (final = path or URL).
 */
export function resolveChain(compiled, destination, origin = 'https://studydex.io', maxHops = 10) {
  const hops = [];
  let current = destination;
  const seen = new Set();
  for (let i = 0; i < maxHops; i++) {
    if (!current || isFullUrl(current) && new URL(current).origin !== origin) break;
    const path = isFullUrl(current) ? new URL(current).pathname : current.split('?')[0];
    const key = pathKey(path);
    if (seen.has(key)) return { final: current, hops, loop: true };
    seen.add(key);
    const m = matchRedirect(compiled, path);
    if (!m) break;
    hops.push(m.rule);
    if (m.rule.type === 410) return { final: null, hops, loop: false, gone: true };
    current = buildDestination(m, new URL(path, origin).href).pathname;
  }
  return { final: current, hops, loop: false };
}

// First path segments that only vulnerability scanners ask for: CMS and
// server admin panels, framework debug tools, Docker/Jira/cPanel APIs …
const JUNK_SEGMENTS = new Set([
  'wordpress', 'xmlrpc', 'cgi-bin', 'phpmyadmin', 'pma', 'myadmin', 'mysql', 'vendor', 'boaform', 'actuator',
  'owa', 'ecp', 'autodiscover', 'hnap1', 'cdn-cgi', '@vite', '@fs', '@id', '_ignition', 'telescope', 'horizon',
  'v1', 'v2', '_catalog', 'server-status', 'server-info', 'cpanel', 'whm', 'webmail', 'jira', 'secure', 'rest',
  'plugins', 'confluence', 'jenkins', 'manager', 'solr', 'druid', 'nacos', 'geoserver', 'graphql', 'graphiql',
  'swagger', 'swagger-ui', 'api-docs', 'remote', 'global-protect', 'dana-na', 'sslvpn', 'administrator', 'bitrix',
  'typo3', 'umbraco', 'magento', 'joomla', 'owncloud', 'nextcloud', 'zabbix', 'grafana', 'kibana', 'elmah',
  'containers', 'metrics', 'debug', 'console', 'shell', 'webdav', 'sites', 's', 'hudson', 'adminer', 'laravel',
  'storage', 'node_modules', 'bower_components', 'aws', 'cgi', 'scripts', 'fckeditor', 'ckeditor', 'tinymce',
  'exec', 'nodesync',
]);
const JUNK_EXTENSIONS =
  /\.(php\d?|phtml|asp|aspx|axd|ashx|asmx|jsp|jspx|do|action|cgi|pl|py|rb|env|ini|sql|bak|backup|old|orig|save|swp|zip|gz|tgz|tar|rar|7z|log|yml|yaml|cfg|conf|config|ds_store|git|svn|htaccess|htpasswd|db|sqlite|mdb|war|jar|sh|bat|exe|dll|key|pem|crt)$/;

/**
 * Is a path a known junk/bot probe (not worth logging as a 404)? Real
 * StudyDex URLs never use these segments, so they never collide.
 */
export function isJunkPath(path) {
  const p = String(path || '').toLowerCase();
  if (p.length > 300) return true;
  const first = p.split('/')[1] || '';
  if (
    JUNK_SEGMENTS.has(first) ||
    first.startsWith('wp-') ||
    first.startsWith('cpsess') ||
    first.startsWith('.') ||
    first.startsWith('___') || // cPanel proxy probes: /___proxy_subdomain_cpanel …
    first.includes('cpanel')
  ) {
    return true;
  }
  if (JUNK_EXTENSIONS.test(p)) return true;
  return /\/\.|%00|\.\.|\/etc\/passwd|<script|%3cscript|union(%20|\s)+select/.test(p);
}

/**
 * Ignore-list patterns from the 404 log: "/exact/path", "/folder/*" (the
 * folder and everything under it) or "/prefix*" (anything starting so).
 */
export function normalizeIgnorePattern(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (raw.endsWith('/*')) {
    const base = pathKey(raw.slice(0, -2));
    return base === '/' ? '' : `${base}/*`;
  }
  if (raw.endsWith('*')) {
    const base = pathKey(raw.slice(0, -1));
    return base === '/' ? '' : `${base}*`;
  }
  const key = pathKey(raw);
  return key === '/' ? '' : key;
}

export function matchesIgnore(path, patterns) {
  if (!patterns?.length) return false;
  const key = pathKey(path);
  return patterns.some((pat) => {
    if (pat.endsWith('/*')) {
      const base = pat.slice(0, -2);
      return key === base || key.startsWith(base + '/');
    }
    if (pat.endsWith('*')) return key.startsWith(pat.slice(0, -1));
    return key === pat;
  });
}
