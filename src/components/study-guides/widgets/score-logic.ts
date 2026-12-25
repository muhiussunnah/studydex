/**
 * Logic of the score calculator (fitness tests). The writer enters official
 * score tables as compact text in the frontmatter; compileScore() turns them
 * into columns, scoreReport() works out what one person's results are worth.
 * No React here: the tests and tools/validate_guides.mjs use the same code.
 */

import {
  type Cell,
  type ListSpec,
  type Parsed,
  type Tone,
  expandList,
  floorTo,
  formatNumber,
  formatTime,
  inRange,
  listText,
  parseCell,
  parseMeasure,
  parseNumber,
  parseRange,
  parseTime,
  roundTo,
} from "./calc-values";

/* ── Props ───────────────────────────────────────────────────────────────── */

export type ScoreKind = "reps" | "time" | "seconds" | "distance" | "weight" | "ratio" | "number";
/** One value for everybody, or one per standard id. */
export type PerStandard<T> = T | Record<string, T>;

/**
 * Column keys are the ids of a sex, an age group and a standard in any order,
 * for example "M 17-21". A part that is left out counts for everyone, a comma
 * shares a column: "M 17-21,22-26".
 */
export type ScoreTableProps = {
  /** Row layout, as printed: columns ["M 17-21","F 17-21"], rows ["100 340 220", "99 - -"]. First cell = points. */
  columns?: string[];
  rows?: (string | Cell[])[];
  /** Column layout: one shared points list and one list of results per column. */
  points?: ListSpec;
  results?: Record<string, ListSpec>;
};

export type ScoreOption = ScoreTableProps & {
  id: string;
  label: string;
  kind?: ScoreKind;
  unit?: string;
  help?: string;
  /** Default: "lower" for time and ratio, "higher" for the rest. A plank is a time with "higher". */
  direction?: "higher" | "lower";
  /** Points for a result worse than the last row. Default 0. */
  below?: number;
  /** Column keys this exercise is open to, for example ["46-50", "51+"]. */
  onlyFor?: string[];
  /** Ratio only: labels of the two boxes. The first is divided by the second. */
  parts?: [string, string];
  /** Ratio only: decimals kept. Default 3. */
  decimals?: number;
  /** Ratio only: default "down", which drops the digits that follow. */
  rounding?: "down" | "nearest";
};

export type ScoreEvent = ScoreOption & {
  /** Least points allowed in this event. */
  minimum?: PerStandard<number>;
  /** Exercises to choose from. Each one brings its own table. */
  alternatives?: ScoreOption[];
};

export type ScoreGroup = string | { id: string; label?: string };
export type ScoreStandard = {
  id: string;
  label: string;
  note?: string;
  /** Scores everyone on this sex or age column, for a sex-neutral or age-neutral standard. */
  sex?: string;
  age?: string;
};
export type ScoreCategory = { label: string; min: number; tone?: Tone; text?: string };

export type ScoreCalculatorProps = {
  title?: string;
  prompt?: string;
  standards?: ScoreStandard[];
  standardLabel?: string;
  sexes?: ScoreGroup[];
  ages?: ScoreGroup[];
  ageLabel?: string;
  /** Ask for the age in years and find the group. Default: pick the group. */
  askAge?: boolean;
  events: ScoreEvent[];
  /** Shared by every event that does not bring its own. */
  columns?: string[];
  points?: ListSpec;
  total?: {
    label?: string;
    method?: "sum" | "average";
    minimum?: PerStandard<number>;
    maximum?: number;
    decimals?: number;
  };
  /** High to low. One list, or one list per standard id. */
  categories?: ScoreCategory[] | Record<string, ScoreCategory[]>;
  categoryLabel?: string;
  /** Category of a single event by its points, high to low. */
  eventCategories?: ScoreCategory[];
  url?: string;
  urlLabel?: string;
  footnote?: string;
};

/* ── Compiling the tables ────────────────────────────────────────────────── */

