/**
 * Logic of the formula calculator. Formulas come from the frontmatter as text
 * and run in the small language below: it knows numbers, text, the inputs, the
 * lookup tables and a fixed list of functions, and nothing else. There is no
 * eval and no Function, so a formula cannot reach the page or the browser.
 *
 *   + - * / ^ ( )   < <= > >= == !=   and or   if(cond, a, b)
 *   log10 sqrt abs min max round floor ceil (the last three take optional decimals)
 */

import {
  type Cell,
  type Tone,
  ceilTo,
  convertUnit,
  floorTo,
  formatNumber,
  formatTime,
  inRange,
  isBlank,
  listText,
  otherUnit,
  parseCell,
  parseMeasure,
  parseRange,
  parseTime,
  roundTo,
} from "./calc-values";

/* ── Props ───────────────────────────────────────────────────────────────── */

export type FormulaInput = {
  /** Name used in formulas. */
  id: string;
  label: string;
  help?: string;
  /** With options the input is a dropdown. A plain string is both label and value. */
  options?: (string | { label: string; value: string | number })[];
  /** "time" reads mm:ss and hands seconds to the formula. */
  kind?: "number" | "time";
  unit?: string;
  min?: number;
  max?: number;
  /** Whole numbers only. */
  whole?: boolean;
  /** Length in inches: show a feet box and an inches box. */
  feet?: boolean;
  placeholder?: string;
  /** Value before the reader touches it. */
  default?: string | number;
  /** Value of an empty box, for example 0 in a list of points. */
  emptyAs?: number;
  /** Left empty, only the results that use it are missing. */
  optional?: boolean;
  /** Formula. The input is hidden, and has no value, when it is not true. */
  showIf?: string;
};

/**
 * Called in a formula as name(row, column part, column part). The last cells
 * of a row are the values, everything before them is the row key. Keys can be
 * exact ("M", "68") or ranges ("17-20", "40+", "<25").
 */
export type FormulaTable = { columns?: string[]; rows: (string | Cell[])[] };

export type FormulaBand = {
  /** Matches up to and including this value. */
  upTo?: number;
  /** Formula; `value` is the result. A band with neither `upTo` nor `when` takes the rest. */
  when?: string;
  badge: string;
  tone?: Tone;
  /** May use {id} for the value of an input or result. */
  text?: string;
};

export type FormulaResult = {
  id: string;
  label: string;
  formula: string;
  unit?: string;
  prefix?: string;
  /** Default 1. */
  decimals?: number;
  format?: "number" | "time";
  note?: string;
  /** A step for later formulas, not shown. */
  hidden?: boolean;
  /** Formula. The result is skipped, and has no value, when it is not true. */
  showIf?: string;
  bands?: FormulaBand[];
};

export type FormulaCalculatorProps = {
  title?: string;
  prompt?: string;
  inputs: FormulaInput[];
  tables?: Record<string, FormulaTable>;
  /** Stops the results with a message, for example when the neck is larger than the waist. */
  checks?: { when: string; text: string }[];
  results: FormulaResult[];
  /** false hides the US / metric switch. Default: shown when an input is in in, ft, mi, cm, m, km, lb or kg. */
  unitSwitch?: boolean;
  url?: string;
  urlLabel?: string;
  footnote?: string;
};

/* ── Parsing ─────────────────────────────────────────────────────────────── */

export type Value = number | string;
export type Node =
  | { t: "value"; v: Value }
  | { t: "name"; n: string }
  | { t: "call"; n: string; args: Node[] }
  | { t: "neg"; a: Node }
  | { t: "op"; op: string; a: Node; b: Node };

type Token = { k: "number" | "text" | "name" | "op"; v: string };

