/**
 * Shared helpers for the calculator widgets, free of React and the DOM so the
 * tests and tools/validate_guides.mjs can use them: reading what a person
 * types, compact table cells, age ranges, units and number formats.
 */

export type Tone = "yes" | "no" | "maybe";
export type Parsed = { ok: true; value: number } | { ok: false; error: string };
export type Cell = string | number | null;
/** "100 99 - 97", "100..60", "100..0/5" or a plain array. */
export type ListSpec = string | Cell[];

const good = (value: number): Parsed => ({ ok: true, value });
const bad = (error: string): Parsed => ({ ok: false, error });

/** Removes floating point dust, so 0.1 + 0.2 reads 0.3. */
const clean = (n: number) => Math.round(n * 1e9) / 1e9;

/* ── Rounding that is safe for values such as 0.55 * 100 ─────────────────── */

const scaled = (n: number, decimals: number, f: (x: number) => number) => {
  const p = 10 ** decimals;
  return f(n * p) / p + 0;
};
export const roundTo = (n: number, decimals = 0) =>
  scaled(n, decimals, (x) => Math.sign(x) * Math.floor(Math.abs(x) + 0.5 + 1e-9));
export const floorTo = (n: number, decimals = 0) => scaled(n, decimals, (x) => Math.floor(x + 1e-9));
export const ceilTo = (n: number, decimals = 0) => scaled(n, decimals, (x) => Math.ceil(x - 1e-9));

/* ── Reading typed values ────────────────────────────────────────────────── */

export function parseNumber(text: string): Parsed {
  const t = text.trim();
  if (!/\d/.test(t) || !/^[+-]?(\d{1,3}(,\d{3})+|\d*)(\.\d*)?$/.test(t)) return bad("Write a number, for example 42.");
  return good(Number(t.replace(/,/g, "")));
}

/**
 * Reads mm:ss or h:mm:ss as seconds. Phone number pads have no colon, so plain
 * digits work too: 1322 is 13:22.
 */
export function parseTime(text: string): Parsed {
  const t = text.trim();
  if (/^\d{1,3}[., ]\d{2}$/.test(t)) return bad(`Use a colon: ${t.replace(/[., ]/, ":")}`);
  if (/^\d{1,2}$/.test(t)) return bad(`Add the seconds, for example ${t}:00.`);
  const m = /^(?:(\d{1,2}):(\d{2})|(\d{1,3})):(\d{2})$/.exec(t) ?? /^(?:(\d{1,2})(\d{2})|(\d{1,2}))(\d{2})$/.exec(t);
  if (!m) return bad("Write the time as minutes and seconds, for example 13:22.");
  const [h, min, s] = [Number(m[1] ?? 0), Number(m[2] ?? m[3]), Number(m[4])];
  if (s > 59) return bad("Seconds go from 00 to 59.");
  if (m[1] !== undefined && min > 59) return bad("Minutes go from 00 to 59.");
  return good(h * 3600 + min * 60 + s);
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const pad = (n: number) => String(n).padStart(2, "0");
  const min = Math.floor(s / 60);
  return min < 60 ? `${min}:${pad(s % 60)}` : `${Math.floor(min / 60)}:${pad(min % 60)}:${pad(s % 60)}`;
}

/** 1234.5 with 2 decimals: "1,234.5", or "1,234.50" when fixed. */
export function formatNumber(n: number, decimals = 2, fixed = false): string {
  return roundTo(n, decimals).toLocaleString("en-US", {
    minimumFractionDigits: fixed ? decimals : 0,
    maximumFractionDigits: decimals,
  });
}

/* ── Units ───────────────────────────────────────────────────────────────── */

type UnitSystem = "us" | "metric";
const UNITS = new Map<string, { base: "length" | "mass"; size: number; system: UnitSystem; other: string }>([
  ["in", { base: "length", size: 0.0254, system: "us", other: "cm" }],
  ["ft", { base: "length", size: 0.3048, system: "us", other: "m" }],
  ["mi", { base: "length", size: 1609.344, system: "us", other: "km" }],
  ["cm", { base: "length", size: 0.01, system: "metric", other: "in" }],
  ["m", { base: "length", size: 1, system: "metric", other: "ft" }],
  ["km", { base: "length", size: 1000, system: "metric", other: "mi" }],
  ["lb", { base: "mass", size: 0.45359237, system: "us", other: "kg" }],
  ["kg", { base: "mass", size: 1, system: "metric", other: "lb" }],
]);
const UNIT_WORDS = new Map([["inch", "in"], ["inches", "in"], ['"', "in"], ["lbs", "lb"], ["pounds", "lb"], ["feet", "ft"]]);