type Row = { points: number; result: number };
type Group = { id: string; label: string };
export type Who = { standard?: string; sex?: string; age?: string };

export type CompiledOption = Required<Pick<ScoreOption, "id" | "label" | "kind" | "direction" | "below" | "decimals" | "rounding">> &
  Pick<ScoreOption, "unit" | "help" | "parts"> & {
    /** Best row first, keyed "standard|sex|age" with * for everyone. */
    columns: Map<string, Row[]>;
    only: Set<string> | null;
  };
export type CompiledEvent = { id: string; label: string; help?: string; minimum?: PerStandard<number>; options: CompiledOption[] };
export type CompiledScore = {
  props: ScoreCalculatorProps;
  standards: ScoreStandard[];
  sexes: Group[];
  ages: Group[];
  events: CompiledEvent[];
  /** Mistakes in the data. The page ignores them, the checker reports them. */
  problems: string[];
};

const SEX_LABELS = new Map([["M", "Male"], ["F", "Female"]]);
const group = (g: ScoreGroup): Group =>
  typeof g === "string" ? { id: g, label: SEX_LABELS.get(g) ?? g } : { id: g.id, label: g.label ?? SEX_LABELS.get(g.id) ?? g.id };

const perStandard = <T>(v: PerStandard<T> | undefined, standard?: string): T | undefined =>
  v !== null && typeof v === "object" ? (v as Record<string, T>)[standard ?? ""] : v;

/** Turns "M 17-21,22-26" into the keys "*|M|17-21" and "*|M|22-26". */
function columnKeys(key: string, c: Pick<CompiledScore, "standards" | "sexes" | "ages">): string[] | string {
  const sets = [c.standards, c.sexes, c.ages].map((list) => new Set(list.map((x) => x.id)));
  const parts: string[][] = [["*"], ["*"], ["*"]];
  for (const token of key.split(/[\s|]+/).filter((t) => t && !/^(all|\*)$/i.test(t))) {
    const ids = token.split(",");
    const slot = sets.findIndex((s) => ids.every((id) => s.has(id)));
    if (slot < 0) return `"${token}" is not a known sex, age group or standard`;
    parts[slot] = ids;
  }
  return parts[0]!.flatMap((s) => parts[1]!.flatMap((x) => parts[2]!.map((a) => `${s}|${x}|${a}`)));
}

