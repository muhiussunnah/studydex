import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ceilTo, convertUnit, expandList, floorTo, parseMeasure, parseRange, parseTime, roundTo } from "./calc-values";
import { calculatorProblems, tryCalculator } from "./calculator-check";
import { FormulaCalculator } from "./formula-calculator";
import { type FormulaCalculatorProps, compileFormulas, evaluate, formulaProblems, formulaReport, parseFormula } from "./formula-logic";
import { ScoreCalculator } from "./score-calculator";
import { type ScoreCalculatorProps, ageGroupOf, compileScore, scoreProblems, scoreReport } from "./score-logic";
import { TimeConverter } from "./time-converter";
import { convertZone, describeClock, military, readClock, spoken, timeProblems, twelveHour, zoneOf } from "./time-logic";

/* ── Shared values ───────────────────────────────────────────────────────── */

const seconds = (t: string) => {
  const p = parseTime(t);
  return p.ok ? p.value : p.error;
};

describe("typed values", () => {
  it.each([
    ["13:22", 802],
    ["1322", 802],
    ["0:45", 45],
    ["130", 90],
    ["1:05:30", 3930],
    ["10530", 3930],
  ])("reads the time %s", (t, s) => expect(seconds(t)).toBe(s));

  it.each([
    ["13:75", /59/],
    ["13.22", /colon: 13:22/],
    ["13", /seconds/i],
    ["1:3", /13:22/],
    ["fast", /13:22/],
    ["1:75:00", /59/],
  ])("explains why %s is not a time", (t, message) => expect(seconds(t)).toMatch(message));

  it("reads measures in either unit system", () => {
    expect(parseMeasure("177.8 cm", "in")).toMatchObject({ value: 70, typed: "cm" });
    expect(parseMeasure("5'10", "in")).toMatchObject({ value: 70 });
    expect(parseMeasure("5' 10.5\"", "in")).toMatchObject({ value: 70.5 });
    expect(parseMeasure("5'", "in")).toMatchObject({ value: 60 });
    expect(parseMeasure("1,250", "")).toMatchObject({ value: 1250 });
    expect(parseMeasure("70 kg", "in").ok).toBe(false);
    expect(parseMeasure("abc", "in").ok).toBe(false);
    expect(convertUnit(180, "lb", "kg")).toBeCloseTo(81.647, 3);
  });

  it("rounds without floating point surprises", () => {
    expect(ceilTo(0.55 * 100)).toBe(55);
    expect(floorTo(0.29 * 100)).toBe(29);
    expect(roundTo(1.005, 2)).toBe(1.01);
    expect(roundTo(-2.5)).toBe(-3);
    expect(Object.is(roundTo(-0.2), 0)).toBe(true);
  });

  it("writes out compact lists and ranges", () => {
    expect(expandList("100..97 60")).toEqual([100, 99, 98, 97, "60"]);
    expect(expandList("10..0/5")).toEqual([10, 5, 0]);
    expect(expandList("13:00..13:10/5")).toEqual([780, 785, 790]);
    expect(expandList("340 - 330")).toEqual(["340", "-", "330"]);
    expect(parseRange("62+")).toEqual({ lo: 62, hi: Infinity });
    expect(parseRange("<25")).toMatchObject({ hi: 25, hiOpen: true });
    expect(parseRange("M")).toBeNull();
  });
});

/* ── Score calculator (invented numbers, not an official table) ──────────── */

const score: ScoreCalculatorProps = {
  url: "https://example.com/tables",
  standards: [
    { id: "general", label: "General" },
    { id: "combat", label: "Combat", sex: "M" },
  ],
  sexes: ["M", "F"],
  ages: ["17-21", "22-26", "27+"],
  columns: ["M 17-21,22-26", "M 27+", "F 17-21,22-26", "F 27+"],
  points: "100..60/20",
  events: [
    { id: "lift", label: "Deadlift", kind: "weight", unit: "lb", minimum: 60, rows: ["100 300 280 200 180", "80 - 250 170 --", "60 200 190 --- 120"] },
    { id: "run", label: "Run", kind: "time", minimum: 60, results: { M: "13:00 15:00 18:00", F: "15:00 17:00 20:00" } },
    {
      id: "upper",
      label: "Upper body",
      minimum: { general: 0, combat: 60 },
      alternatives: [
        { id: "pullups", label: "Pull-ups", points: "100 50 40", results: { all: "20 10 8" } },
        { id: "pushups", label: "Push-ups", points: "70 40", results: { all: "80 30" } },
        { id: "row", label: "Row", kind: "time", points: "100 40", results: { all: "18:00 25:00" }, onlyFor: ["27+"] },
      ],
    },
  ],
  total: { minimum: { general: 180, combat: 210 }, maximum: 300 },
  categories: [
    { label: "First", min: 250 },
    { label: "Second", min: 200 },
  ],
};
const compiled = compileScore(score);
const run = (values: Record<string, string>, who = {}, choices = {}) =>
  scoreReport(compiled, { standard: "general", sex: "M", age: "17-21", values, choices, ...who });

