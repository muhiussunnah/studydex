/**
 * Logic of the VA rating calculator: 38 CFR 4.25 (combined ratings) and 4.26
 * (bilateral factor). All steps are whole percents, as in Table I of 4.25, so
 * the sums are done with whole numbers and never with rounding dust.
 */

import { formatNumber } from "./calc-values";

export type Limb = "left-arm" | "right-arm" | "left-leg" | "right-leg";

export const LIMBS: { id: Limb; label: string }[] = [
  { id: "left-arm", label: "Left arm" },
  { id: "right-arm", label: "Right arm" },
  { id: "left-leg", label: "Left leg" },
  { id: "right-leg", label: "Right leg" },
];
const PAIRS: [Limb, Limb][] = [
  ["left-arm", "right-arm"],
  ["left-leg", "right-leg"],
];

export type VaRating = { percent: number; label?: string; limb?: Limb };

export type VaAmounts = {
  /** Date the amounts count from, as text: "December 1, 2026". */
  effective: string;
  /** Who the amount is for: ["Veteran alone", "With spouse"]. */
  columns: string[];
  /** One row per final rating, "10" to "100", one amount per column. */
  rows: Record<string, (number | string)[]>;
  url?: string;
  urlLabel?: string;
};

export type VaRatingsProps = {
  title?: string;
  prompt?: string;
  url?: string;
  urlLabel?: string;
  footnote?: string;
  amounts?: VaAmounts;
};

/** Enough for almost everyone, and few enough to try every way to leave ratings out of the factor. */
export const MAX_RATINGS = 16;

/* ── The two rules ───────────────────────────────────────────────────────── */

/** Table I of 38 CFR 4.25: b percent of what a leaves over, added to a, to the nearest whole percent, .5 up. */
export const combineTwo = (a: number, b: number) => Math.floor((100 * (a + b) - a * b + 50) / 100);

/** 4.26: 10 percent of the value is added, not combined, to the nearest whole percent. Never above 100. */
export const addFactor = (value: number) => Math.min(100, Math.floor((value * 11 + 5) / 10));

/** The final step of 4.25(a): to the nearest 10, a 5 goes up. */
export const toDegree = (value: number) => Math.min(100, Math.floor((value + 5) / 10) * 10);

/** `name` is the reader's own label or the limb; empty when neither was given. */
export type VaPart = { value: number; name: string; bilateral?: boolean };
export type VaStep = { from: number; with: VaPart; exact: number; value: number };

/** Combines from the highest to the lowest and keeps every step. */
export function combineAll(parts: VaPart[]): { order: VaPart[]; steps: VaStep[]; value: number } {
  const order = [...parts].sort((a, b) => b.value - a.value);
  const steps: VaStep[] = [];
  let value = order[0]?.value ?? 0;
  for (const part of order.slice(1)) {
    const next = combineTwo(value, part.value);
    steps.push({ from: value, with: part, exact: (100 * (value + part.value) - value * part.value) / 100, value: next });
    value = next;
  }
  return { order, steps, value };
}

/* ── The whole calculation ───────────────────────────────────────────────── */

export type VaResult = {
  /** The ratings the bilateral factor counts for, with their own steps. */
  group?: { order: VaPart[]; steps: VaStep[]; value: number; exact: number; withFactor: number };
  order: VaPart[];
  steps: VaStep[];
  value: number;
  degree: number;
};

export type VaReport = VaResult & {
  /** Ratings above 0 that were counted, and how many of 0 percent were not. */
  counted: number;
  zeros: number;
  /** 4.26(d): ratings kept out of the factor because that gives a higher rating, and the result with them in it. */
  left: VaPart[];
  standard?: VaResult;
};

type Counted = VaRating & { name: string };

const partOf = (r: Counted): VaPart => ({ value: r.percent, name: r.name });

function calculate(ratings: Counted[], inFactor: (r: Counted) => boolean): VaResult {
  const bilateral = ratings.filter(inFactor);
  const parts = ratings.filter((r) => !inFactor(r)).map(partOf);
  let group: VaResult["group"];
  if (bilateral.length) {
    const g = combineAll(bilateral.map(partOf));
    group = { ...g, exact: (g.value * 11) / 10, withFactor: addFactor(g.value) };
    parts.push({ value: group.withFactor, name: "bilateral group", bilateral: true });
  }
  const all = combineAll(parts);
  return { group, ...all, degree: toDegree(all.value) };
}