function tokenize(source: string): Token[] {
  const out: Token[] = [];
  const src = source.replace(/[−–]/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/≤/g, "<=").replace(/≥/g, ">=");
  const re = /\s*(?:(\d+(?:\.\d+)?|\.\d+)|"([^"]*)"|'([^']*)'|([A-Za-z_]\w*)|(<=|>=|==|!=|[-+*/^(),<>=]))/y;
  while (src.slice(re.lastIndex).trim()) {
    const at = re.lastIndex;
    const m = re.exec(src);
    if (!m) throw new Error(`cannot read "${src.slice(at).trim().slice(0, 12)}"`);
    if (m[1] !== undefined) out.push({ k: "number", v: m[1] });
    else if (m[2] !== undefined || m[3] !== undefined) out.push({ k: "text", v: m[2] ?? m[3]! });
    else if (m[4] !== undefined) out.push(m[4] === "and" || m[4] === "or" ? { k: "op", v: m[4] } : { k: "name", v: m[4] });
    else out.push({ k: "op", v: m[5] === "=" ? "==" : m[5]! });
  }
  return out;
}

/** Binary operators from loosest to tightest. ^ and the minus sign are handled apart. */
const LEVELS = [["or"], ["and"], ["==", "!=", "<", "<=", ">", ">="], ["+", "-"], ["*", "/"]];
const COMPARE = 2;

/** Turns a formula into a tree. Throws an Error with a readable message. */
export function parseFormula(source: string): Node {
  const tokens = tokenize(String(source));
  let i = 0;
  const isOp = (v: string) => tokens[i]?.k === "op" && tokens[i]?.v === v;
  const need = (v: string) => {
    if (!isOp(v)) throw new Error(`expected "${v}" ${tokens[i] ? `before "${tokens[i]!.v}"` : "at the end"}`);
    i++;
  };

  const level = (n: number): Node => {
    const ops = LEVELS[n];
    if (!ops) return unary();
    let a = level(n + 1);
    while (ops.some(isOp)) {
      const op = tokens[i++]!.v;
      a = { t: "op", op, a, b: level(n + 1) };
      if (n === COMPARE) break; // a < b < c is not a comparison; join two with "and"
    }
    return a;
  };
  const unary = (): Node => {
    if (isOp("-")) {
      i++;
      return { t: "neg", a: unary() };
    }
    if (isOp("+")) {
      i++;
      return unary();
    }
    const a = primary();
    if (!isOp("^")) return a;
    i++;
    return { t: "op", op: "^", a, b: unary() };
  };
  const primary = (): Node => {
    const token = tokens[i++];
    if (!token) throw new Error("the formula stops too early");
    if (token.k === "number") return { t: "value", v: Number(token.v) };
    if (token.k === "text") return { t: "value", v: token.v };
    if (token.k === "name") {
      if (!isOp("(")) return { t: "name", n: token.v };
      i++;
      const args: Node[] = [];
      if (!isOp(")")) {
        args.push(level(0));
        while (isOp(",")) {
          i++;
          args.push(level(0));
        }
      }
      need(")");
      return { t: "call", n: token.v, args };
    }
    if (token.v !== "(") throw new Error(`unexpected "${token.v}"`);
    const a = level(0);
    need(")");
    return a;
  };

  const tree = level(0);
  if (tokens[i]) throw new Error(`unexpected "${tokens[i]!.v}"`);
  return tree;
}

/* ── Evaluating ──────────────────────────────────────────────────────────── */

/** An input the formula needs has no value yet. */
export class MissingInput extends Error {
  constructor(readonly id: string) {
    super(`needs ${id}`);
  }
}
/** The numbers do not work in the formula, for example a logarithm of a negative number. */
export class NoResult extends Error {}
/** A mistake by the writer: text where a number belongs, or a lookup outside its table. */
export class DataError extends Error {}

type Fn = { args: [number, number]; run: (...n: number[]) => number };
const FUNCTIONS = new Map<string, Fn>([
  ["log10", { args: [1, 1], run: Math.log10 }],
  ["sqrt", { args: [1, 1], run: Math.sqrt }],
  ["abs", { args: [1, 1], run: Math.abs }],
  ["min", { args: [1, 50], run: Math.min }],
  ["max", { args: [1, 50], run: Math.max }],
  ["round", { args: [1, 2], run: roundTo }],
  ["floor", { args: [1, 2], run: floorTo }],
  ["ceil", { args: [1, 2], run: ceilTo }],
]);
const RESERVED = new Set([...FUNCTIONS.keys(), "if", "and", "or", "value"]);

type CompiledTable = { columns: string[]; rows: { key: string; cells: (Value | null)[] }[] };
type Env = { get: (id: string) => Value; tables: Map<string, CompiledTable> };

