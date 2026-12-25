'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackingAllowed } from '@/lib/tracking';

const DELAY_AFTER_LOAD_MS = 8000;
// Real user activity (not "scroll", which browsers fire on their own).
const ACTIVITY = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'];

// GA4 measurement ids in the scripts ("G-…"), for window['ga-disable-<id>'].
const gaIds = (scripts) => [
  ...new Set(scripts.flatMap((s) => `${s.src || ''} ${s.inline || ''}`.match(/\bG-[A-Z0-9]{4,}\b/g) || [])),
];

/**
 * Loads the admin's analytics / pixel scripts (/admin/header-scripts) on the
 * visitor's first activity (mouse move, touch, key, wheel), or 8 s after the
 * load event if there is none. Real visitors trigger it within a moment, so
 * their visit is counted right away; a page test without input sees none of
 * it, and the scripts never compete with the page's start-up (PageSpeed TBT).
 * Never on admin / auth pages, for logged-in admins, in excluded browsers or
 * for testing tools (src/lib/tracking.js).
 * `scripts`: [{ src } | { inline }, attrs] in the order they were pasted.
 */
export default function DeferredScripts({ scripts }) {
  const pathname = usePathname();

  // GA counts client-side page changes too: switch it off on pages that must
  // not be tracked (e.g. a move to /login after GA has loaded).
  useEffect(() => {
    if (!scripts?.length) return;
    const off = !trackingAllowed(pathname);
    for (const id of gaIds(scripts)) window[`ga-disable-${id}`] = off;
  }, [scripts, pathname]);

  useEffect(() => {
    if (!scripts?.length || window.__studydexScriptsLoaded || !trackingAllowed(pathname)) return undefined;
    let timer;
    const stop = () => {
      clearTimeout(timer);
      ACTIVITY.forEach((e) => window.removeEventListener(e, run));
      window.removeEventListener('load', start);
    };
    function run() {
      if (window.__studydexScriptsLoaded) return;
      window.__studydexScriptsLoaded = true;
      stop();
      for (const s of scripts) {
        const el = document.createElement('script');
        for (const [k, v] of Object.entries(s.attrs || {})) {
          if (v === true) el.setAttribute(k, '');
          else if (v != null && v !== false) el.setAttribute(k, String(v));
        }
        if (s.src) {
          el.src = s.src;
          el.async = true;
        } else {
          el.text = s.inline;
        }
        document.body.appendChild(el);
      }
    }
    function start() {
      timer = setTimeout(run, DELAY_AFTER_LOAD_MS);
    }
    ACTIVITY.forEach((e) => window.addEventListener(e, run, { passive: true }));
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return stop;
  }, [scripts, pathname]);

  return null;
}
