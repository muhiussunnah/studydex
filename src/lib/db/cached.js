import { getDb } from './index';

/**
 * Public, read-only table query. Reads are a stat() plus an in-memory lookup,
 * so no data cache is needed: pages themselves are cached by ISR and refreshed
 * by revalidatePath after a write. Returns null (never throws) on a query
 * error, and callers then use their built-in fallback content.
 */
export function cachedRead(fn, keyParts) {
  return async (...args) => {
    try {
      return await fn(getDb(), ...args);
    } catch (err) {
      console.error(`[db] ${keyParts.join('/')} failed:`, err?.message || err);
      return null;
    }
  };
}
