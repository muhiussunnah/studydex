/**
 * Where the CMS tables come from, without importing anything from Node, so the
 * middleware (Edge runtime) can use it too.
 *
 *   On Cloudflare   cloudflare/tables.mjs loads the tables from D1 before each
 *                   request and registers itself as globalThis.__sdCloud.
 *   Local Node      src/lib/db/store.js registers its JSON files as
 *                   globalThis.__sdFiles.
 *
 * With neither (a build, or the local middleware sandbox) every table is empty
 * and callers use their built-in defaults.
 */
export const cloud = () => globalThis.__sdCloud ?? null;

const source = () => globalThis.__sdCloud ?? globalThis.__sdFiles ?? null;

/** Rows of a table, or `fallback` when it has never been written. */
export function liveRows(name, fallback = []) {
  const from = source();
  return from ? from.read(name, fallback) : fallback;
}

/** Stamp that changes whenever the table changes (used to rebuild derived caches). */
export function liveStamp(name) {
  const from = source();
  return from ? from.stamp(name) : 'none';
}
