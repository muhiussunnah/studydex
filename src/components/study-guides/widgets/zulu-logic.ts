/**
 * Logic of the Zulu clock: one moment in UTC and in named time zones, with the
 * military letter that fits the offset of that day. Daylight saving comes from
 * the browser's own time zone data (Intl), never from a fixed offset.
 */

import { ZONES, type Zone, military, twelveHour } from "./time-logic";

export type ClockZone = {
  label: string;
  /** Name from the time zone database: "America/New_York". Never "EST", which has no daylight saving. */
  tz: string;
};

export type ZuluClockProps = {
  title?: string;
  prompt?: string;
  /** Default: the US zones. */
  zones?: ClockZone[];
  footnote?: string;
};

export const US_ZONES: ClockZone[] = [
  { label: "Eastern", tz: "America/New_York" },
  { label: "Central", tz: "America/Chicago" },
  { label: "Mountain", tz: "America/Denver" },
  { label: "Arizona", tz: "America/Phoenix" },
  { label: "Pacific", tz: "America/Los_Angeles" },
  { label: "Alaska", tz: "America/Anchorage" },
  { label: "Hawaii", tz: "Pacific/Honolulu" },
];

const DAY = 86_400_000;
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const WEEKDAYS = "Sun Mon Tue Wed Thu Fri Sat".split(" ");
const pad = (n: number) => String(n).padStart(2, "0");

const formats = new Map<string, Intl.DateTimeFormat>();
function format(tz: string): Intl.DateTimeFormat {
  let f = formats.get(tz);
  if (!f) {
    const two = "2-digit";
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: two, day: two, hour: two, minute: two, second: two });
    formats.set(tz, f);
  }
  return f;
}

/** The date and time a wall clock in the zone shows, written as if it were UTC. */
export function wallTime(at: number, tz: string): number {
  const p: Record<string, number> = {};
  for (const x of format(tz).formatToParts(at)) p[x.type] = Number(x.value);
  return Date.UTC(p.year!, p.month! - 1, p.day!, p.hour!, p.minute!, p.second!);
}

/** Minutes the zone is ahead of UTC at that moment; behind is negative. */
export const offsetAt = (at: number, tz: string) => Math.round((wallTime(at, tz) - Math.floor(at / 1000) * 1000) / 60_000);

/** "UTC-5", "UTC+5:30", "UTC" */
export function offsetText(minutes: number): string {
  if (!minutes) return "UTC";
  const m = Math.abs(minutes);
  return `UTC${minutes < 0 ? "-" : "+"}${Math.floor(m / 60)}${m % 60 ? `:${pad(m % 60)}` : ""}`;
}

/** The letter zone with this offset. Half-hour zones and offsets past 12 hours have none. */
export const letterFor = (minutes: number): Zone | undefined => ZONES.find((z) => z.offset * 60 === minutes);

export type ClockFace = { hms: string; hm: string; twelve: string; twelveSeconds: string; date: string; iso: string; day: number; offset: number; zone?: Zone };

const dateText = (wall: number) => {
  const d = new Date(wall);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

/** What the clock of a zone shows. `day` counts days ahead of (or behind) the UTC date. */
export function clockFace(at: number, tz: string): ClockFace {
  const wall = wallTime(at, tz);
  const d = new Date(wall);
  const minutes = d.getUTCHours() * 60 + d.getUTCMinutes();
  const twelve = twelveHour(minutes);
  const offset = offsetAt(at, tz);
  return {
    hms: `${military(minutes, ":")}:${pad(d.getUTCSeconds())}`,
    hm: military(minutes, ":"),
    twelve,
    twelveSeconds: twelve.replace(" ", `:${pad(d.getUTCSeconds())} `),
    date: dateText(wall),
    iso: d.toISOString().slice(0, 10),
    day: Math.floor(wall / DAY) - Math.floor(at / DAY),
    offset,
    zone: letterFor(offset),
  };
}

/** Date-time group in Zulu: 011842Z JAN 27. */
export function dateTimeGroup(at: number): string {
  const d = new Date(at);
  return `${pad(d.getUTCDate())}${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}Z ${MONTHS[d.getUTCMonth()]!.toUpperCase()} ${pad(d.getUTCFullYear() % 100)}`;
}

/** Reads the value of a date box (2027-01-31) as midnight UTC, or null. */
export function readDate(text: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return null;
  const at = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number(m[1]) >= 1900 && new Date(at).toISOString().slice(0, 10) === text ? at : null;
}

/**
 * The moments at which clocks in the zone show this date and time. One on a
 * normal day, two in the hour that repeats when clocks go back, none in the
 * hour that is skipped when they go forward.
 */
export function momentsOf(date: number, minutes: number, tz: string): number[] {
  const wall = date + minutes * 60_000;
  const offsets = new Set([-DAY, 0, DAY].map((shift) => offsetAt(wall + shift, tz)));
  return [...offsets]
    .map((offset) => wall - offset * 60_000)
    .filter((at) => wallTime(at, tz) === wall)
    .sort((a, b) => a - b);
}

export type ZuluMoment = { time: string; date: string; group: string; from: string; dayNote: string };
export type ZuluAnswer = { moments: ZuluMoment[]; note?: string };

/** "This local time on this date is ... Zulu", with a note when clocks change that day. */
export function toZulu(date: number, minutes: number, tz: string): ZuluAnswer {
  const localDay = Math.floor((date + minutes * 60_000) / DAY);
  const moments = momentsOf(date, minutes, tz).map((at) => {
    const offset = offsetAt(at, tz);
    const zone = letterFor(offset);
    const day = Math.floor(at / DAY) - localDay;
    const d = new Date(at);
    return {
      time: `${military(d.getUTCHours() * 60 + d.getUTCMinutes())}Z`,
      date: dateText(at),
      group: dateTimeGroup(at),
      from: [offsetText(offset), zone && `letter ${zone.letter}`].filter(Boolean).join(", "),
      dayNote: day === 0 ? "Same date in Zulu." : day > 0 ? "The date changes: in Zulu it is already the next day." : "The date changes: in Zulu it is still the day before.",
    };
  });
  const note = !moments.length
    ? "Clocks go forward that day and skip this time. Pick a time one hour later."
    : moments.length > 1
      ? "Clocks go back that day, so this time comes twice. The first line is the earlier one, still on daylight time."
      : undefined;
  return { moments, note };
}

/* ── Check for the writer tools ──────────────────────────────────────────── */

export function zuluProblems(props: ZuluClockProps): string[] {
  const out: string[] = [];
  if (props.zones && !props.zones.length) out.push("zones is empty; leave it out for the US zones");
  const labels = new Set<string>();
  for (const z of props.zones ?? []) {
    if (!z.label || !z.tz) {
      out.push(`zone "${z.label ?? z.tz ?? "?"}" needs a label and a tz`);
      continue;
    }
    if (labels.has(z.label.toLowerCase())) out.push(`zone "${z.label}" is there twice`);
    labels.add(z.label.toLowerCase());
    try {
      format(z.tz);
      if (!z.tz.includes("/") && z.tz !== "UTC") out.push(`zone "${z.label}": "${z.tz}" can ignore daylight saving, write a place such as America/New_York`);
    } catch {
      out.push(`zone "${z.label}": "${z.tz}" is not a time zone name`);
    }
  }
  return out;
}