function compileOption(o: ScoreOption, c: CompiledScore): CompiledOption {
  const kind = o.kind ?? "reps";
  const direction = o.direction ?? (kind === "time" || kind === "ratio" ? "lower" : "higher");
  const problem = (m: string) => c.problems.push(`${o.label}: ${m}`);
  const columns = new Map<string, Row[]>();

  const add = (key: string, points: Cell[], results: Cell[]) => {
    const keys = columnKeys(key, c);
    if (typeof keys === "string") return problem(`column "${key}": ${keys}`);
    if (points.length !== results.length) problem(`column "${key}" has ${results.length} results for ${points.length} point values`);
    const rows: Row[] = [];
    points.forEach((p, i) => {
      const [pts, result] = [parseCell(p), parseCell(results[i])];
      if (typeof pts !== "number") return; // reported once by the points check
      if (result === undefined) problem(`column "${key}": cannot read "${results[i]}" at ${pts} points`);
      if (typeof result === "number") rows.push({ points: pts, result });
    });
    rows.sort((a, b) => b.points - a.points);
    rows.forEach((r, i) => {
      const above = rows[i - 1];
      if (!above || (direction === "higher" ? r.result < above.result : r.result > above.result)) return;
      const show = (x: Row) => `${resultText({ kind, unit: o.unit }, x.result)} for ${x.points}`;
      problem(
        `column "${key}" is out of order: ${show(above)} points, then ${show(r)} points. ` +
          `Fix the cell, put - in the row that is not used, or set "direction" (now "${direction}")`,
      );
    });
    if (!rows.length) problem(`column "${key}" is empty`);
    for (const k of keys) {
      if (columns.has(k)) problem(`column "${key}" is given twice`);
      columns.set(k, rows);
    }
  };

  let points: Cell[] = [];
  if (o.rows) {
    const heads = o.columns ?? c.props.columns ?? ["all"];
    const rows = o.rows.map((r) => (typeof r === "string" ? r.trim().split(/\s+/) : r));
    points = rows.map((r) => r[0] ?? null);
    for (const r of rows) if (r.length !== heads.length + 1) problem(`row "${r.join(" ")}" has ${r.length - 1} results for ${heads.length} columns`);
    heads.forEach((h, i) => add(h, points, rows.map((r) => r[i + 1] ?? null)));
  } else if (o.results) {
    points = expandList(o.points ?? c.props.points ?? []);
    for (const [key, spec] of Object.entries(o.results)) add(key, points, expandList(spec));
  } else problem("has no table: give rows, or points and results");

  const values = points.map(parseCell);
  values.forEach((v, i) => {
    if (typeof v !== "number") problem(`cannot read the points value "${points[i]}"`);
  });
  const nums = values.filter((v): v is number => typeof v === "number");
  const down = (nums[0] ?? 0) > (nums[nums.length - 1] ?? 0);
  nums.forEach((v, i) => {
    const before = nums[i - 1];
    if (before !== undefined && (down ? v >= before : v <= before)) problem(`points are out of order: ${before}, then ${v}`);
  });

  let only: Set<string> | null = null;
  if (o.onlyFor) {
    only = new Set();
    for (const key of o.onlyFor) {
      const keys = columnKeys(key, c);
      if (typeof keys === "string") problem(`onlyFor: ${keys}`);
      else keys.forEach((k) => only!.add(k));
    }
  }

  return {
    id: o.id,
    label: o.label,
    kind,
    direction,
    unit: o.unit,
    help: o.help,
    parts: o.parts,
    below: o.below ?? 0,
    decimals: o.decimals ?? 3,
    rounding: o.rounding ?? "down",
    columns,
    only,
  };
}

export function compileScore(props: ScoreCalculatorProps): CompiledScore {
  const c: CompiledScore = {
    props,
    standards: props.standards ?? [],
    sexes: (props.sexes ?? []).map(group),
    ages: (props.ages ?? []).map(group),
    events: [],
    problems: [],
  };
  c.events = (props.events ?? []).map((e) => ({
    id: e.id,
    label: e.label,
    help: e.help,
    minimum: e.minimum,
    options: (e.alternatives?.map((o) => ({ onlyFor: e.onlyFor, ...o })) ?? [e]).map((o) => compileOption(o, c)),
  }));
  return c;
}

/* ── Finding the right column ────────────────────────────────────────────── */

/** The columns that fit a person, the most specific one first. */
function keysFor(c: CompiledScore, who: Who): string[] {
  const s = c.standards.find((x) => x.id === who.standard);
  const [sex, age] = [s?.sex ?? who.sex ?? "*", s?.age ?? who.age ?? "*"];
  const pair = (v: string) => (v === "*" ? ["*"] : [v, "*"]);
  return pair(who.standard ?? "*").flatMap((x) => pair(sex).flatMap((y) => pair(age).map((z) => `${x}|${y}|${z}`)));
}

function columnFor(c: CompiledScore, o: CompiledOption, who: Who): Row[] | undefined {
  const key = keysFor(c, who).find((k) => o.columns.has(k));
  return key === undefined ? undefined : o.columns.get(key);
}

const isOpen = (c: CompiledScore, o: CompiledOption, who: Who) => !o.only || keysFor(c, who).some((k) => o.only!.has(k));

/** Events and exercises that this person can do. */
export const eventsFor = (c: CompiledScore, who: Who): CompiledEvent[] =>
  c.events
    .map((e) => ({ ...e, options: e.options.filter((o) => isOpen(c, o, who)) }))
    .filter((e) => e.options.length > 0);