const number = (v: Value): number => {
  if (typeof v !== "number") throw new DataError(`"${v}" is text, a number is needed`);
  return v;
};

function matches(key: string, arg: Value): boolean {
  if (key === "*" || key.toLowerCase() === "all" || key === String(arg)) return true;
  const range = typeof arg === "number" ? parseRange(key) : null;
  return !!range && inRange(arg as number, range);
}

function lookup(name: string, table: CompiledTable, args: Value[]): Value {
  const [rowArg, ...colArgs] = args;
  const col = colArgs.length
    ? table.columns.findIndex((c) => {
        const parts = colArgs.length === 1 ? [c] : c.split(/[\s|]+/);
        return parts.length === colArgs.length && parts.every((p, i) => matches(p, colArgs[i]!));
      })
    : 0;
  if (col < 0) throw new DataError(`table "${name}" has no column for ${colArgs.join(" ")}`);
  const row = table.rows.find((r) => matches(r.key, rowArg!));
  const cell = row?.cells[col];
  if (cell === undefined || cell === null) throw new DataError(`table "${name}" has no value for ${args.join(", ")}`);
  return cell;
}

export function evaluate(node: Node, env: Env): Value {
  switch (node.t) {
    case "value":
      return node.v;
    case "name":
      return env.get(node.n);
    case "neg":
      return -number(evaluate(node.a, env));
    case "call": {
      if (node.n === "if") return evaluate(number(evaluate(node.args[0]!, env)) ? node.args[1]! : node.args[2]!, env);
      const args = node.args.map((a) => evaluate(a, env));
      const table = env.tables.get(node.n);
      if (table) return lookup(node.n, table, args);
      const fn = FUNCTIONS.get(node.n);
      if (!fn) throw new DataError(`unknown function ${node.n}`);
      return finite(fn.run(...args.map(number)));
    }
    case "op": {
      const left = evaluate(node.a, env);
      if (node.op === "and") return number(left) && number(evaluate(node.b, env)) ? 1 : 0;
      if (node.op === "or") return number(left) || number(evaluate(node.b, env)) ? 1 : 0;
      const right = evaluate(node.b, env);
      if (node.op === "==" || node.op === "!=") {
        if (typeof left !== typeof right) throw new DataError(`"${left}" and "${right}" are text and number, so they are never equal`);
        const same = typeof left === "number" ? Math.abs(left - (right as number)) < 1e-9 : left === right;
        return same === (node.op === "==") ? 1 : 0;
      }
      const [a, b] = [number(left), number(right)];
      switch (node.op) {
        case "+":
          return finite(a + b);
        case "-":
          return finite(a - b);
        case "*":
          return finite(a * b);
        case "/":
          return finite(a / b);
        case "^":
          return finite(a ** b);
        case "<":
          return a < b ? 1 : 0;
        case "<=":
          return a <= b ? 1 : 0;
        case ">":
          return a > b ? 1 : 0;
        default:
          return a >= b ? 1 : 0;
      }
    }
  }
}

function finite(n: number): number {
  if (!Number.isFinite(n)) throw new NoResult("no result");
  return n;
}

/** Every name, call and comparison in a tree, for the checks. */
function walk(node: Node, visit: (n: Node) => void): void {
  visit(node);
  if (node.t === "neg") walk(node.a, visit);
  if (node.t === "call") node.args.forEach((a) => walk(a, visit));
  if (node.t === "op") {
    walk(node.a, visit);
    walk(node.b, visit);
  }
}

/* ── Compiling the props ─────────────────────────────────────────────────── */

type Option = { label: string; value: Value };
export type CompiledInput = Omit<FormulaInput, "options" | "showIf"> & { options?: Option[]; showIf?: Node };
type CompiledBand = FormulaBand & { test?: Node };
type CompiledResult = Omit<FormulaResult, "bands" | "showIf"> & { tree: Node; bands: CompiledBand[]; showIf?: Node };
export type CompiledFormulas = {
  props: FormulaCalculatorProps;
  inputs: CompiledInput[];
  results: CompiledResult[];
  checks: { test: Node; text: string }[];
  tables: Map<string, CompiledTable>;
  /** Mistakes in the data. The page ignores them, the checker reports them. */
  problems: string[];
};