/** True when each pair of limbs is there on both sides or not at all: the factor needs both. */
const paired = (limbs: Set<Limb | undefined>) => PAIRS.every(([l, r]) => limbs.has(l) === limbs.has(r));

export function vaReport(ratings: VaRating[]): VaReport {
  const seen = new Map<string, number>();
  const counted: Counted[] = ratings
    .filter((r) => r.percent > 0)
    .map((r) => {
      const limb = LIMBS.find((l) => l.id === r.limb)?.label;
      const base = r.label?.trim() || limb || "";
      const nth = (seen.get(base) ?? 0) + 1;
      seen.set(base, nth);
      return { ...r, name: base && nth > 1 ? `${base} (${nth})` : base };
    });

  // 4.26(c): both sides of a pair need a rating of 10 percent or more.
  const limbs = new Set(counted.map((r) => r.limb));
  const both = new Set(PAIRS.filter((p) => p.every((l) => limbs.has(l))).flat());
  const bilateral = counted.filter((r) => r.limb && both.has(r.limb));

  const standard = calculate(counted, (r) => bilateral.includes(r));
  const base = { counted: counted.length, zeros: ratings.length - counted.length };
  let best: { result: VaResult; left: Counted[] } = { result: standard, left: [] };

  // 4.26(d): try every way to leave ratings out of the factor, fewest left out first.
  if (bilateral.length && standard.degree < 100) {
    const ways = Array.from({ length: 2 ** bilateral.length - 1 }, (_, i) => i + 1).sort((a, b) => ones(a) - ones(b));
    const tried = new Set<string>();
    for (const way of ways) {
      const left = bilateral.filter((_, i) => way & (1 << i));
      const kept = bilateral.filter((_, i) => !(way & (1 << i)));
      if (!paired(new Set(kept.map((r) => r.limb)))) continue;
      const key = kept.map((r) => r.percent).sort().join();
      if (tried.has(key)) continue;
      tried.add(key);
      const result = calculate(counted, (r) => kept.includes(r));
      if (result.degree > best.result.degree) best = { result, left };
    }
  }
  return { ...base, ...best.result, left: best.left.map(partOf), standard: best.left.length ? standard : undefined };
}

const ones = (n: number) => {
  let count = 0;
  for (let x = n; x; x &= x - 1) count++;
  return count;
};

/* ── Words ───────────────────────────────────────────────────────────────── */

/** "40 is left. 30 percent of 40 is 12. 60 + 12 = 72." */
export function explainStep(s: VaStep): string {
  const rest = 100 - s.from;
  const share = (rest * s.with.value) / 100;
  const n = (x: number) => formatNumber(x, 2);
  const sum = `${s.from} + ${n(share)} = ${n(s.exact)}`;
  return `${rest} is left. ${s.with.value} percent of ${rest} is ${n(share)}. ${sum}${s.exact === s.value ? "." : `, which rounds to ${s.value}.`}`;
}

export function explainFactor(g: NonNullable<VaResult["group"]>): string {
  const n = (x: number) => formatNumber(x, 1);
  const sum = `10 percent of ${g.value} is ${n(g.value / 10)}. ${g.value} + ${n(g.value / 10)} = ${n(g.exact)}`;
  if (g.exact > 100) return `${sum}. A rating cannot go above 100.`;
  return `${sum}${g.exact === g.withFactor ? "." : `, which rounds to ${g.withFactor}.`}`;
}

export function explainDegree(r: VaResult): string {
  if (r.degree === 100) return r.value === 100 ? "100 is the highest rating." : `${r.value} rounds up to 100.`;
  const same = r.value === r.degree;
  return `${same ? `${r.value} needs no rounding.` : `${r.value} rounds to ${r.degree}.`} The next step, ${r.degree + 10} percent, starts at a combined value of ${r.degree + 5}.`;
}

/** $1,234.50; text stays as it was written. */
export const money = (x: number | string) => (typeof x === "number" ? `$${formatNumber(x, 2, true)}` : x);