/** Finds the age group of an age in years. */
export const ageGroupOf = (c: CompiledScore, years: number) =>
  c.ages.find((a) => {
    const r = parseRange(a.id);
    return r && inRange(years, r);
  })?.id;

/* ── Reading and writing one result ──────────────────────────────────────── */

export function readResult(o: CompiledOption, text: string): Parsed | null {
  const t = text.trim();
  if (o.kind === "ratio") {
    const [a = "", b = ""] = t.split("/");
    if (!a.trim() && !b.trim()) return null;
    const [x, y] = [parseNumber(a), parseNumber(b)];
    if (!x.ok || !y.ok || !(x.value > 0) || !(y.value > 0)) return { ok: false, error: "Fill in both measurements." };
    return { ok: true, value: (o.rounding === "down" ? floorTo : roundTo)(x.value / y.value, o.decimals) };
  }
  if (!t) return null;
  const p = o.kind === "time" || (o.kind === "seconds" && t.includes(":")) ? parseTime(t) : parseMeasure(t, o.unit);
  if (!p.ok) return p;
  if (p.value < 0) return { ok: false, error: "The result cannot be below 0." };
  if (o.kind === "reps" && !Number.isInteger(p.value)) return { ok: false, error: "Count whole repetitions only." };
  return p;
}

/** A result with its unit: "13:22", "340 lb", "1.5 seconds". */
function resultText(o: Pick<ScoreOption, "kind" | "unit" | "decimals">, value: number): string {
  if (o.kind === "time") return formatTime(value);
  if (o.kind === "ratio") return formatNumber(value, o.decimals ?? 3, true);
  const unit = o.unit ?? (o.kind === "seconds" ? "seconds" : o.kind === "reps" ? (value === 1 ? "rep" : "reps") : "");
  return `${formatNumber(value, 3)}${unit && ` ${unit}`}`;
}

/** A result to reach: "13:22 or faster", "60 reps or more". */
function targetText(o: CompiledOption, value: number): string {
  const timed = o.kind === "time" || o.kind === "seconds";
  const better =
    o.direction === "lower" ? (timed ? "or faster" : "or less") : timed ? "or longer" : o.kind === "distance" ? "or farther" : "or more";
  return `${resultText(o, value)} ${better}`;
}

/** The easiest result that is worth at least these points. */
const easiest = (rows: Row[], points: number) => rows.filter((r) => r.points >= points).at(-1);

/* ── The report ──────────────────────────────────────────────────────────── */

export type ScoreInput = Who & {
  /** Raw text per event id. A ratio is "34/70". */
  values: Record<string, string>;
  /** Chosen exercise per event id. Default: the first one. */
  choices?: Record<string, string>;
};

export type EventReport = {
  id: string;
  label: string;
  option: CompiledOption;
  state: "empty" | "invalid" | "no-table" | "scored";
  error?: string;
  /** The result as it was read, for example "13:22". */
  result?: string;
  points?: number;
  max: number;
  minimum?: number;
  belowMinimum: boolean;
  /** Result needed for the minimum and for full points. */
  toPass?: string;
  toMax?: string;
  category?: string;
  /** The next row up that is worth more. */
  next?: { points: number; result: string };
};

export type ScoreReport = {
  /** "scored" = complete, but the test has no pass mark. */
  status: "empty" | "incomplete" | "pass" | "fail" | "scored";
  events: EventReport[];
  entered: number;
  missing: string[];
  /** Total of the events entered so far. For an average, only once all are in. */
  total?: number;
  maximum: number;
  minimum?: number;
  category?: ScoreCategory;
  /** Category the points would give if no event were below its minimum. */
  onPoints?: ScoreCategory;
  reasons: string[];
  /** The event with the smallest share of its points, when one stands out. */
  weakest?: EventReport;
  next?: { label: string; min: number; gap: number; ways: { label: string; result: string }[] };
};