const FAILED: Node = { t: "call", n: "", args: [] };

export function compileFormulas(props: FormulaCalculatorProps): CompiledFormulas {
  const problems: string[] = [];
  const parse = (source: string, where: string): Node => {
    try {
      return parseFormula(source);
    } catch (e) {
      problems.push(`${where}: ${(e as Error).message} in "${source}"`);
      return FAILED;
    }
  };

  const tables = new Map<string, CompiledTable>();
  for (const [name, t] of Object.entries(props.tables ?? {})) {
    const width = t.columns?.length ?? 1;
    const rows = (t.rows ?? []).map((r) => {
      const cells = typeof r === "string" ? r.trim().split(/\s+/) : r;
      if (cells.length < width + 1 || (typeof r !== "string" && cells.length !== width + 1))
        problems.push(`table "${name}": row "${cells.join(" ")}" needs a key and ${width} value${width === 1 ? "" : "s"}`);
      const key = cells.slice(0, Math.max(1, cells.length - width)).join(" ");
      return { key, cells: cells.slice(-width).map((c): Value | null => (isBlank(c) ? null : (parseCell(c) ?? String(c)))) };
    });
    if (!rows.length) problems.push(`table "${name}" has no rows`);
    tables.set(name, { columns: t.columns ?? ["all"], rows });
  }

  return {
    props,
    tables,
    problems,
    inputs: (props.inputs ?? []).map((x) => ({
      ...x,
      options: x.options?.map((o) => (typeof o === "string" ? { label: o, value: o } : o)),
      showIf: x.showIf === undefined ? undefined : parse(x.showIf, `input "${x.id}" showIf`),
    })),
    checks: (props.checks ?? []).map((k, i) => ({ test: parse(k.when, `check ${i + 1}`), text: k.text })),
    results: (props.results ?? []).map((r) => ({
      ...r,
      tree: parse(r.formula, `result "${r.id}"`),
      showIf: r.showIf === undefined ? undefined : parse(r.showIf, `result "${r.id}" showIf`),
      bands: (r.bands ?? []).map((b) => ({ ...b, test: b.when === undefined ? undefined : parse(b.when, `band "${b.badge}"`) })),
    })),
  };
}

/* ── Reading inputs and writing results ──────────────────────────────────── */

type Read = { value: Value } | { error: string } | null;

/** Reads one input. Text may carry the other unit ("177.8 cm") or feet and inches (5'10"). */
export function readInput(input: CompiledInput, raw: string): Read {
  const text = raw.trim();
  if (input.options) {
    const o = input.options.find((x) => String(x.value) === text) ?? input.options.find((x) => x.label === text);
    return o ? { value: o.value } : text ? { error: "Pick one of the options." } : null;
  }
  if (!text) return input.emptyAs === undefined ? null : { value: input.emptyAs };
  const time = input.kind === "time";
  const p = time ? { ...parseTime(text), typed: "" } : parseMeasure(text, input.unit);
  if (!p.ok) return { error: p.error };
  if (input.whole && !Number.isInteger(p.value)) return { error: "Use a whole number." };
  const { min = -Infinity, max = Infinity } = input;
  if (p.value >= min && p.value <= max) return { value: p.value };
  const show = (n: number) => (time ? formatTime(n) : withUnit(formatNumber(convertUnit(n, input.unit ?? "", p.typed), 1), p.typed));
  if (max === Infinity) return { error: `Use ${show(min)} or more.` };
  if (min === -Infinity) return { error: `Use ${show(max)} or less.` };
  return { error: `Use a value from ${show(min)} to ${show(max)}.` };
}

const withUnit = (text: string, unit?: string) => (!unit ? text : unit.startsWith("%") ? `${text}${unit}` : `${text} ${unit}`);

function resultText(r: Pick<FormulaResult, "unit" | "prefix" | "decimals" | "format">, value: Value, switched: boolean, fixed = true): string {
  if (typeof value === "string") return value;
  if (r.format === "time") return formatTime(value);
  const other = switched ? otherUnit(r.unit) : undefined;
  const n = other ? convertUnit(value, r.unit!, other) : value;
  const digits = formatNumber(Math.abs(n), r.decimals ?? (fixed || other ? 1 : 2), fixed);
  const sign = n < 0 && /[1-9]/.test(digits) ? "-" : "";
  return `${sign}${r.prefix ?? ""}${withUnit(digits, other ?? r.unit)}`;
}

