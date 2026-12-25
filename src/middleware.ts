import { NextResponse, type NextRequest } from "next/server";
import {
  buildDestination,
  isJunkPath,
  matchesIgnore,
  matchRedirect,
  SITE_PAGES,
} from "@/lib/redirects/rules";
import {
  countNotFound,
  countRedirectHit,
  getIgnorePatterns,
  getLiveSlugs,
  getRedirectRules,
  isWaitingGuide,
} from "@/lib/redirects/live";
import gonePaths from "@/config/gone-paths.json";

/**
 * Runs before every HTML request (Edge runtime; the CMS tables come from src/lib/db/live-tables.js):
 *   1. Redirect Manager rules (/admin/redirects): real 301 / 302 / 410.
 *   2. Guides whose publish time has not come: an uncached 404 (see isWaitingGuide).
 *   3. 404 log: unknown paths are counted for /admin/redirects -> 404 log.
 *   4. Security headers + CSP.
 * Static assets and the ad frames (/ads/*) are excluded by the matcher.
 */

const KNOWN_PATHS = new Set<string>(SITE_PAGES);
/** Pages removed on purpose (off-topic or no traffic): answer 410 Gone so search engines drop them fast. */
const GONE_PATHS = new Set<string>(gonePaths as string[]);
const KNOWN_PREFIXES = ["/admin", "/api", "/uploads", "/_next", "/og", "/blog", "/study-guides", "/app"];

const GONE_HTML =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page removed</title></head><body style="font-family:system-ui;text-align:center;padding:4rem 1rem"><h1>This page has been removed.</h1><p><a href="/">Back to StudyDex</a></p></body></html>';

const NOT_FOUND_HTML =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found</title></head><body style="font-family:system-ui;text-align:center;padding:4rem 1rem"><h1>This page does not exist.</h1><p><a href="/study-guides">Browse the study guides</a></p></body></html>';

const isPrefetch = (request: NextRequest) =>
  !!request.headers.get("next-router-prefetch") ||
  request.headers.get("purpose") === "prefetch" ||
  (request.headers.get("sec-purpose") ?? "").includes("prefetch");

async function logIfNotFound(request: NextRequest, pathname: string) {
  let path = pathname;
  try {
    path = decodeURI(pathname);
  } catch {
    // keep the encoded form
  }
  const key = path.toLowerCase().replace(/\/+$/, "") || "/";
  if (KNOWN_PATHS.has(key) || isJunkPath(key)) return;
  const slugs = await getLiveSlugs();
  if (!slugs) return; // page list unknown: don't guess
  if (slugs.has(key)) return;
  const known = KNOWN_PREFIXES.some((p) => key === p || key.startsWith(`${p}/`));
  // Under /blog and /study-guides only real articles exist, so a miss there is a real 404.
  if (known && !key.startsWith("/blog/") && !key.startsWith("/study-guides/")) return;
  if (matchesIgnore(key, await getIgnorePatterns())) return;
  countNotFound(path, request.headers.get("referer"));
}

function withSecurityHeaders(response: NextResponse) {
  const isDev = process.env.NODE_ENV !== "production";

  // Static-safe CSP (no per-request nonce): pages are statically rendered, so a
  // nonce can't be unique per response. 'unsafe-inline' covers our small inline
  // theme script and the admin's header snippets.
  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'unsafe-inline' https:${isDev ? " 'unsafe-eval'" : ""}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data:`,
    `connect-src 'self' https:`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `frame-src 'self'`,
    `manifest-src 'self'`,
    `upgrade-insecure-requests`,
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()",
  );
  response.headers.set("X-DNS-Prefetch-Control", "on");
  if (!isDev) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (GONE_PATHS.has(pathname.toLowerCase().replace(/\/+$/, ""))) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }

  const rules = await getRedirectRules();
  const match = matchRedirect(rules, pathname);
  if (match) {
    if (!isPrefetch(request)) countRedirectHit(match.rule.id);
    if (match.rule.type === 410) {
      return new NextResponse(GONE_HTML, {
        status: 410,
        headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
      });
    }
    const url = buildDestination(match, `${request.nextUrl.origin}${pathname}${search}`);
    return NextResponse.redirect(url, match.rule.type);
  }

  if (isWaitingGuide(pathname)) {
    return new NextResponse(NOT_FOUND_HTML, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
    });
  }

  if (request.method === "GET" && !isPrefetch(request)) {
    try {
      await logIfNotFound(request, pathname);
    } catch {
      // logging must never break a page
    }
  }

  return withSecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: [
    {
      source:
        "/((?!ads/|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?)$).*)",
    },
  ],
};