export function chosenOption(e: CompiledEvent, choices?: Record<string, string>): CompiledOption {
  return e.options.find((o) => o.id === choices?.[e.id]) ?? e.options[0]!;
}

export const categoriesFor = (props: ScoreCalculatorProps, standard?: string): ScoreCategory[] =>
  (Array.isArray(props.categories) ? props.categories : props.categories?.[standard ?? ""]) ?? [];

export function scoreReport(c: CompiledScore, input: ScoreInput): ScoreReport {
  const { method = "sum", decimals = 2, ...total } = c.props.total ?? {};
  const events = eventsFor(c, input).map((e): EventReport & { rows: Row[] } => {
    const option = chosenOption(e, input.choices);
    const rows = columnFor(c, option, input) ?? [];
    const minimum = perStandard(e.minimum, input.standard);
    const max = rows[0]?.points ?? 0;
    const pass = minimum === undefined ? undefined : easiest(rows, minimum);
    const base = {
      id: e.id,
      label: e.label,
      option,
      rows,
      max,
      minimum,
      belowMinimum: false,
      toPass: pass && targetText(option, pass.result),
      toMax: rows[0] && targetText(option, rows[0].result),
    };
    if (!rows.length) return { ...base, state: "no-table" };
    const read = readResult(option, input.values[e.id] ?? "");
    if (!read) return { ...base, state: "empty" };
    if (!read.ok) return { ...base, state: "invalid", error: read.error };
    const reached = (r: Row) => (option.direction === "higher" ? read.value >= r.result : read.value <= r.result);
    const points = rows.find(reached)?.points ?? option.below;
    const up = rows.filter((r) => r.points > points).at(-1);
    return {
      ...base,
      state: "scored",
      result: resultText(option, read.value),
      points,
      belowMinimum: minimum !== undefined && points < minimum,
      category: c.props.eventCategories?.find((k) => points >= k.min)?.label,
      next: up && { points: up.points, result: targetText(option, up.result) },
    };
  });

  const scored = events.filter((e) => e.state === "scored");
  const complete = scored.length === events.length && events.length > 0;
  const share = method === "average" ? events.length : 1;
  const sum = scored.reduce((n, e) => n + (e.points ?? 0), 0);
  const value = method === "average" && !complete ? undefined : scored.length ? roundTo(sum / share, decimals) : undefined;
  const minimum = perStandard(total.minimum, input.standard);
  const failed = events.filter((e) => e.belowMinimum);
  const short = complete && minimum !== undefined && value !== undefined && value < minimum;

  const reasons = failed.map(
    (e) => `${e.label} is below the minimum of ${formatNumber(e.minimum!)} points${e.toPass ? ` (${e.toPass})` : ""}.`,
  );
  if (short) reasons.push(`The total is ${formatNumber(minimum - value)} points below the minimum of ${formatNumber(minimum)}.`);

  const report: ScoreReport = {
    status: !scored.length
      ? "empty"
      : failed.length || short
        ? "fail"
        : !complete
          ? "incomplete"
          : minimum !== undefined || events.some((e) => e.minimum !== undefined)
            ? "pass"
            : "scored",
    events: events.map(({ rows: _rows, ...e }) => e),
    entered: scored.length,
    missing: events.filter((e) => e.state !== "scored").map((e) => e.label),
    total: value,
    maximum: total.maximum ?? roundTo(events.reduce((n, e) => n + e.max, 0) / share, decimals),
    minimum,
    reasons,
  };
  if (!complete || value === undefined) return report;

  const portion = (e: EventReport) => (e.points ?? 0) / (e.max || 1);
  const [low, second] = [...report.events].sort((a, b) => portion(a) - portion(b));
  if (low && second && portion(low) < portion(second)) report.weakest = low;

  const categories = categoriesFor(c.props, input.standard);
  const reachedCategory = categories.find((k) => value >= k.min);
  if (failed.length) return { ...report, onPoints: reachedCategory };
  report.category = reachedCategory;

  const goals = [...categories, ...(minimum === undefined ? [] : [{ label: "the minimum total", min: minimum }])].filter((g) => g.min > value);
  const goal = goals.sort((a, b) => a.min - b.min)[0];
  if (goal) {
    const gap = roundTo(goal.min - value, 2);
    report.next = {
      label: goal.label,
      min: goal.min,
      gap,
      ways: events.flatMap((e) => {
        const r = easiest(e.rows, (e.points ?? 0) + gap * share);
        return r ? [{ label: e.label, result: targetText(e.option, r.result) }] : [];
      }),
    };
  }
  return report;
}