export type ResultRow = { id: string; label: string; value: string; note?: string; badge?: string; tone?: Tone; text?: string };
export type FormulaReport = {
  /** Inputs shown for the current choices. */
  visible: string[];
  errors: Record<string, string>;
  /** Labels of the empty inputs, when a result still needs one. */
  missing: string[];
  /** Message of the check that stopped the results. */
  blocked?: string;
  rows: ResultRow[];
};

/** The first band that takes the value. */
function bandOf(r: CompiledResult, value: Value, env: Env): CompiledBand | undefined {
  return r.bands.find((b) => {
    if (b.test) return evaluate(b.test, { ...env, get: (id) => (id === "value" ? value : env.get(id)) });
    return b.upTo === undefined || number(value) <= b.upTo + 1e-9;
  });
}

function makeEnv(c: CompiledFormulas, values: Map<string, Value>): Env {
  return {
    tables: c.tables,
    get: (id) => {
      const v = values.get(id);
      if (v === undefined) throw new MissingInput(id);
      return v;
    },
  };
}

/** Works out all results. `switched` shows results in the other unit system. */
export function formulaReport(c: CompiledFormulas, raw: Record<string, string>, switched = false): FormulaReport {
  const report: FormulaReport = { visible: [], errors: {}, missing: [], rows: [] };
  const values = new Map<string, Value>();
  const shown = new Map<string, string>();
  const missing = new Set<string>();
  const env = makeEnv(c, values);
  /** Runs one step; undefined when it needs an input that is not filled in. */
  const attempt = <T>(run: () => T): T | undefined => {
    try {
      return run();
    } catch (e) {
      if (!(e instanceof MissingInput)) throw e;
      missing.add(e.id);
      return undefined;
    }
  };
  const fill = (text?: string) => text?.replace(/\{(\w+)\}/g, (_, id: string) => shown.get(id) ?? "(not worked out yet)");

  try {
    for (const x of c.inputs) {
      if (x.showIf && !attempt(() => evaluate(x.showIf!, env))) continue;
      report.visible.push(x.id);
      const read = readInput(x, raw[x.id] ?? String(x.default ?? ""));
      if (!read) continue;
      if ("error" in read) {
        report.errors[x.id] = read.error;
        continue;
      }
      values.set(x.id, read.value);
      const option = x.options?.find((o) => o.value === read.value);
      const format = x.kind === "time" ? "time" : "number";
      const text = resultText({ unit: x.unit, format }, read.value, switched, false);
      shown.set(x.id, option?.label ?? text);
    }
    missing.clear(); // a hidden input is not a missing one

    const stop = c.checks.find((k) => attempt(() => evaluate(k.test, env)));
    if (stop) return { ...report, blocked: fill(stop.text) };
    for (const r of c.results) {
      if (r.showIf && !attempt(() => evaluate(r.showIf!, env))) continue;
      const value = attempt(() => evaluate(r.tree, env));
      if (value === undefined) continue;
      values.set(r.id, value);
      shown.set(r.id, resultText(r, value, switched));
      if (r.hidden) continue;
      const band = attempt(() => bandOf(r, value, env));
      report.rows.push({ id: r.id, label: r.label, value: shown.get(r.id)!, note: r.note, badge: band?.badge, tone: band?.tone, text: band?.text });
    }
    // Last, so a text can also name a result that comes after it.
    report.rows = report.rows.map((x) => ({ ...x, note: fill(x.note), text: fill(x.text) }));
  } catch (e) {
    const blocked =
      e instanceof NoResult
        ? "These numbers do not work together. Check each measurement."
        : "The table used here has no value for these inputs.";
    return { ...report, rows: [], blocked };
  }
  // A formula stops at the first gap, so list every empty box, but only if a result waits for one.
  if (missing.size)
    report.missing = c.inputs.filter((x) => !x.optional && report.visible.includes(x.id) && !values.has(x.id) && !report.errors[x.id]).map((x) => x.label);
  return report;
}