/** The matching unit in the other system: in and cm, lb and kg, ft and m, mi and km. */
export const otherUnit = (unit?: string) => UNITS.get(unit ?? "")?.other;
export const unitSystem = (unit?: string) => UNITS.get(unit ?? "")?.system;

export function convertUnit(value: number, from: string, to: string): number {
  const [a, b] = [UNITS.get(from), UNITS.get(to)];
  return !a || !b || a.base !== b.base || from === to ? value : clean((value * a.size) / b.size);
}

/** Reads "70", "177.8 cm" or 5'10" into the wanted unit. `typed` is the unit the person used. */
export function parseMeasure(text: string, unit = ""): Parsed & { typed: string } {
  const t = text.trim().replace(/[’′]/g, "'").replace(/[”″]/g, '"').toLowerCase();
  const wanted = UNITS.get(unit);
  if (wanted?.base === "length") {
    const m = /^(\d+)\s*(?:'|ft|feet)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in|inches)?)?$/.exec(t);
    if (m) return { ...good(convertUnit(Number(m[1]) * 12 + Number(m[2] ?? 0), "in", unit)), typed: unit };
  }
  const m = /^(.*?)\s*([a-z"]+)$/.exec(t);
  const typed = m?.[2] ? (UNIT_WORDS.get(m[2]) ?? m[2]) : unit;
  if (m && UNITS.get(typed)?.base !== wanted?.base) return { ...bad("Write a number, for example 42."), typed: unit };
  const n = parseNumber(m && wanted ? (m[1] ?? "") : t);
  return n.ok ? { ...good(convertUnit(n.value, typed, unit)), typed } : { ...n, typed };
}

/* ── Compact tables ──────────────────────────────────────────────────────── */

export const isBlank = (cell: Cell | undefined) => cell === null || cell === undefined || /^(?:[-–—]+|)$/.test(String(cell).trim());

/** A number, or mm:ss as seconds. null = blank cell, undefined = not readable. */
export function parseCell(cell: Cell | undefined): number | null | undefined {
  if (isBlank(cell)) return null;
  if (typeof cell === "number") return cell;
  const t = String(cell).trim();
  const p = t.includes(":") ? parseTime(t) : parseNumber(t);
  return p.ok ? p.value : undefined;
}

/** Splits a list and writes out ranges: "100..97 60" is 100 99 98 97 60. */
export function expandList(spec: ListSpec): Cell[] {
  const cells = typeof spec === "string" ? spec.trim().split(/\s+/) : spec;
  return cells.flatMap((cell): Cell[] => {
    const m = typeof cell === "string" ? /^(.+?)\.\.(.+?)(?:\/(\d*\.?\d+))?$/.exec(cell) : null;
    if (!m) return [cell];
    const [from, to, step] = [parseCell(m[1]), parseCell(m[2]), Number(m[3] ?? 1)];
    if (typeof from !== "number" || typeof to !== "number" || !(step > 0)) return [cell];
    const count = Math.floor(Math.abs(to - from) / step + 1e-9) + 1;
    if (count > 5000) return [cell];
    return Array.from({ length: count }, (_, i) => clean(from + Math.sign(to - from) * i * step));
  });
}

/* ── Ranges such as 17-21, 62+, <25 ──────────────────────────────────────── */

export type Range = { lo: number; hi: number; loOpen?: boolean; hiOpen?: boolean };

export function parseRange(key: string): Range | null {
  const t = key.trim();
  let m = /^(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)$/.exec(t);
  if (m) return { lo: Number(m[1]), hi: Number(m[2]) };
  if ((m = /^(\d+(?:\.\d+)?)\+$/.exec(t))) return { lo: Number(m[1]), hi: Infinity };
  if ((m = /^(<=|>=|<|>)(\d+(?:\.\d+)?)$/.exec(t))) {
    const n = Number(m[2]);
    return m[1]!.startsWith("<") ? { lo: -Infinity, hi: n, hiOpen: m[1] === "<" } : { lo: n, hi: Infinity, loOpen: m[1] === ">" };
  }
  return /^-?\d+(?:\.\d+)?$/.test(t) ? { lo: Number(t), hi: Number(t) } : null;
}

export const inRange = (n: number, r: Range) => (r.loOpen ? n > r.lo : n >= r.lo) && (r.hiOpen ? n < r.hi : n <= r.hi);

/** "a", "a and b", "a, b and c" */
export const listText = (items: string[], word = "and") =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${word} ${items[items.length - 1]}`;
