/**
 * When the admin's analytics / pixel scripts (/admin/header-scripts, e.g.
 * GA4) may run. Our own work is not site traffic, so they never run:
 *   - on admin, login, auth and API pages;
 *   - for a logged-in admin, on any page (ADMIN_UI_COOKIE, set with the
 *     admin session and cleared at logout);
 *   - in a browser excluded from statistics (NO_TRACK_COOKIE, the toggle
 *     on the admin Dashboard);
 *   - for testing tools that run JavaScript (PageSpeed / Lighthouse,
 *     Search Console's live test, headless Chrome).
 * Both cookies only say "don't track" (no session data), so pages can read
 * them in the browser and stay static.
 */
export const NO_TRACK_COOKIE = 'studydex_no_track';
export const ADMIN_UI_COOKIE = 'studydex_admin_ui';

// Chrome keeps a cookie for at most 400 days.
export const NO_TRACK_MAX_AGE = 60 * 60 * 24 * 400;

export const UNTRACKED_PATHS = /^\/(admin|login|auth|api)(\/|$)/i;
export const TEST_TOOLS = /Chrome-Lighthouse|Google-InspectionTool|HeadlessChrome/i;

export function hasCookie(name) {
  return document.cookie.split(/;\s*/).some((c) => c.startsWith(`${name}=`));
}

/** Browser only: set (maxAge > 0) or remove (maxAge 0) a site-wide cookie. */
export function setCookie(name, maxAge) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${maxAge > 0 ? '1' : ''}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

/** Browser only: may the tracking scripts run on `pathname`? */
export function trackingAllowed(pathname = window.location.pathname) {
  return (
    !UNTRACKED_PATHS.test(pathname) &&
    !TEST_TOOLS.test(navigator.userAgent) &&
    !hasCookie(NO_TRACK_COOKIE) &&
    !hasCookie(ADMIN_UI_COOKIE)
  );
}