/* ── Checks for tools/validate_guides.mjs ────────────────────────────────── */

const SAMPLES = 4000;

/** Repeatable pseudo-random numbers, so a check gives the same answer every time. */
function randomNumbers() {
  let x = 20261;
  return () => (x = (x * 48271) % 2147483647) / 2147483647;
}

export function formulaProblems(props: FormulaCalculatorProps): string[] {
  const c = compileFormulas(props);
  const out = [...c.problems];
  if (!c.inputs.length) out.push("has no inputs");
  if (!c.results.some((r) => !r.hidden)) out.push("has no visible result");

  const ids = [...c.inputs, ...c.results].map((x) => x.id);
  for (const id of new Set([...ids, ...c.tables.keys()])) {
    if (!/^[A-Za-z_]\w*$/.test(id)) out.push(`id "${id}" must be letters, digits and _, and start with a letter`);
    if (RESERVED.has(id)) out.push(`id "${id}" is the name of a function or keyword`);
    if (ids.filter((x) => x === id).length > 1 || (c.tables.has(id) && ids.includes(id))) out.push(`id "${id}" is used twice`);
  }

  const known = new Set(c.inputs.map((x) => x.id));
  const options = new Map(c.inputs.map((x) => [x.id, x.options]));
  const check = (tree: Node, where: string, names: Set<string>) =>
    walk(tree, (n) => {
      if (n.t === "name" && !names.has(n.n)) out.push(`${where}: unknown variable "${n.n}"${ids.includes(n.n) ? ", it is worked out later" : ""}`);
      if (n.t === "call" && n !== FAILED) {
        const [lo, hi] = n.n === "if" ? [3, 3] : c.tables.has(n.n) ? [1, 9] : (FUNCTIONS.get(n.n)?.args ?? [-1, -1]);
        if (hi < 0) out.push(`${where}: unknown function or table "${n.n}"`);
        else if (n.args.length < lo || n.args.length > hi) out.push(`${where}: ${n.n}() takes ${lo === hi ? lo : `${lo} to ${hi}`} values, not ${n.args.length}`);
      }
      if (n.t === "op" && (n.op === "==" || n.op === "!="))
        for (const [name, text] of [[n.a, n.b], [n.b, n.a]] as const) {
          const list = name.t === "name" && text.t === "value" ? options.get(name.n) : undefined;
          if (list && text.t === "value" && !list.some((o) => o.value === text.v)) out.push(`${where}: "${text.v}" is not an option of "${(name as { n: string }).n}"`);
        }
    });
  const checkText = (text: string | undefined, where: string, names: Set<string>) => {
    for (const m of text?.matchAll(/\{(\w+)\}/g) ?? []) if (!names.has(m[1]!)) out.push(`${where}: text uses unknown {${m[1]}}`);
  };

  c.inputs.forEach((x, i) => {
    const earlier = new Set(c.inputs.slice(0, i).map((y) => y.id));
    if (x.showIf) check(x.showIf, `input "${x.id}" showIf`, earlier);
    if (x.options) {
      if (x.options.length < 2) out.push(`input "${x.id}" needs 2 or more options`);
    } else if (typeof x.min !== "number" || typeof x.max !== "number" || x.min >= x.max) out.push(`input "${x.id}" needs min and max, with min below max`);
    if (x.feet && x.unit !== "in") out.push(`input "${x.id}": feet needs unit "in"`);
    if (x.default !== undefined) {
      const read = readInput(x, String(x.default));
      if (!read || "error" in read) out.push(`input "${x.id}": the default "${x.default}" is not allowed`);
    }
  });
  c.checks.forEach((k, i) => {
    check(k.test, `check ${i + 1}`, known);
    checkText(k.text, `check ${i + 1}`, known);
  });
  for (const r of c.results) {
    if (r.showIf) check(r.showIf, `result "${r.id}" showIf`, known);
    check(r.tree, `result "${r.id}"`, known);
    known.add(r.id);
    checkText(r.note, `result "${r.id}"`, new Set(ids));
    let last = -Infinity;
    let rest: string | undefined;
    for (const b of r.bands) {
      if (rest) out.push(`result "${r.id}": band "${b.badge}" can never match, "${rest}" before it takes everything`);
      if (b.test) check(b.test, `band "${b.badge}"`, new Set([...known, "value"]));
      else if (b.upTo === undefined) rest = b.badge;
      else if (b.upTo <= last) out.push(`result "${r.id}": band "${b.badge}" can never match, an earlier band goes up to ${last}`);
      else last = b.upTo;
      checkText(b.text, `band "${b.badge}"`, new Set(ids));
      if (b.tone && !["yes", "no", "maybe"].includes(b.tone)) out.push(`band "${b.badge}": tone must be yes, no or maybe`);
    }
  }
  if (out.length) return [...new Set(out)];

  return sampleProblems(c);
}