/* ── Checks for tools/validate_guides.mjs ────────────────────────────────── */

function duplicates(ids: string[]): string[] {
  return [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
}

export function scoreProblems(props: ScoreCalculatorProps): string[] {
  const c = compileScore(props);
  const out = [...c.problems];
  const standards: (ScoreStandard | undefined)[] = c.standards.length ? c.standards : [undefined];
  const sexes: (string | undefined)[] = c.sexes.length ? c.sexes.map((x) => x.id) : [undefined];
  const ages: (string | undefined)[] = c.ages.length ? c.ages.map((x) => x.id) : [undefined];

  if (!c.events.length) out.push("has no events");
  for (const [name, ids] of [
    ["standard", c.standards.map((x) => x.id)],
    ["sex", c.sexes.map((x) => x.id)],
    ["age group", c.ages.map((x) => x.id)],
    ["event or exercise", c.events.flatMap((e) => (e.options.length > 1 ? [e.id, ...e.options.map((o) => o.id)] : [e.id]))],
  ] as const) {
    for (const id of duplicates([...ids])) out.push(`${name} id "${id}" is used twice`);
    for (const id of ids) if (!id || /[\s,|]/.test(id)) out.push(`${name} id "${id}" may not be empty or contain spaces, commas or |`);
  }
  for (const s of c.standards) {
    if (s.sex && !sexes.includes(s.sex)) out.push(`standard "${s.id}" uses unknown sex "${s.sex}"`);
    if (s.age && !ages.includes(s.age)) out.push(`standard "${s.id}" uses unknown age group "${s.age}"`);
  }

  // Ages must follow each other without a hole or an overlap.
  const ranges = c.ages.map((a) => ({ id: a.id, r: parseRange(a.id) }));
  if (props.askAge) for (const { id, r } of ranges) if (!r) out.push(`age group "${id}" is not a range, and askAge needs ranges such as 17-21 or 62+`);
  ranges.forEach(({ id, r }, i) => {
    const before = ranges[i - 1];
    if (!r || !before?.r || r.loOpen || before.r.hiOpen) return;
    if (r.lo !== before.r.hi + 1) out.push(`age groups ${before.id} and ${id} do not follow each other`);
  });

  // Every person needs a column in every event, with the minimum inside it.
  const maxima = new Set<number>();
  for (const s of standards) {
    for (const sex of sexes) {
      for (const age of ages) {
        const who: Who = { standard: s?.id, sex, age };
        const name = [s?.sex ?? sex, s?.age ?? age, s?.id].filter(Boolean).join(" ") || "everyone";
        const open = eventsFor(c, who);
        let max = 0;
        for (const e of open) {
          let best = 0;
          for (const o of e.options) {
            const rows = columnFor(c, o, who);
            if (!rows) out.push(`${o.label}: no column for ${name}`);
            else {
              const top = rows[0]?.points ?? 0;
              const min = perStandard(e.minimum, s?.id);
              best = Math.max(best, top);
              if (min !== undefined && rows.length && top < min) out.push(`${o.label}: the minimum of ${min} points cannot be reached by ${name}`);
            }
          }
          max += best;
        }
        maxima.add(roundTo(props.total?.method === "average" ? max / Math.max(1, open.length) : max, props.total?.decimals ?? 2));
      }
    }
  }
  const top = Math.max(...maxima);
  const written = props.total?.maximum;
  if (written !== undefined && (top > written || !maxima.has(written))) out.push(`total.maximum is ${written}, but the tables add up to ${top}`);

  for (const s of standards) {
    const label = s ? ` (${s.id})` : "";
    const list = categoriesFor(props, s?.id);
    list.forEach((k, i) => {
      const before = list[i - 1];
      if (typeof k.min !== "number") out.push(`category "${k.label}"${label} has no min`);
      else if (before && k.min >= before.min) out.push(`categories${label} are out of order: "${before.label}" ${before.min}, then "${k.label}" ${k.min}. List them high to low`);
      if (k.min > top) out.push(`category "${k.label}"${label} needs ${k.min}, but the most anyone can get is ${top}`);
    });
    const min = perStandard(props.total?.minimum, s?.id);
    if (min !== undefined && min > top) out.push(`the minimum total${label} is ${min}, but the most anyone can get is ${top}`);
  }
  (props.eventCategories ?? []).forEach((k, i, list) => {
    const before = list[i - 1];
    if (typeof k.min !== "number") out.push(`event category "${k.label}" has no min`);
    else if (before && k.min >= before.min) out.push(`eventCategories are out of order: "${before.label}" ${before.min}, then "${k.label}" ${k.min}. List them high to low`);
  });
  const ids = new Set(c.standards.map((s) => s.id));
  const keyed: [string, unknown][] = [
    ["categories", Array.isArray(props.categories) ? undefined : props.categories],
    ["total.minimum", props.total?.minimum],
    ...(props.events ?? []).map((e): [string, unknown] => [`${e.label} minimum`, e.minimum]),
  ];
  for (const [name, v] of keyed) {
    if (!v || typeof v !== "object") continue;
    for (const id of Object.keys(v)) if (!ids.has(id)) out.push(`${name} names unknown standard "${id}"`);
    for (const id of ids) if (!(id in v)) out.push(`${name} has no entry for standard "${id}"`);
  }
  return [...new Set(out)];
}

/** Text version of a report, for tools/gems/try_calculator.mjs. */
export function scoreText(c: CompiledScore, input: ScoreInput): string {
  const r = scoreReport(c, input);
  const lines = r.events.map((e) => {
    const name = e.label === e.option.label ? e.label : `${e.label} (${e.option.label})`;
    const need = [e.toPass && `minimum ${e.toPass}`, e.toMax && `full points ${e.toMax}`].filter(Boolean).join(", ");
    if (e.state !== "scored") return `${name}: ${e.error ?? (e.state === "empty" ? "not entered" : "no table for this group")}${need && ` [${need}]`}`;
    const next = e.next ? `, next ${e.next.points} points at ${e.next.result}` : "";
    return `${name}: ${e.result} = ${formatNumber(e.points!)} of ${formatNumber(e.max)} points${e.category ? `, ${e.category}` : ""}${e.belowMinimum ? ", BELOW MINIMUM" : ""}${next} [${need}]`;
  });
  if (r.total !== undefined) lines.push(`${c.props.total?.label ?? "Total"}: ${formatNumber(r.total)} of ${formatNumber(r.maximum)}`);
  lines.push(`Status: ${r.status}${r.status === "incomplete" ? ` (still to enter: ${listText(r.missing)})` : ""}`);
  if (r.category) lines.push(`Category: ${r.category.label}${r.category.text ? `. ${r.category.text}` : ""}`);
  if (r.onPoints) lines.push(`On points alone: ${r.onPoints.label}`);
  lines.push(...r.reasons);
  if (r.weakest) lines.push(`Weakest event: ${r.weakest.label}`);
  if (r.next) lines.push(`${formatNumber(r.next.gap)} points to ${r.next.label} (${formatNumber(r.next.min)})${r.next.ways.map((w) => `\n  ${w.label}: ${w.result}`).join("")}`);
  return lines.join("\n");
}