describe("score calculator", () => {
  it("has clean test data", () => expect(scoreProblems(score)).toEqual([]));

  it("adds the points and names the category and the gap", () => {
    const r = run({ lift: "200", run: "14:30", upper: "10" });
    expect(r.events.map((e) => e.points)).toEqual([60, 80, 50]);
    expect(r).toMatchObject({ total: 190, maximum: 300, status: "pass", category: undefined });
    expect(r.next).toMatchObject({ label: "Second", gap: 10 });
    expect(r.next?.ways).toEqual([
      { label: "Deadlift", result: "300 lb or more" },
      { label: "Run", result: "13:00 or faster" },
      { label: "Upper body", result: "20 reps or more" },
    ]);
  });

  it("caps results above the table and gives the lowest points below it", () => {
    const top = run({ lift: "500", run: "10:00", upper: "45" });
    expect(top).toMatchObject({ total: 300, status: "pass", category: { label: "First" } });
    expect(top.next).toBeUndefined();
    const low = run({ lift: "100", run: "30:00", upper: "0" });
    expect(low.events.map((e) => e.points)).toEqual([0, 0, 0]);
    expect(low.status).toBe("fail");
  });

  it("steps down to the last row that was reached", () => {
    expect(run({ run: "15:00" }).events[1]?.points).toBe(80);
    expect(run({ run: "15:01" }).events[1]).toMatchObject({ points: 60, next: { points: 80, result: "15:00 or faster" } });
    // The 80-point cell is blank for this column, so 299 lb falls to 60.
    expect(run({ lift: "299" }).events[0]?.points).toBe(60);
  });

  it("fails on one weak event even when the total is high enough", () => {
    const r = run({ lift: "300", run: "18:01", upper: "20" });
    expect(r).toMatchObject({ total: 200, status: "fail", onPoints: { label: "Second" } });
    expect([r.category, r.next]).toEqual([undefined, undefined]);
    expect(r.reasons).toEqual(["Run is below the minimum of 60 points (18:00 or faster)."]);
  });

  it("fails on the total and says by how much", () => {
    const r = run({ lift: "200", run: "18:00", upper: "8" });
    expect(r).toMatchObject({ total: 160, status: "fail" });
    expect(r.reasons).toEqual(["The total is 20 points below the minimum of 180."]);
  });

  it("handles empty, partial and invalid input", () => {
    expect(run({})).toMatchObject({ status: "empty", total: undefined, entered: 0 });
    const r = run({ lift: "300", run: "18:75", upper: " " });
    expect(r).toMatchObject({ status: "incomplete", total: 100, missing: ["Run", "Upper body"] });
    expect(r.events[1]).toMatchObject({ state: "invalid", error: "Seconds go from 00 to 59." });
    expect(run({ upper: "10.5" }).events[2]?.error).toMatch(/whole/);
    expect(run({ lift: "-5" }).events[0]?.error).toMatch(/below 0/);
  });

  it("uses the right column for sex, age and standard", () => {
    expect(run({ lift: "200" }, { sex: "F" }).events[0]?.points).toBe(100);
    expect(run({ lift: "180" }, { sex: "F", age: "27+" }).events[0]?.points).toBe(100);
    // Combat is sex-neutral: everyone is scored on the M columns and needs 60 in every event.
    const combat = run({ lift: "200", upper: "10" }, { sex: "F", standard: "combat" });
    expect(combat.events[0]?.points).toBe(60);
    expect(combat.events[2]).toMatchObject({ points: 50, belowMinimum: true });
  });

  it("offers alternatives with their own table and maximum", () => {
    const r = run({ lift: "300", run: "13:00", upper: "90" }, {}, { upper: "pushups" });
    expect(r.events[2]).toMatchObject({ points: 70, max: 70, option: { label: "Push-ups" } });
    expect(r.events[2]?.option.kind).toBe("reps");
    // The row is only open to the oldest group.
    expect(run({ upper: "17:00" }, {}, { upper: "row" }).events[2]?.option.id).toBe("pullups");
    expect(run({ upper: "17:00" }, { age: "27+" }, { upper: "row" }).events[2]?.points).toBe(100);
  });

  it("covers two tests on one page, with a category per event and the weakest one", () => {
    const two: ScoreCalculatorProps = {
      standards: [{ id: "pft", label: "PFT" }, { id: "cft", label: "CFT" }],
      points: "100 70 40",
      events: [
        { id: "pull", label: "Pull-ups", onlyFor: ["pft"], results: { all: "20 12 5" } },
        { id: "run", label: "Run", kind: "time", onlyFor: ["pft"], results: { all: "18:00 23:00 28:00" } },
        { id: "lift", label: "Can lift", onlyFor: ["cft"], results: { all: "100 80 60" } },
      ],
      eventCategories: [{ label: "High", min: 100 }, { label: "Medium", min: 70 }, { label: "Low", min: 40 }],
    };
    expect(scoreProblems(two)).toEqual([]);
    const c = compileScore(two);
    const r = scoreReport(c, { standard: "pft", values: { pull: "12", run: "18:00" } });
    expect(r.events.map((e) => [e.id, e.category])).toEqual([["pull", "Medium"], ["run", "High"]]);
    expect(r).toMatchObject({ status: "scored", maximum: 200, weakest: { id: "pull" } });
    expect(scoreReport(c, { standard: "pft", values: { pull: "12", run: "23:00" } }).weakest).toBeUndefined();
    expect(scoreReport(c, { standard: "cft", values: { lift: "80" } }).events.map((e) => e.id)).toEqual(["lift"]);
    expect(scoreProblems({ ...two, eventCategories: [...two.eventCategories!].reverse() }).join()).toMatch(/eventCategories are out of order/);
  });

  it("finds the age group for an age in years", () => {
    expect([17, 21, 22, 90].map((n) => ageGroupOf(compiled, n))).toEqual(["17-21", "17-21", "22-26", "27+"]);
    expect(ageGroupOf(compiled, 16)).toBeUndefined();
  });

  it("averages, and divides two measurements for a ratio", () => {
    const c = compileScore({
      total: { method: "average", decimals: 0, minimum: 50 },
      points: "100 50 0",
      events: [
        { id: "whtr", label: "Waist to height", kind: "ratio", results: { all: "0.45 0.549 0.7" }, parts: ["Waist", "Height"] },
        { id: "plank", label: "Plank", kind: "time", direction: "higher", results: { all: "3:00 2:00 1:00" } },
      ],
    });
    expect(c.problems).toEqual([]);
    // 38.49 / 70 = 0.54985..., kept as 0.549 because later digits are dropped
    expect(scoreReport(c, { values: { whtr: "38.49/70" } })).toMatchObject({ total: undefined, status: "incomplete" });
    const r = scoreReport(c, { values: { whtr: "38.49/70", plank: "3:10" } });
    expect(r).toMatchObject({ total: 75, maximum: 100, status: "pass" });
    expect(r.events[0]).toMatchObject({ result: "0.549", points: 50 });
    expect(scoreReport(c, { values: { whtr: "38/" } }).events[0]?.error).toMatch(/both/);
  });

  const broken = (change: Partial<ScoreCalculatorProps>) => scoreProblems({ ...score, ...change }).join("\n");
  const only = (e: object) => broken({ events: [{ id: "x", label: "X", ...e } as ScoreCalculatorProps["events"][number]], total: undefined, categories: undefined });

  it.each([
    ["results out of order", only({ results: { all: "10 30 20" } }), /out of order: 10 reps for 100 points, then 30 reps/],
    ["wrong direction", only({ kind: "time", results: { all: "3:00 2:00 1:00" } }), /set "direction" \(now "lower"\)/],
    ["points out of order", only({ points: "100 70 80", results: { all: "9 8 7" } }), /points are out of order: 70, then 80/],
    ["missing age group", only({ results: { "17-21": "9 8 7", "22-26": "9 8 7" } }), /X: no column for M 27\+ general/],
    ["unknown column", only({ results: { "M 17-22": "9 8 7" } }), /"17-22" is not a known/],
    ["wrong number of cells", only({ results: { all: "9 8" } }), /has 2 results for 3 point values/],
    ["short row", only({ rows: ["100 5 5 5"] }), /has 3 results for 4 columns/],
    ["unreadable cell", only({ results: { all: "9 8 o7" } }), /cannot read "o7" at 60 points/],
    ["no table", only({}), /has no table/],
    ["minimum above the table", only({ minimum: 120, results: { all: "9 8 7" } }), /minimum of 120 points cannot be reached/],
    ["categories out of order", broken({ categories: [{ label: "B", min: 200 }, { label: "A", min: 250 }] }), /categories \(general\) are out of order/],
    ["category out of reach", broken({ categories: [{ label: "Star", min: 301 }] }), /"Star" \(general\) needs 301/],
    ["wrong maximum", broken({ total: { maximum: 400 } }), /tables add up to 300/],
    ["hole between ages", broken({ ages: ["17-21", "23-26", "27+"] }), /17-21 and 23-26 do not follow/],
    ["unknown standard in a minimum", broken({ total: { minimum: { general: 1, combat: 1, elite: 2 } } }), /unknown standard "elite"/],
  ])("the checker finds %s", (_, found, message) => expect(found).toMatch(message));

  it("shows points and the reason for failing on the page", () => {
    render(<ScoreCalculator {...score} />);
    expect(screen.getByText(/Enter your results/)).toBeTruthy();
    expect(screen.getByText("Minimum 200 lb or more. Full points at 300 lb or more.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/^Deadlift/), { target: { value: "300" } });
    fireEvent.change(screen.getByLabelText(/^Run/), { target: { value: "1900" } });
    expect(screen.getByText(/19:00/)).toBeTruthy();
    expect(screen.getByText(/Still to enter: Upper body/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Pull-ups result"), { target: { value: "20" } });
    expect(screen.getByText("Not passing")).toBeTruthy();
    expect(screen.getByText("Run is below the minimum of 60 points (18:00 or faster).")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Sex"), { target: { value: "F" } });
    expect(screen.getByText("Pass")).toBeTruthy();
    // A sex-neutral standard hides the question it does not use.
    fireEvent.change(screen.getByLabelText("Standard"), { target: { value: "combat" } });
    expect(screen.queryByLabelText("Sex")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear results" }));
    expect(screen.getByText(/Enter your results/)).toBeTruthy();
  });

  it("shows an error after the reader leaves the field", () => {
    render(<ScoreCalculator {...score} />);
    const field = screen.getByLabelText(/^Run/);
    fireEvent.change(field, { target: { value: "13" } });
    expect(field.getAttribute("aria-invalid")).toBeNull();
    fireEvent.blur(field);
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById(field.getAttribute("aria-describedby")!)?.textContent).toContain("Add the seconds");
  });

  it("asks for the age when the page wants years", () => {
    render(<ScoreCalculator {...score} askAge />);
    fireEvent.change(screen.getByLabelText(/^Deadlift/), { target: { value: "280" } });
    expect(screen.getByText(/Enter your age/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/^Age/), { target: { value: "35" } });
    expect(screen.getByText(/Age group 27\+/)).toBeTruthy();
    expect(screen.getByText(/280 lb$/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/^Age/), { target: { value: "12" } });
    expect(screen.getByText("No table for this age.")).toBeTruthy();
  });
});

/* ── Formula calculator ──────────────────────────────────────────────────── */

const calc = (source: string, values: Record<string, number | string> = {}) =>
  evaluate(parseFormula(source), {
    tables: new Map(),
    get: (id) => {
      const v = new Map(Object.entries(values)).get(id);
      if (v === undefined) throw new Error(`no ${id}`);
      return v;
    },
  });

describe("formula language", () => {
  it.each([
    ["1 + 2 * 3", 7],
    ["(1 + 2) * 3", 9],
    ["2 ^ 3 ^ 2", 512],
    ["-2 ^ 2", -4],
    ["2 ^ -1", 0.5],
    ["10 - 4 - 3", 3],
    ["12 / 3 / 2", 2],
    ["log10(1000)", 3],
    ["min(4, 2, 9) + max(1, 5)", 7],
    ["round(2.345, 2) + floor(1.9) + ceil(1.1)", 5.35],
    ["abs(-3)", 3],
    ["if(2 >= 2 and 1 != 2, 10, 20)", 10],
    ["if(1 > 2 or 3 < 2, 10, 20)", 20],
    ["1 <= 2", 1],
    ["7 × 2 − 4 ÷ 2", 12],
  ])("%s = %d", (source, value) => expect(calc(source)).toBeCloseTo(value, 9));

  it("compares text and skips the branch that is not used", () => {
    expect(calc('if(sex == "M", 1, hip)', { sex: "M" })).toBe(1);
    expect(() => calc('sex == "M"', { sex: 4 })).toThrow(/never equal/);
  });

  it.each(["1 +", "(1", "1 2", "min(1,", "a < b < c", "1 $ 2", ")", '"open'])("rejects %s", (source) => expect(() => parseFormula(source)).toThrow());

  it("reaches nothing outside its own names", () => {
    for (const source of ["constructor", "toString", "globalThis", "__proto__"]) expect(() => calc(source)).toThrow();
    for (const source of ["constructor(1)", "alert(1)", "eval(1)"]) expect(() => calc(source)).toThrow(/unknown function/);
    for (const source of ["a.b", "a[0]", "`x`", "a => 1", "a; b"]) expect(() => parseFormula(source)).toThrow();
  });

  it("has no result for a division by zero or a bad logarithm", () => {
    expect(() => calc("1 / 0")).toThrow("no result");
    expect(() => calc("log10(0 - 1)")).toThrow("no result");
  });
});

/** The shape of a tape test. Limits are invented; the equation is here to test the language, not as a source. */
const tape: FormulaCalculatorProps = {
  url: "https://example.com/rule",
  inputs: [
    { id: "sex", label: "Sex", options: [{ label: "Male", value: "M" }, { label: "Female", value: "F" }] },
    { id: "age", label: "Age", min: 17, max: 70, whole: true },
    { id: "height", label: "Height", unit: "in", feet: true, min: 58, max: 80 },
    { id: "waist", label: "Waist", unit: "in", min: 20, max: 60 },
    { id: "neck", label: "Neck", unit: "in", min: 10, max: 25 },
    { id: "hip", label: "Hip", unit: "in", min: 25, max: 65, showIf: 'sex == "F"' },
  ],
  tables: { most: { columns: ["M", "F"], rows: ["17-20 20 30", "21-39 24 34", "40+ 26 36"] } },
  checks: [{ when: 'if(sex == "F", waist + hip, waist) <= neck + 4', text: "The waist must be larger than the neck." }],
  results: [
    { id: "limit", label: "Your limit", formula: "most(age, sex)", unit: "%", decimals: 0 },
    {
      id: "fat",
      label: "Body fat",
      unit: "%",
      decimals: 0,
      formula:
        'round(if(sex == "M", 86.010*log10(waist-neck) - 70.041*log10(height) + 36.76, 163.205*log10(waist+hip-neck) - 97.684*log10(height) - 78.387))',
      bands: [
        { when: "value <= limit", badge: "Within the limit", tone: "yes", text: "The limit is {limit}." },
        { badge: "Over the limit", tone: "no", text: "The limit is {limit}." },
      ],
    },
  ],
};

describe("formula calculator", () => {
  const c = compileFormulas(tape);
  const man = { sex: "M", age: "30", height: "5'10", waist: "38", neck: "16" };

  it("has clean test data", () => expect(formulaProblems(tape)).toEqual([]));

  it("works out a circumference equation with a lookup table and bands", () => {
    // 86.010*log10(22) - 70.041*log10(70) + 36.76 = 22.99
    const r = formulaReport(c, man);
    expect(r.rows).toMatchObject([
      { id: "limit", value: "24%" },
      { id: "fat", value: "23%", badge: "Within the limit", text: "The limit is 24%." },
    ]);
    expect(formulaReport(c, { ...man, age: "18" }).rows[1]).toMatchObject({ badge: "Over the limit" });
  });

  it("asks for the hip only when the formula needs it", () => {
    expect(formulaReport(c, man).visible).not.toContain("hip");
    const woman = formulaReport(c, { ...man, sex: "F" });
    expect(woman.visible).toContain("hip");
    expect(woman.missing).toEqual(["Hip"]);
    expect(woman.rows.map((x) => x.id)).toEqual(["limit"]);
    expect(formulaReport(c, { sex: "F", age: "30", height: "65", waist: "30", neck: "13", hip: "38" }).rows[1]?.value).toBe("29%");
  });

  it("explains impossible, missing and out of range input", () => {
    expect(formulaReport(c, { ...man, waist: "20", neck: "25" })).toMatchObject({ blocked: "The waist must be larger than the neck.", rows: [] });
    expect(formulaReport(c, {}).missing).toEqual(["Sex", "Age", "Height", "Waist", "Neck"]);
    expect(formulaReport(c, { ...man, height: "40" }).errors.height).toBe("Use a value from 58 in to 80 in.");
    expect(formulaReport(c, { ...man, height: "100 cm" }).errors.height).toBe("Use a value from 147.3 cm to 203.2 cm.");
    expect(formulaReport(c, { ...man, age: "30.5" }).errors.age).toMatch(/whole/);
    expect(formulaReport(c, { ...man, sex: "X" }).errors.sex).toBeTruthy();
  });

  it("gives the same answer in centimeters", () => {
    const r = formulaReport(c, { ...man, height: "177.8 cm", waist: "96.52 cm", neck: "40.64 cm" }, true);
    expect(r.rows[1]?.value).toBe("23%");
  });

  it("does the waist-to-height ratio with dropped digits", () => {
    const whtr: FormulaCalculatorProps = {
      inputs: [
        { id: "waist", label: "Waist", unit: "in", min: 20, max: 70 },
        { id: "height", label: "Height", unit: "in", min: 48, max: 90 },
      ],
      results: [
        {
          id: "ratio",
          label: "Ratio",
          formula: "floor(waist / height, 3)",
          decimals: 3,
          bands: [{ when: "value < 0.55", badge: "Meets it", tone: "yes" }, { badge: "Does not", tone: "no" }],
        },
      ],
    };
    expect(formulaProblems(whtr)).toEqual([]);
    const at = (waist: string, height: string) => formulaReport(compileFormulas(whtr), { waist, height }).rows[0];
    expect(at("38.49", "70")).toMatchObject({ value: "0.549", badge: "Meets it" });
    expect(at("38.5", "70")).toMatchObject({ value: "0.550", badge: "Does not" });
  });

  it("lets a text name a result further down", () => {
    const later = compileFormulas({
      inputs: [{ id: "a", label: "A", min: 0, max: 9 }],
      results: [
        { id: "x", label: "X", formula: "a", decimals: 0, note: "Twice that is {y}." },
        { id: "y", label: "Y", formula: "a * 2", decimals: 0 },
      ],
    });
    expect(later.problems).toEqual([]);
    expect(formulaReport(later, { a: "4" }).rows[0]?.note).toBe("Twice that is 8.");
  });

  it("skips a second step that does not apply, and an optional input", () => {
    const steps: FormulaCalculatorProps = {
      inputs: [
        { id: "ratio", label: "Ratio", min: 0.3, max: 0.9 },
        { id: "weight", label: "Weight", min: 80, max: 400, optional: true },
      ],
      results: [
        { id: "first", label: "Step 1", formula: "ratio" },
        { id: "second", label: "Step 2", formula: "ratio * 40", showIf: "ratio >= 0.55" },
        { id: "third", label: "Extra", formula: "weight / 2" },
      ],
    };
    expect(formulaProblems(steps)).toEqual([]);
    const c2 = compileFormulas(steps);
    const at = (v: Record<string, string>) => formulaReport(c2, v);
    expect(at({ ratio: "0.5" })).toMatchObject({ missing: [], rows: [{ id: "first" }] });
    expect(at({ ratio: "0.5" }).rows).toHaveLength(1);
    expect(at({ ratio: "0.6", weight: "200" }).rows.map((x) => x.id)).toEqual(["first", "second", "third"]);
  });

  it("does weight for height, with a hole reported instead of guessed", () => {
    const table: FormulaCalculatorProps = {
      inputs: [
        { id: "sex", label: "Sex", options: ["M", "F"] },
        { id: "age", label: "Age", min: 17, max: 40, whole: true },
        { id: "height", label: "Height", unit: "in", min: 60, max: 62 },
        { id: "weight", label: "Weight", unit: "lb", min: 90, max: 300 },
      ],
      tables: { most: { columns: ["M 17-20", "M 21+", "F 17-20", "F 21+"], rows: ["60 139 141 128 129", "61 144 146 132 134", "62 148 150 136 138"] } },
      results: [
        { id: "limit", label: "Limit", formula: "most(round(height), sex, age)", unit: "lb", decimals: 0 },
        { id: "over", label: "Over by", formula: "max(0, weight - limit)", unit: "lb", bands: [{ upTo: 0, badge: "Within" }, { badge: "Over" }] },
      ],
    };
    expect(formulaProblems(table)).toEqual([]);
    const values = { sex: "F", age: "25", height: "61.4", weight: "140" };
    expect(formulaReport(compileFormulas(table), values).rows.map((r) => r.value)).toEqual(["134 lb", "6.0 lb"]);
    expect(formulaReport(compileFormulas(table), values, true).rows[1]?.value).toBe("2.7 kg");
    const hole = { ...table, tables: { most: { ...table.tables!.most!, rows: ["60 139 141 128 129", "61 144 - 132 134"] } } };
    expect(formulaProblems(hole).join()).toMatch(/table "most" has no value for/);
    expect(formulaReport(compileFormulas(hole), { ...values, height: "62" }).blocked).toMatch(/no value/);
  });

  it("does TRIR and capped sums, where an empty box counts as 0", () => {
    const trir = compileFormulas({
      inputs: [
        { id: "cases", label: "Cases", min: 0, max: 1000, whole: true },
        { id: "hours", label: "Hours", min: 1, max: 1e8 },
      ],
      results: [{ id: "rate", label: "TRIR", formula: "cases * 200000 / hours", decimals: 2 }],
    });
    expect(formulaReport(trir, { cases: "3", hours: "250,000" }).rows[0]?.value).toBe("2.40");
    const sum = compileFormulas({
      inputs: ["a", "b"].map((id) => ({ id, label: id, min: 0, max: 100, emptyAs: 0 })),
      results: [{ id: "points", label: "Points", formula: "min(a * 5, 100) + min(b, 20)", decimals: 0 }],
    });
    expect(formulaReport(sum, { a: "30" }).rows[0]?.value).toBe("100");
    expect(formulaReport(sum, { a: "30", b: "50" }).rows[0]?.value).toBe("120");
  });

  const broken = (change: Partial<FormulaCalculatorProps>) => formulaProblems({ ...tape, ...change }).join("\n");
  const one = (r: object) => broken({ results: [{ id: "x", label: "X", formula: "age", ...r }] });

  it.each([
    ["an unknown variable", one({ formula: "age + agee" }), /unknown variable "agee"/],
    ["a result used too early", broken({ results: [...tape.results].reverse() }), /unknown variable "limit", it is worked out later/],
    ["an unknown function", one({ formula: "sin(age)" }), /unknown function or table "sin"/],
    ["the wrong number of values", one({ formula: "if(age > 3, 1)" }), /if\(\) takes 3 values, not 2/],
    ["a syntax error", one({ formula: "age *" }), /stops too early/],
    ["an option that does not exist", one({ formula: 'if(sex == "Male", 1, 2)' }), /"Male" is not an option of "sex"/],
    ["bands in the wrong order", one({ bands: [{ upTo: 40, badge: "A" }, { upTo: 30, badge: "B" }, { badge: "C" }] }), /band "B" can never match/],
    ["a band after the rest", one({ bands: [{ badge: "A" }, { upTo: 30, badge: "B" }] }), /band "B" can never match/],
    ["a band nobody reaches", one({ bands: [{ when: "value > 200", badge: "A" }, { badge: "B" }] }), /band "A" was never reached/],
    ["a value without a band", one({ bands: [{ upTo: 30, badge: "A" }] }), /no band for/],
    ["a missing age group", broken({ tables: { most: { columns: ["M", "F"], rows: ["17-20 20 30", "40+ 26 36"] } } }), /has no value for/],
    ["a hidden input in use", one({ formula: "hip" }), /uses "hip", which is hidden/],
    ["missing limits", broken({ inputs: [{ id: "age", label: "Age" }] }), /needs min and max/],
    ["a reserved name", broken({ inputs: [{ id: "min", label: "Min", min: 0, max: 1 }] }), /name of a function/],
    ["an unknown name in a text", one({ note: "See {nothing}" }), /unknown \{nothing\}/],
  ])("the checker finds %s", (_, found, message) => expect(found).toMatch(message));

  it("switches units on the page without changing the answer", () => {
    render(<FormulaCalculator {...tape} />);
    expect(screen.getByText("Fill in the boxes to see the result.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Sex"), { target: { value: "M" } });
    fireEvent.change(screen.getByLabelText(/^Age/), { target: { value: "30" } });
    fireEvent.change(screen.getByLabelText("Height, feet"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Height, inches"), { target: { value: "10" } });
    fireEvent.change(screen.getByLabelText(/^Waist/), { target: { value: "38" } });
    fireEvent.change(screen.getByLabelText(/^Neck/), { target: { value: "16" } });
    expect(screen.getByText("23%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Metric" }));
    expect((screen.getByLabelText(/^Height/) as HTMLInputElement).value).toBe("177.8");
    expect(screen.getByText("23%")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/^Waist/), { target: { value: "110" } });
    expect(screen.getByText("Over the limit")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "US units" }));
    expect((screen.getByLabelText("Height, inches") as HTMLInputElement).value).toBe("10");
    expect((screen.getByLabelText(/^Waist/) as HTMLInputElement).value).toBe("43.3");
  });
});

/* ── Time converter ──────────────────────────────────────────────────────── */

describe("time converter", () => {
  const minutes = (t: string) => {
    const r = readClock(t);
    return r?.ok ? military(r.minutes) : r?.error;
  };

  it.each([
    ["1800", "1800"],
    ["18:00", "1800"],
    ["6 pm", "1800"],
    ["6pm", "1800"],
    ["6 P.M.", "1800"],
    ["6:30pm", "1830"],
    ["630 am", "0630"],
    ["0600", "0600"],
    ["600", "0600"],
    ["12 am", "0000"],
    ["12 pm", "1200"],
    ["12:05 a.m.", "0005"],
    ["0000", "0000"],
    ["2400", "2400"],
    ["24:00", "2400"],
    ["1800 hours", "1800"],
    ["noon", "1200"],
    ["midnight", "0000"],
  ])("reads %s as %s", (t, out) => expect(minutes(t)).toBe(out));

  it.each([
    ["1860", /Minutes/],
    ["2401", /2400/],
    ["2500", /Hours/],
    ["13 pm", /24-hour clock/],
    ["0 am", /1 to 12/],
    ["6:5", /Write a time/],
    ["later", /Write a time/],
    ["1800J", /local time/],
  ])("explains why %s does not work", (t, message) => expect(minutes(t)).toMatch(message));

  it("says when a time could mean both halves of the day", () => {
    expect(readClock("6:00")).toMatchObject({ note: expect.stringMatching(/6:00 AM/) });
    expect(readClock("0600")).toMatchObject({ note: undefined });
    expect(readClock("  ")).toBeNull();
  });

  it.each([
    [1080, "eighteen hundred hours"],
    [360, "zero six hundred hours"],
    [390, "zero six thirty hours"],
    [365, "zero six zero five hours"],
    [0, "zero hundred hours"],
    [5, "zero zero zero five hours"],
    [1440, "twenty-four hundred hours"],
    [1425, "twenty-three forty-five hours"],
    [1200, "twenty hundred hours"],
  ])("says %d minutes as %s", (n, words) => expect(spoken(n)).toBe(words));

  it("tells the two midnights apart", () => {
    expect([0, 1440, 720, 1439].map(twelveHour)).toEqual(["12:00 AM", "12:00 AM", "12:00 PM", "11:59 PM"]);
    expect(describeClock(1440).note).toMatch(/end of the day/);
    expect(describeClock(0).note).toMatch(/start of the day/);
  });

  it("moves between zones across midnight", () => {
    const [r, z, i, m, y] = ["R", "Z", "I", "M", "Y"].map((x) => zoneOf(x)!);
    expect(convertZone(1080, r!, z!)).toEqual({ minutes: 1380, day: 0 });
    expect(convertZone(1200, r!, z!)).toEqual({ minutes: 60, day: 1 });
    expect(convertZone(60, z!, r!)).toEqual({ minutes: 1200, day: -1 });
    expect(convertZone(1440, z!, z!)).toEqual({ minutes: 0, day: 1 });
    expect(convertZone(540, i!, z!)).toEqual({ minutes: 0, day: 0 });
    expect(convertZone(0, m!, y!)).toEqual({ minutes: 0, day: -1 });
  });

  it("answers as the reader types", () => {
    render(<TimeConverter zones examples={["0630", "11 pm"]} />);
    const box = screen.getByLabelText("Time, in either clock");
    fireEvent.change(box, { target: { value: "6 pm" } });
    expect(screen.getByText("eighteen hundred hours")).toBeTruthy();
    expect(screen.getByText("2300Z")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "11 pm" }));
    expect(screen.getByText(/next day as 2300R/)).toBeTruthy();
    fireEvent.change(box, { target: { value: "1200A" } });
    expect((screen.getByLabelText("Zone of this time") as HTMLSelectElement).value).toBe("A");
    expect(screen.getByText("1100Z")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Zone of this time"), { target: { value: "B" } });
    expect(screen.getByText("1000Z")).toBeTruthy();
  });

  it("lists the same moment in several zones", () => {
    render(<TimeConverter zones list={["Z", "S"]} />);
    fireEvent.change(screen.getByLabelText("Time, in either clock"), { target: { value: "2130" } });
    const rows = screen.getAllByRole("listitem").map((x) => x.textContent);
    expect(rows[0]).toMatch(/^Z Zulu.*0230 2:30 AMnext day$/);
    expect(rows[1]).toMatch(/^S Sierra.*2030 8:30 PM$/);
    expect(timeProblems({ zones: true, list: ["J"] })).toHaveLength(1);
  });

  it("leaves zones out unless the page asks for them", () => {
    const { container } = render(<TimeConverter />);
    expect(within(container).queryByText(/Convert to zone/)).toBeNull();
    expect(timeProblems({ examples: ["25 pm"], to: "J" }).length).toBe(3);
  });
});

/* ── Writer tools ────────────────────────────────────────────────────────── */

describe("writer tools", () => {
  it("prints the result of each calculator", () => {
    const text = tryCalculator({ type: "score-calculator", props: score }, { age: 30, sex: "F", lift: 180, run: "20:30", pushups: 80 });
    expect(text).toContain("general, F, 27+");
    expect(text).toContain("Upper body (Push-ups): 80 reps = 70 of 70 points");
    expect(text).toContain("Run is below the minimum of 60 points (20:00 or faster).");
    expect(tryCalculator({ type: "formula-calculator", props: tape }, { sex: "M", age: 30, height: 70, waist: 38, neck: 16 })).toContain("Body fat: 23% [Within the limit]");
    expect(tryCalculator({ type: "time-converter", props: { zones: true } }, { time: "1800" })).toContain("1800R is 2300Z, 11:00 PM, same day");
    expect(() => tryCalculator({ type: "score-calculator", props: score }, { lfit: 3 })).toThrow(/unknown input "lfit"/);
  });

  it("asks for a source and ignores other widgets", () => {
    expect(calculatorProblems({ type: "score-calculator", props: { ...score, url: undefined } })).toEqual(["score-calculator has no source link (url)"]);
    expect(calculatorProblems({ type: "quiz-set" })).toEqual([]);
  });
});