/** Runs thousands of inputs to find lookups outside a table and bands nobody can reach. */
function sampleProblems(c: CompiledFormulas): string[] {
  const out = new Set<string>();
  const random = randomNumbers();
  const reached = new Set<FormulaBand>();
  const worked = new Set<string>();

  for (let i = 0; i < SAMPLES && out.size < 4; i++) {
    const values = new Map<string, Value>();
    const env = makeEnv(c, values);
    let step = "";
    let given = "";
    try {
      for (const x of c.inputs) {
        step = `input "${x.id}" showIf`;
        if (x.showIf && !evaluate(x.showIf, env)) continue;
        values.set(x.id, x.options ? x.options[Math.floor(random() * x.options.length)]!.value : sample(x, random));
        given = [...values].map(([k, v]) => `${k}=${v}`).join(", ");
      }
      step = "checks";
      if (c.checks.some((k) => evaluate(k.test, env))) continue;
      for (const r of c.results) {
        step = `result "${r.id}"`;
        if (r.showIf && !evaluate(r.showIf, env)) continue;
        const value = evaluate(r.tree, env);
        values.set(r.id, value);
        worked.add(r.id);
        const band = bandOf(r, value, env);
        if (band) reached.add(band);
        else if (r.bands.length && !r.hidden) out.add(`${step}: no band for ${value} (${given})`);
      }
    } catch (e) {
      if (e instanceof NoResult) continue; // the page asks the reader to check the measurements
      if (e instanceof MissingInput) out.add(`${step} uses "${e.id}", which is hidden for ${given}`);
      else out.add(`${step}: ${(e as Error).message} (${given})`);
    }
  }
  if (out.size) return [...out];
  for (const r of c.results) {
    if (!worked.has(r.id)) out.add(`result "${r.id}" gave no number in ${SAMPLES} test inputs`);
    else for (const b of r.bands) if (!reached.has(b)) out.add(`result "${r.id}": band "${b.badge}" was never reached in ${SAMPLES} test inputs`);
  }
  return [...out];
}

/** The limits, then values in between: evenly spread, and spread by size for wide ranges such as hours worked. */
function sample(x: CompiledInput, random: () => number): number {
  const [min, max] = [x.min!, x.max!];
  const pick = random();
  if (pick < 0.08) return min;
  if (pick < 0.16) return max;
  if (pick < 0.2 && x.emptyAs !== undefined) return x.emptyAs;
  const wide = max - min > 1000 && random() < 0.7;
  const n = wide ? min + (max - min + 1) ** random() - 1 : min + (max - min) * random();
  return roundTo(Math.min(max, Math.max(min, n)), x.whole || x.kind === "time" ? 0 : random() < 0.5 ? 0 : 1);
}

/** Text version of a report, for tools/gems/try_calculator.mjs. */
export function formulaText(c: CompiledFormulas, raw: Record<string, string>): string {
  const r = formulaReport(c, raw);
  const lines = Object.entries(r.errors).map(([id, e]) => `${id}: ${e}`);
  if (r.blocked) lines.push(r.blocked);
  for (const row of r.rows) lines.push(`${row.label}: ${row.value}${row.badge ? ` [${row.badge}]` : ""}${row.text ? ` ${row.text}` : ""}${row.note ? ` (${row.note})` : ""}`);
  if (r.missing.length) lines.push(`Still to enter: ${listText(r.missing)}`);
  return lines.join("\n") || "Nothing to show yet.";
}

