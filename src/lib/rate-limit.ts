import { LRUCache } from "lru-cache";

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  limit: number;
  reset: number;
};

/**
 * In-process fixed-window rate limiter. Each Cloudflare isolate counts on its
 * own, so this only slows down a burst. The sign-in form has a second limit that
 * all isolates share (LOGIN_LIMIT in cloudflare/worker.mjs).
 */
const buckets = new LRUCache<string, { count: number; reset: number }>({
  max: 5000,
  ttl: 1000 * 60 * 15,
});

export function rateLimit(
  key: string,
  opts?: { limit?: number; windowMs?: number },
): RateLimitResult {
  const limit = opts?.limit ?? 5;
  const windowMs = opts?.windowMs ?? 60_000;
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.reset < now) {
    const reset = now + windowMs;
    buckets.set(key, { count: 1, reset });
    return { success: true, remaining: limit - 1, limit, reset };
  }

  existing.count += 1;
  buckets.set(key, existing);
  const success = existing.count <= limit;
  return {
    success,
    remaining: Math.max(0, limit - existing.count),
    limit,
    reset: existing.reset,
  };
}
