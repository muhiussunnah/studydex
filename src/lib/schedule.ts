/**
 * Drip-publish scheduler — deterministic time-gating (no background daemon).
 *
 * The whole study-guide library ships in every deploy, but each page carries a
 * precomputed `publishAt` timestamp. A page is only rendered, listed, and
 * sitemapped once `now >= publishAt`. This gives an organic drip on managed
 * hosting (Passenger) where a stateful cron cannot be trusted.
 *
 * Ramp: day d publishes `round(BASE * GROWTH^(d-1))` pages (default 100, +10%/day).
 * Within a day, the N slots are spread across an active window with deterministic
 * per-slug jitter (seeded from the slug, so timestamps are stable across rebuilds).
 */

export type ScheduleConfig = {
  /** ISO date (UTC) the ramp starts, e.g. "2026-07-16". */
  startDate: string;
  /** Posts on day 1. */
  base: number;
  /** Linear increase per day until the cap is reached. */
  step: number;
  /** Steady-state daily maximum. Once reached, publish this many every day. */
  cap: number;
  /** Active publish window each day, UTC hours [start, end). */
  windowStartHour: number;
  windowEndHour: number;
  /** Max +/- jitter (minutes) applied to each evenly-spaced slot. */
  jitterMinutes: number;
};

/**
 * Gentle linear ramp, capped — safer for crawl budget and indexing than an
 * exponential firehose. Day 1 = 10, +5/day, until 50/day, then steady at 50.
 * (10, 15, 20, 25, 30, 35, 40, 45, 50, 50, 50, …)
 */
export const DEFAULT_SCHEDULE: ScheduleConfig = {
  startDate: "2026-07-15",
  base: 10,
  step: 5,
  cap: 50,
  windowStartHour: 8,
  windowEndHour: 23,
  jitterMinutes: 25,
};

/** Pages published on day d (1-indexed). */
export function postsForDay(d: number, cfg: ScheduleConfig = DEFAULT_SCHEDULE): number {
  if (d < 1) return 0;
  return Math.min(cfg.base + cfg.step * (d - 1), cfg.cap);
}

/** Cumulative pages published through day d inclusive. */
export function cumulativeThroughDay(d: number, cfg: ScheduleConfig = DEFAULT_SCHEDULE): number {
  let total = 0;
  for (let i = 1; i <= d; i++) total += postsForDay(i, cfg);
  return total;
}

/** Smallest day index whose cumulative total covers `count` pages. */
export function daysToPublish(count: number, cfg: ScheduleConfig = DEFAULT_SCHEDULE): number {
  let total = 0;
  let d = 0;
  while (total < count) {
    d++;
    total += postsForDay(d, cfg);
    if (d > 3650) break; // 10-year backstop
  }
  return d;
}

/** Stable 32-bit hash of a string (FNV-1a) → used for deterministic jitter. */
function hash32(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Compute a publishAt ISO timestamp for the page at global ordinal `index`
 * (0-based; 0 = first page published). `slug` seeds the intra-day jitter.
 */
export function publishAtForIndex(
  index: number,
  slug: string,
  cfg: ScheduleConfig = DEFAULT_SCHEDULE,
): string {
  // Find which day this ordinal falls on.
  let day = 1;
  let consumed = 0;
  for (;;) {
    const cap = postsForDay(day, cfg);
    if (index < consumed + cap) break;
    consumed += cap;
    day++;
    if (day > 3650) break;
  }
  const slotInDay = index - consumed; // 0-based position within the day
  const slotsThisDay = postsForDay(day, cfg);

  const start = new Date(`${cfg.startDate}T00:00:00.000Z`);
  const dayStart = new Date(start.getTime() + (day - 1) * 86_400_000);
  const windowMs = (cfg.windowEndHour - cfg.windowStartHour) * 3_600_000;
  const step = windowMs / Math.max(slotsThisDay, 1);
  const base =
    dayStart.getTime() +
    cfg.windowStartHour * 3_600_000 +
    Math.floor(step * (slotInDay + 0.5));

  // deterministic jitter in [-jitter, +jitter] minutes
  const j = hash32(slug);
  const jitterRange = cfg.jitterMinutes * 2 * 60_000;
  const jitter = (j % (jitterRange + 1)) - cfg.jitterMinutes * 60_000;

  let ts = base + jitter;
  // clamp inside the day's window
  const winLo = dayStart.getTime() + cfg.windowStartHour * 3_600_000;
  const winHi = dayStart.getTime() + cfg.windowEndHour * 3_600_000 - 1;
  ts = Math.min(Math.max(ts, winLo), winHi);
  return new Date(ts).toISOString();
}

/** Is a page with this publishAt live as of `now`? */
export function isLive(publishAt: string | undefined, now: Date = new Date()): boolean {
  if (!publishAt) return true; // no gate = always live (e.g. hubs)
  const t = Date.parse(publishAt);
  if (Number.isNaN(t)) return true;
  return now.getTime() >= t;
}

/** Ramp progress snapshot for an admin/status endpoint. */
export function rampStatus(totalPlanned: number, cfg: ScheduleConfig = DEFAULT_SCHEDULE, now: Date = new Date()) {
  const start = Date.parse(`${cfg.startDate}T00:00:00.000Z`);
  const dayNow = Math.max(1, Math.floor((now.getTime() - start) / 86_400_000) + 1);
  return {
    startDate: cfg.startDate,
    dayNow,
    postsToday: postsForDay(dayNow, cfg),
    postsTomorrow: postsForDay(dayNow + 1, cfg),
    cumulativePlannedToDate: Math.min(totalPlanned, cumulativeThroughDay(dayNow, cfg)),
    totalPlanned,
    daysToFull: daysToPublish(totalPlanned, cfg),
    config: cfg,
  };
}