export const amountFor = (amounts: VaAmounts | undefined, degree: number, column: number) => amounts?.rows?.[String(degree)]?.[column];

/* ── Checks and text version for the writer tools ────────────────────────── */

const DEGREES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export function vaProblems(props: VaRatingsProps): string[] {
  const a = props.amounts;
  if (!a) return [];
  const out: string[] = [];
  if (!a.effective) out.push("amounts has no effective date");
  if (!/^https:\/\//.test(a.url ?? props.url ?? "")) out.push("amounts has no source link (url)");
  if (!a.columns?.length) out.push("amounts has no columns");
  const rows = a.rows ?? {};
  const missing = DEGREES.filter((d) => !rows[String(d)]);
  if (missing.length) out.push(`amounts has no row for ${missing.join(", ")}: it has to cover 10 to 100`);
  for (const k of Object.keys(rows)) if (!DEGREES.includes(Number(k))) out.push(`amounts has a row "${k}", which is not a VA rating`);
  const value = (x: number | string | undefined) => (typeof x === "number" ? x : Number(String(x ?? "").replace(/[$,]/g, "") || NaN));
  (a.columns ?? []).forEach((column, c) => {
    let last = 0;
    for (const d of DEGREES) {
      const row = rows[String(d)];
      if (!row) continue;
      const v = value(row[c]);
      if (!(v > 0)) out.push(`amounts row ${d} has no amount for "${column}"`);
      else if (v < last) out.push(`amounts row ${d}, "${column}" is lower than the row before it`);
      else last = v;
    }
  });
  for (const d of DEGREES) if ((rows[String(d)]?.length ?? 0) > (a.columns?.length ?? 0)) out.push(`amounts row ${d} has more amounts than columns`);
  return out;
}

/** Reads "60, 20, 10 left leg, 10 right leg". */
export function readRatings(text: string): VaRating[] {
  return text
    .split(/[,;]/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .map((s) => {
      const m = /^(\d{1,3})\s*%?(?:\s+(left|right)[ -](arm|leg))?$/.exec(s);
      const percent = Number(m?.[1]);
      if (!m || percent > 100 || percent % 10) throw new Error(`"${s}" is not a rating. Write "60, 20, 10 left leg, 10 right leg", in tens from 0 to 100.`);
      return { percent, limb: m[2] ? (`${m[2]}-${m[3]}` as Limb) : undefined };
    });
}

export function vaText(props: VaRatingsProps, input: { ratings?: string; column?: string }): string {
  const ratings = readRatings(String(input.ratings ?? ""));
  if (!ratings.length) return "Nothing to show yet.";
  if (ratings.length > MAX_RATINGS) throw new Error(`the calculator takes ${MAX_RATINGS} ratings`);
  const r = vaReport(ratings);
  const named = (p: VaPart) => `${p.value}${p.name && ` (${p.name})`}`;
  const step = (s: VaStep) => `  ${s.from} and ${named(s.with)}: ${s.value}. ${explainStep(s)}`;
  const lines: string[] = [];
  if (r.group) lines.push(`Bilateral group: ${r.group.order.map((p) => p.value).join(", ")}`, ...r.group.steps.map(step), `  factor: ${explainFactor(r.group)}`);
  if (r.left.length) lines.push(`Kept out of the factor (4.26(d)): ${r.left.map(named).join(", ")}. With them in it: ${r.standard!.value}, ${r.standard!.degree} percent.`);
  lines.push(`Order: ${r.order.map((p) => p.value).join(", ") || "nothing above 0"}`, ...r.steps.map(step));
  lines.push(`Combined value: ${r.value}`, `VA rating: ${r.degree} percent. ${explainDegree(r)}`);
  const columns = props.amounts?.columns ?? [];
  const c = input.column === undefined ? 0 : columns.findIndex((x) => x.toLowerCase() === input.column!.toLowerCase());
  if (c < 0) throw new Error(`column "${input.column}" is not one of ${columns.join(", ")}`);
  const amount = amountFor(props.amounts, r.degree, c);
  if (amount !== undefined) lines.push(`Monthly amount, ${columns[c]}: ${money(amount)}, effective ${props.amounts!.effective}`);
  return lines.join("\n");
}
