import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { calculatorProblems, inputHelp, tryCalculator } from "./calculator-check";
import { FLAGS, FLAG_COLORS, type FlagColor, type SignalFlag, flagLabel, flagOf, flagProblems, spellFlags } from "./flag-data";
import { GuideWidgetRenderer, WIDGET_TYPES } from "./index";
import { type OrderSorterProps, findItems, inOrder, orderProblems, rackRows } from "./order-logic";
import { OrderSorter } from "./order-sorter";
import { PasswordCheck } from "./password-check";
import { COMMON, type PasswordCheckProps, type PasswordRule, commonBase, passwordProblems, passwordReport, repeatIn, searchSpace, sequenceIn } from "./password-logic";
import { SignalFlags } from "./signal-flags";
import { type VaAmounts, type VaRating, addFactor, combineTwo, explainDegree, explainFactor, explainStep, readRatings, toDegree, vaProblems, vaReport } from "./va-logic";
import { VaRatings } from "./va-ratings";
import { ZuluClock } from "./zulu-clock";
import { US_ZONES, clockFace, dateTimeGroup, momentsOf, offsetAt, offsetText, readDate, toZulu, zuluProblems } from "./zulu-logic";

/* ── Order sorter ────────────────────────────────────────────────────────── */

const order: OrderSorterProps = {
  lists: [
    {
      id: "one",
      label: "First list",
      items: [
        { label: "Alpha Medal", rank: 1, group: "Army", swatches: ["#ff0000", "#ffffff", "#ff0000"] },
        { label: "Beta Ribbon", rank: 2, group: "Navy", note: "Sea duty" },
        { label: "Gamma Ribbon", rank: 3, group: "Army" },
        { label: "Delta Ribbon", rank: 4 },
        { label: "Épsilon Ribbon", rank: 5, group: "Navy" },
      ],
    },
    { id: "two", label: "Second list", items: [{ label: "Blue tube" }, { label: "Red tube" }] },
  ],
  perRow: 3,
  countLabel: "Ribbons ticked",
  url: "https://example.com/order",
};

describe("order sorter", () => {
  it("returns ticks in official order", () => {
    expect(inOrder(order.lists[0], [3, 0, 2]).map((x) => x.label)).toEqual(["Alpha Medal", "Gamma Ribbon", "Delta Ribbon"]);
    expect(inOrder(undefined, [1])).toEqual([]);
  });

  it.each([
    [0, 3, []],
    [1, 3, [1]],
    [3, 3, [3]],
    [5, 3, [2, 3]],
    [7, 3, [1, 3, 3]],
    [6, 4, [2, 4]],
    [3, 1, [1, 1, 1]],
  ])("%d items, %d per row: short row on top", (n, per, sizes) => {
    const items = Array.from({ length: n }, (_, i) => i);
    const rows = rackRows(items, per);
    expect(rows.map((r) => r.length)).toEqual(sizes);
    expect(rows.flat()).toEqual(items);
  });

  it("searches names, notes and groups and keeps positions", () => {
    const labels = (q: string) => findItems(order.lists[0], q).flatMap((g) => g.choices.map((c) => c.index));
    expect(labels("navy")).toEqual([1, 4]);
    expect(labels("ribbon sea")).toEqual([1]);
    expect(labels("epsilon")).toEqual([4]);
    expect(labels("zzz")).toEqual([]);
    expect(findItems(order.lists[0]).map((g) => g.group)).toEqual([undefined, "Army", "Navy"]);
  });

  it("shows the order on the page, per list", () => {
    render(<OrderSorter {...order} />);
    fireEvent.click(screen.getByRole("button", { name: "Delta Ribbon" }));
    fireEvent.click(screen.getByRole("button", { name: "Alpha Medal" }));
    expect(screen.getByText(/Ribbons ticked: 2 of 5/)).toBeTruthy();
    const result = () => screen.getAllByRole("list").at(-1)!;
    expect(within(result()).getAllByRole("listitem").map((x) => x.textContent)).toEqual(["1.Alpha Medal (No. 1)", "2.Delta Ribbon (No. 4)"]);
    fireEvent.change(screen.getByLabelText("List"), { target: { value: "two" } });
    expect(screen.getByText(/Ribbons ticked: 0 of 2/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("List"), { target: { value: "one" } });
    expect(screen.getByText(/Ribbons ticked: 2 of 5/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByText(/Tick what you have/)).toBeTruthy();
  });

  const broken = (items: unknown[], more = {}) => orderProblems({ lists: [{ id: "x", label: "X", items }], ...more } as OrderSorterProps).join("\n");
  it.each([
    ["no lists", orderProblems({ lists: [] }).join(), /has no lists/],
    ["no items", broken([]), /has no items/],
    ["an empty item", broken([{ label: "A" }, { label: " " }]), /item 2 is empty/],
    ["a double label", broken([{ label: "Red" }, { label: "red " }]), /"red" is there twice/],
    ["a bad colour", broken([{ label: "A", swatches: ["red"] }, { label: "B" }]), /colour "red"/],
    ["empty swatches", broken([{ label: "A", swatches: [] }, { label: "B" }]), /empty swatches/],
    ["ranks out of order", broken([{ label: "A", rank: 2 }, { label: "B", rank: 1 }]), /official order/],
    ["a bad row length", broken([{ label: "A" }, { label: "B" }], { perRow: 7 }), /perRow is 7/],
    ["a double id", orderProblems({ lists: [order.lists[0]!, order.lists[0]!] }).join(), /used twice/],
  ])("the checker finds %s", (_, found, message) => expect(found).toMatch(message));

  it("works from the command line", () => {
    const w = { type: "order-sorter", props: order };
    expect(calculatorProblems(w)).toEqual([]);
    expect(calculatorProblems({ ...w, props: { ...order, url: undefined } })).toEqual(["order-sorter has no source link (url)"]);
    expect(tryCalculator(w, { items: "delta ribbon; 1; Beta Ribbon; 5" })).toBe(
      "First list: 4 of 5\n1. Alpha Medal, No. 1\n2. Beta Ribbon, No. 2\n3. Delta Ribbon, No. 4\n4. Épsilon Ribbon, No. 5\nRows, top first:\n  1\n  2  3  4",
    );
    expect(() => tryCalculator(w, { items: "Medal" })).toThrow(/Did you mean "Alpha Medal"/);
    expect(() => tryCalculator(w, { list: "three", items: "1" })).toThrow(/not one of one, two/);
    expect(inputHelp(w)).toContain("1 Blue tube; 2 Red tube");
  });
});

/* ── VA ratings ──────────────────────────────────────────────────────────── */

/** Rows of Table I in 38 CFR 4.25, copied from ecfr.gov: the value, then combined with 10, 20 ... 90. */
const TABLE_I = `19 27 35 43 51 60 68 76 84 92
  20 28 36 44 52 60 68 76 84 92
  21 29 37 45 53 61 68 76 84 92
  22 30 38 45 53 61 69 77 84 92
  23 31 38 46 54 62 69 77 85 92
  24 32 39 47 54 62 70 77 85 92
  25 33 40 48 55 63 70 78 85 93
  26 33 41 48 56 63 70 78 85 93
  27 34 42 49 56 64 71 78 85 93
  28 35 42 50 57 64 71 78 86 93
  29 36 43 50 57 65 72 79 86 93
  30 37 44 51 58 65 72 79 86 93
  31 38 45 52 59 66 72 79 86 93
  32 39 46 52 59 66 73 80 86 93
  33 40 46 53 60 67 73 80 87 93
  34 41 47 54 60 67 74 80 87 93
  35 42 48 55 61 68 74 81 87 94
  36 42 49 55 62 68 74 81 87 94
  37 43 50 56 62 69 75 81 87 94
  38 44 50 57 63 69 75 81 88 94
  39 45 51 57 63 70 76 82 88 94
  40 46 52 58 64 70 76 82 88 94
  41 47 53 59 65 71 76 82 88 94
  42 48 54 59 65 71 77 83 88 94
  43 49 54 60 66 72 77 83 89 94
  44 50 55 61 66 72 78 83 89 94
  45 51 56 62 67 73 78 84 89 95
  46 51 57 62 68 73 78 84 89 95
  47 52 58 63 68 74 79 84 89 95
  48 53 58 64 69 74 79 84 90 95
  49 54 59 64 69 75 80 85 90 95
  50 55 60 65 70 75 80 85 90 95
  51 56 61 66 71 76 80 85 90 95
  52 57 62 66 71 76 81 86 90 95
  53 58 62 67 72 77 81 86 91 95
  54 59 63 68 72 77 82 86 91 95
  55 60 64 69 73 78 82 87 91 96
  56 60 65 69 74 78 82 87 91 96
  57 61 66 70 74 79 83 87 91 96
  58 62 66 71 75 79 83 87 92 96
  59 63 67 71 75 80 84 88 92 96
  60 64 68 72 76 80 84 88 92 96
  61 65 69 73 77 81 84 88 92 96
  62 66 70 73 77 81 85 89 92 96
  63 67 70 74 78 82 85 89 93 96
  64 68 71 75 78 82 86 89 93 96
  65 69 72 76 79 83 86 90 93 97
  66 69 73 76 80 83 86 90 93 97
  67 70 74 77 80 84 87 90 93 97
  68 71 74 78 81 84 87 90 94 97
  69 72 75 78 81 85 88 91 94 97
  70 73 76 79 82 85 88 91 94 97
  71 74 77 80 83 86 88 91 94 97
  72 75 78 80 83 86 89 92 94 97
  73 76 78 81 84 87 89 92 95 97
  74 77 79 82 84 87 90 92 95 97
  75 78 80 83 85 88 90 93 95 98
  76 78 81 83 86 88 90 93 95 98
  77 79 82 84 86 89 91 93 95 98
  78 80 82 85 87 89 91 93 96 98
  79 81 83 85 87 90 92 94 96 98
  80 82 84 86 88 90 92 94 96 98
  81 83 85 87 89 91 92 94 96 98
  82 84 86 87 89 91 93 95 96 98
  83 85 86 88 90 92 93 95 97 98
  84 86 87 89 90 92 94 95 97 98
  85 87 88 90 91 93 94 96 97 99
  86 87 89 90 92 93 94 96 97 99
  87 88 90 91 92 94 95 96 97 99
  88 89 90 92 93 94 95 96 98 99
  89 90 91 92 93 95 96 97 98 99
  90 91 92 93 94 95 96 97 98 99
  91 92 93 94 95 96 96 97 98 99
  92 93 94 94 95 96 97 98 98 99
  93 94 94 95 96 97 97 98 99 99
  94 95 95 96 96 97 98 98 99 99`.split("\n").map((r) => r.trim().split(" ").map(Number));

const both = (left: number, right: number, limb: "arm" | "leg" = "leg"): VaRating[] => [
  { percent: left, limb: `left-${limb}` },
  { percent: right, limb: `right-${limb}` },
];
const rate = (...list: (number | VaRating)[]) => vaReport(list.map((x) => (typeof x === "number" ? { percent: x } : x)));

describe("VA ratings", () => {
  it("matches every cell of Table I", () => {
    expect(TABLE_I).toHaveLength(76);
    for (const [a, ...cells] of TABLE_I) expect(cells.map((_, i) => combineTwo(a!, (i + 1) * 10))).toEqual(cells);
  });

  it("follows the examples printed in 38 CFR 4.25", () => {
    expect(combineTwo(10, 10)).toBe(19);
    expect(rate(30, 60)).toMatchObject({ value: 72, degree: 70 });
    expect(rate(50, 30)).toMatchObject({ value: 65, degree: 70 });
    expect(rate(40, 20)).toMatchObject({ value: 52, degree: 50 });
    const three = rate(20, 60, 40);
    expect(three).toMatchObject({ value: 81, degree: 80 });
    expect(three.steps.map((s) => s.value)).toEqual([76, 81]);
  });

  it("follows the example printed in 38 CFR 4.26: 60, 20, 10 and 10 bilateral", () => {
    const r = rate(60, 20, ...both(10, 10));
    expect(r.group).toMatchObject({ value: 19, exact: 20.9, withFactor: 21 });
    expect(r.order.map((p) => p.value)).toEqual([60, 21, 20]);
    expect(r.steps.map((s) => s.value)).toEqual([68, 74]);
    expect(r).toMatchObject({ degree: 70, left: [], standard: undefined });
  });

  it("follows the two examples of the 2023 rule on paragraph (d), 88 FR 22915", () => {
    // 80, 50 and 30 combine to 93.
    const first = rate(80, 50, 30, ...both(10, 10));
    expect(rate(80, 50, 30).value).toBe(93);
    expect(first.standard).toMatchObject({ value: 94, degree: 90 });
    expect(first).toMatchObject({ value: 95, degree: 100, group: undefined });
    expect(first.left).toHaveLength(2);
    // 80 and 60 combine to 92; 20 and 10 with the factor are 31.
    const second = rate(80, 60, ...both(20, 10));
    expect(second.standard).toMatchObject({ value: 94, degree: 90, group: { value: 28, withFactor: 31 } });
    expect(second).toMatchObject({ value: 95, degree: 100 });
  });

  it("needs a rating above 0 on both sides of a pair", () => {
    expect(rate(30, { percent: 10, limb: "left-leg" }, { percent: 10, limb: "right-arm" }).group).toBeUndefined();
    expect(rate(...both(10, 0)).group).toBeUndefined();
    expect(rate({ percent: 20, limb: "left-leg" }, { percent: 10, limb: "left-leg" }).group).toBeUndefined();
    // Three on two legs all count; the single arm does not.
    const r = rate(...both(20, 10), { percent: 10, limb: "left-leg" }, { percent: 40, limb: "left-arm" });
    expect(r.group!.order.map((p) => p.value)).toEqual([20, 10, 10]);
    expect(r.order.map((p) => p.value)).toEqual([40, 39]);
  });

  it("combines four limbs in one group and adds the factor once, 4.26(b)", () => {
    const r = rate(...both(20, 10, "arm"), ...both(30, 10));
    expect(r.group!.order.map((p) => p.value)).toEqual([30, 20, 10, 10]);
    expect(r.group!.steps.map((s) => s.value)).toEqual([44, 50, 55]);
    expect(r).toMatchObject({ value: 61, degree: 60, group: { exact: 60.5, withFactor: 61 } });
  });

  it("can leave one pair out and keep the factor for the other", () => {
    const seen: string[] = [];
    for (const [a, b, c, d, e] of combos([10, 20, 30, 40, 50, 60, 70, 80], 5)) {
      const r = rate(a!, ...both(b!, c!, "arm"), ...both(d!, e!));
      const plain = rate(a!, b!, c!, d!, e!);
      expect(r.degree).toBeGreaterThanOrEqual(plain.degree);
      if (r.left.length) {
        expect(r.degree).toBeGreaterThan(r.standard!.degree);
        if (r.group) seen.push([a, b, c, d, e].join());
      }
    }
    expect(seen.length).toBeGreaterThan(0);
  });

  it("handles the ends of the scale", () => {
    expect(rate()).toMatchObject({ value: 0, degree: 0, steps: [], counted: 0 });
    expect(rate(0, 0)).toMatchObject({ degree: 0, zeros: 2 });
    expect(rate(10)).toMatchObject({ value: 10, degree: 10, steps: [] });
    expect(rate(0, 10)).toMatchObject({ value: 10, zeros: 1, steps: [] });
    expect(rate(100, 50)).toMatchObject({ value: 100, degree: 100 });
    expect(rate(...both(90, 90))).toMatchObject({ value: 100, degree: 100, group: { value: 99, withFactor: 100 } });
    expect([94, 95, 45, 44, 5, 4].map(toDegree)).toEqual([90, 100, 50, 40, 10, 0]);
    expect([19, 28, 75, 91].map(addFactor)).toEqual([21, 31, 83, 100]);
  });

  it("stays quick with the largest number of bilateral ratings", () => {
    const limbs = ["left-arm", "right-arm", "left-leg", "right-leg"] as const;
    const start = performance.now();
    vaReport(Array.from({ length: 16 }, (_, i) => ({ percent: 10, limb: limbs[i % 4] })));
    expect(performance.now() - start).toBeLessThan(1500);
  });

  it("explains each step in words", () => {
    const r = rate(60, 30);
    expect(explainStep(r.steps[0]!)).toBe("40 is left. 30 percent of 40 is 12. 60 + 12 = 72.");
    expect(explainStep(rate(80, 50, 30, 10).steps[2]!)).toBe("7 is left. 10 percent of 7 is 0.7. 93 + 0.7 = 93.7, which rounds to 94.");
    expect(explainDegree(r)).toBe("72 rounds to 70. The next step, 80 percent, starts at a combined value of 75.");
    expect(explainDegree(rate(100))).toBe("100 is the highest rating.");
    expect(explainFactor(rate(...both(10, 10)).group!)).toBe("10 percent of 19 is 1.9. 19 + 1.9 = 20.9, which rounds to 21.");
    expect(explainFactor(rate(...both(90, 90)).group!)).toMatch(/cannot go above 100/);
  });

  // Invented amounts: only the shape matters here.
  const amounts: VaAmounts = {
    effective: "January 1, 2000",
    columns: ["Alone", "With spouse"],
    rows: Object.fromEntries([10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((d) => [String(d), [d, d + 0.5]])),
    url: "https://example.com/rates",
  };

  it("checks the table of amounts", () => {
    expect(vaProblems({ amounts })).toEqual([]);
    expect(vaProblems({})).toEqual([]);
    const change = (rows: object, more = {}) => vaProblems({ amounts: { ...amounts, ...more, rows: { ...amounts.rows, ...rows } } } as never).join("\n");
    const { "40": _gone, ...rest } = amounts.rows;
    expect(vaProblems({ amounts: { ...amounts, rows: rest } }).join()).toMatch(/no row for 40/);
    expect(change({ "30": [30] })).toMatch(/row 30 has no amount for "With spouse"/);
    expect(change({ "50": [5, 50.5] })).toMatch(/row 50, "Alone" is lower/);
    expect(change({ "55": [1, 2] })).toMatch(/row "55"/);
    expect(change({ "20": [20, 20.5, 21] })).toMatch(/more amounts than columns/);
    expect(change({}, { effective: "", url: undefined })).toMatch(/no effective date[^]*no source link/);
    expect(vaProblems({ amounts: { ...amounts, rows: Object.fromEntries(Object.entries(amounts.rows).map(([k, v]) => [k, v.map((x) => `$1,${100 + Number(x)}`)])) } })).toEqual([]);
  });

  it("reads and prints ratings on the command line", () => {
    expect(readRatings("60, 10% left leg; 20 Right-Arm")).toEqual([{ percent: 60, limb: undefined }, { percent: 10, limb: "left-leg" }, { percent: 20, limb: "right-arm" }]);
    expect(() => readRatings("65")).toThrow(/in tens/);
    const w = { type: "va-ratings", props: { url: "https://example.com", amounts } };
    expect(calculatorProblems(w)).toEqual([]);
    const text = tryCalculator(w, { ratings: "60, 20, 10 left leg, 10 right leg", column: "With spouse" });
    expect(text).toContain("Order: 60, 21, 20");
    expect(text).toContain("Combined value: 74\nVA rating: 70 percent.");
    expect(text).toContain("Monthly amount, With spouse: $70.50, effective January 1, 2000");
    expect(tryCalculator(w, { ratings: "80, 50, 30, 10 left leg, 10 right leg" })).toContain("Kept out of the factor (4.26(d)): 10 (Left leg), 10 (Right leg). With them in it: 94, 90 percent.");
    expect(() => tryCalculator(w, { ratings: "10", column: "Nobody" })).toThrow(/not one of Alone/);
  });

  it("shows result, steps and amount as the reader chooses", () => {
    render(<VaRatings amounts={amounts} url="https://example.com" />);
    expect(screen.getByText(/Choose a percent/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add a rating" }));
    const percent = screen.getAllByLabelText("Percent");
    const limb = screen.getAllByLabelText("Arm or leg");
    fireEvent.change(percent[0]!, { target: { value: "60" } });
    fireEvent.change(percent[1]!, { target: { value: "10" } });
    fireEvent.change(percent[2]!, { target: { value: "10" } });
    fireEvent.change(limb[1]!, { target: { value: "left-leg" } });
    fireEvent.change(limb[2]!, { target: { value: "right-leg" } });
    expect(screen.getByText("70 percent", { selector: "p" })).toBeTruthy();
    expect(screen.getByText(/the bilateral factor/)).toBeTruthy();
    expect(screen.getByText("60 and 21 (bilateral group) give 68")).toBeTruthy();
    expect(screen.getByText("$70.00")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Amount for"), { target: { value: "1" } });
    expect(screen.getByText("$70.50")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove rating 3" }));
    expect(screen.queryByText(/the bilateral factor/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByText(/Choose a percent/)).toBeTruthy();
  });
});

function combos(values: number[], n: number): number[][] {
  if (!n) return [[]];
  return combos(values, n - 1).flatMap((c) => values.filter((v) => !c.length || v <= c[c.length - 1]!).map((v) => [...c, v]));
}

/* ── Zulu clock ──────────────────────────────────────────────────────────── */

const NY = "America/New_York";

describe("Zulu clock", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("follows daylight saving and changes the letter", () => {
    const winter = Date.UTC(2027, 0, 1, 18, 42, 7);
    const summer = Date.UTC(2027, 6, 1, 18, 42, 7);
    expect(clockFace(winter, NY)).toMatchObject({ hms: "13:42:07", twelveSeconds: "1:42:07 PM", date: "Fri 1 Jan 2027", offset: -300, day: 0, zone: { letter: "R" } });
    expect(clockFace(summer, NY)).toMatchObject({ hms: "14:42:07", offset: -240, zone: { letter: "Q" } });
    expect(clockFace(summer, "America/Phoenix").zone!.letter).toBe("T");
    expect(clockFace(winter, "Asia/Kolkata").zone).toBeUndefined();
    expect(offsetText(offsetAt(winter, "Asia/Kolkata"))).toBe("UTC+5:30");
    expect(clockFace(Date.UTC(2027, 0, 1, 2), NY)).toMatchObject({ day: -1, date: "Thu 31 Dec 2026", iso: "2026-12-31" });
    expect(clockFace(Date.UTC(2027, 0, 1), "UTC")).toMatchObject({ hms: "00:00:00", twelve: "12:00 AM" });
  });

  it("writes the date-time group", () => {
    expect(dateTimeGroup(Date.UTC(2027, 0, 1, 18, 42))).toBe("011842Z JAN 27");
    expect(dateTimeGroup(Date.UTC(2009, 11, 31, 0, 5))).toBe("310005Z DEC 09");
  });

  it("turns local time into Zulu and says when the date changes", () => {
    const jan1 = readDate("2027-01-01")!;
    expect(toZulu(jan1, 1080, NY).moments).toMatchObject([{ time: "2300Z", date: "Fri 1 Jan 2027", dayNote: "Same date in Zulu." }]);
    expect(toZulu(jan1, 1200, NY).moments).toMatchObject([{ time: "0100Z", date: "Sat 2 Jan 2027", dayNote: expect.stringMatching(/next day/) }]);
    expect(toZulu(jan1, 60, "Asia/Tokyo").moments).toMatchObject([{ time: "1600Z", date: "Thu 31 Dec 2026", dayNote: expect.stringMatching(/day before/) }]);
    // 2400 is the end of the day, so the local date is already 2 January.
    expect(toZulu(jan1, 1440, NY).moments).toMatchObject([{ time: "0500Z", date: "Sat 2 Jan 2027", dayNote: "Same date in Zulu." }]);
    expect(readDate("2027-02-30")).toBeNull();
    expect(readDate("")).toBeNull();
  });

  it("handles the skipped and the repeated hour", () => {
    // US clocks change on 14 March and 7 November 2027.
    const spring = toZulu(readDate("2027-03-14")!, 150, NY);
    expect(spring.moments).toEqual([]);
    expect(spring.note).toMatch(/skip this time/);
    const fall = toZulu(readDate("2027-11-07")!, 90, NY);
    expect(fall.moments.map((m) => m.time)).toEqual(["0530Z", "0630Z"]);
    expect(fall.note).toMatch(/comes twice/);
    expect(momentsOf(readDate("2027-03-14")!, 180, NY)).toEqual([Date.UTC(2027, 2, 14, 7)]);
    expect(momentsOf(readDate("2027-11-07")!, 120, NY)).toEqual([Date.UTC(2027, 10, 7, 7)]);
  });

  it("checks the zones", () => {
    expect(zuluProblems({})).toEqual([]);
    expect(zuluProblems({ zones: US_ZONES })).toEqual([]);
    const bad = zuluProblems({ zones: [{ label: "A", tz: "EST" }, { label: "a", tz: "Mars/Base" }, { label: "", tz: "UTC" }] }).join("\n");
    expect(bad).toMatch(/ignore daylight saving/);
    expect(bad).toMatch(/"a" is there twice/);
    expect(bad).toMatch(/"Mars\/Base" is not a time zone/);
    expect(bad).toMatch(/needs a label/);
  });

  // The reader's own clock shows the same digits on a machine set to UTC, so look at the Zulu face only.
  const zuluFace = () => screen.getByText("Zulu time (UTC)").parentElement!;

  it("starts with placeholders, then ticks every second", () => {
    vi.setSystemTime(Date.UTC(2027, 0, 1, 18, 42, 7, 400));
    expect(renderToString(<ZuluClock />)).not.toMatch(/18:42|2027/);
    render(<ZuluClock />);
    expect(zuluFace()).toHaveTextContent("18:42:07");
    act(() => void vi.advanceTimersByTime(600));
    expect(zuluFace()).toHaveTextContent("18:42:08");
    expect(screen.getByText("011842Z JAN 27")).toBeTruthy();
    expect(screen.getAllByText("13:42").length).toBeGreaterThan(0);
    expect(screen.getByText("R Romeo, UTC-5")).toBeTruthy();
  });

  it("hydrates without a mismatch", () => {
    vi.setSystemTime(Date.UTC(2027, 0, 1, 18, 42, 7));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const box = document.createElement("div");
    box.innerHTML = renderToString(<ZuluClock />);
    document.body.append(box);
    vi.setSystemTime(Date.UTC(2027, 0, 1, 18, 45, 0));
    render(<ZuluClock />, { container: box, hydrate: true });
    expect(zuluFace()).toHaveTextContent("18:45:00");
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
    box.remove();
  });

  it("converts on the page and copies the group", async () => {
    vi.setSystemTime(Date.UTC(2027, 0, 1, 18, 42, 7));
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    render(<ZuluClock />);
    await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Copy" })));
    expect(writeText).toHaveBeenCalledWith("011842Z JAN 27");
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
    vi.unstubAllGlobals();
    fireEvent.change(screen.getByLabelText("Time zone"), { target: { value: NY } });
    fireEvent.change(screen.getByLabelText("Date there"), { target: { value: "2027-07-04" } });
    fireEvent.change(screen.getByLabelText("Local time"), { target: { value: "9 pm" } });
    expect(screen.getByText(/^0100Z/).textContent).toBe("0100Z on Mon 5 Jul 2027");
    expect(screen.getByText(/already the next day/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Local time"), { target: { value: "1800R" } });
    expect(screen.getByText(/Leave out the letter R/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Local time"), { target: { value: "1860" } });
    expect(screen.getByText(/Minutes go from/)).toBeTruthy();
  });
});

/* ── Password check ──────────────────────────────────────────────────────── */

const rules: PasswordRule[] = [
  { id: "minLength", value: 15, label: "At least 15 characters", why: "Length counts most.", source: "https://www.example.com/rule" },
  { id: "maxRepeat", value: 2, label: "No long repeats" },
  { id: "noSequence", value: 4, label: "No runs" },
  { id: "notCommon", label: "Not a common password" },
  { id: "noWords", label: "No site name" },
];
const pw: PasswordCheckProps = { rules, words: ["studydex"], url: "https://example.com" };
const failed = (text: string, props = pw) => passwordReport(props, text)!.results.filter((r) => !r.ok).map((r) => r.rule.id);

describe("password check", () => {
  it("has a clean word list", () => {
    expect(COMMON.size).toBeGreaterThan(200);
    for (const w of COMMON) expect(w).toMatch(/^[a-z0-9]{4,}$/);
  });

  it.each([
    ["password", "password"],
    ["P@ssw0rd123!", "password"],
    ["Welcome2027!", "welcome"],
    ["1etmein", "letmein"],
    ["dragondragon", "dragon"],
    ["123456", "123456"],
    ["!Qwerty!", "qwerty"],
  ])("sees that %s is built from %s", (text, base) => expect(commonBase(text)).toBe(base));

  it.each(["correct horse battery staple", "monkey planet river", "tvq83kd", "2847193", "é", "!!!!"])("leaves %s alone", (text) => expect(commonBase(text)).toBeNull());

  it.each([
    ["xxabcdexx", "abcde"],
    ["9876", "9876"],
    ["zREWQz", "rewq"],
    ["7890", "7890"],
    ["1qaz", "1qaz"],
    ["poiu12", "poiu"],
  ])("finds the run in %s", (text, run) => expect(sequenceIn(text)).toBe(run));

  it("does not see runs in normal words", () => {
    expect(sequenceIn("correct horse battery staple")).toBeNull();
    expect(sequenceIn("abc", 3)).toBe("abc");
    expect(sequenceIn("abc")).toBeNull();
    expect(sequenceIn("")).toBeNull();
  });

  it("counts repeats and characters, also outside English", () => {
    expect(repeatIn("baaad")).toBe("aaa");
    expect(repeatIn("")).toBe("");
    expect(passwordReport({ rules: [{ id: "minLength", value: 3, label: "x" }] }, "😀😀")!.results[0]).toMatchObject({ ok: false, detail: "It has 2 characters, 1 too few." });
  });

  it("gives a verdict per rule", () => {
    expect(passwordReport(pw, "")).toBeNull();
    expect(failed("river lamp 40 chairs")).toEqual([]);
    expect(failed("aaa")).toEqual(["minLength", "maxRepeat"]);
    expect(failed("Password1234")).toEqual(["minLength", "noSequence", "notCommon"]);
    expect(failed("my StudyDex login page")).toEqual(["noWords"]);
    const kinds: PasswordCheckProps = {
      rules: [
        { id: "maxLength", value: 8, label: "a" },
        { id: "minUnique", value: 5, label: "b" },
        { id: "minKinds", value: 3, label: "c" },
        { id: "upper", label: "d" },
        { id: "lower", value: 2, label: "e" },
        { id: "digit", value: 2, label: "f" },
        { id: "symbol", label: "g" },
      ],
    };
    expect(failed("Tree42!x", kinds)).toEqual([]);
    expect(failed("tttttttttt", kinds)).toEqual(["maxLength", "minUnique", "minKinds", "upper", "digit", "symbol"]);
  });

  it("estimates an upper limit only", () => {
    expect(searchSpace("abcdefgh")).toMatchObject({ bits: 37, pool: 26, length: 8 });
    expect(searchSpace("aB3!")).toMatchObject({ bits: 26, pool: 95 });
    expect(searchSpace("").bits).toBe(0);
    render(<PasswordCheck {...pw} />);
    const field = screen.getByLabelText("Example password");
    fireEvent.change(field, { target: { value: "river lamp 40 chairs" } });
    expect(screen.getByText(/This is an upper limit/)).toBeTruthy();
    fireEvent.change(field, { target: { value: "Password1234" } });
    expect(screen.getByText(/real figure is far lower/)).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/centur|years? to|crack/i);
  });

  it("keeps the text on the page", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const store = vi.spyOn(Storage.prototype, "setItem");
    const logs = (["log", "info", "warn", "error", "debug"] as const).map((k) => vi.spyOn(console, k));
    const { container } = render(<PasswordCheck {...pw} />);
    const field = screen.getByLabelText("Example password") as HTMLInputElement;
    expect(field.autocomplete).toBe("off");
    expect(field.name).toBe("");
    expect(container.querySelector("form")).toBeNull();
    expect(screen.getByText(/Never type a password you use/)).toBeTruthy();
    fireEvent.change(field, { target: { value: "Password1234" } });
    expect(screen.getByText("Meets 2 of 5 rules")).toBeTruthy();
    expect(screen.getAllByText("Not met:")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "example.com" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(field.value).toBe("");
    for (const s of [fetchSpy, store, ...logs]) expect(s).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const broken = (change: Partial<PasswordCheckProps>) => passwordProblems({ ...pw, ...change }).join("\n");
  it.each([
    ["no rules", broken({ rules: [], words: undefined }), /has no rules/],
    ["an unknown rule", broken({ rules: [{ id: "length" as never, label: "x" }], words: undefined }), /"length" is not known/],
    ["a missing value", broken({ rules: [{ id: "minLength", label: "x" }], words: undefined }), /needs a whole number/],
    ["a double rule", broken({ rules: [...rules, rules[1]!] }), /"maxRepeat" is there twice/],
    ["words without the rule", broken({ rules: [rules[0]!] }), /no "noWords" rule/],
    ["the rule without words", broken({ words: undefined }), /needs the words prop/],
    ["no source", broken({ url: undefined }), /"maxRepeat" has no source/],
    ["limits that cross", broken({ rules: [...rules, { id: "maxLength", value: 8, label: "x" }] }), /above maxLength/],
  ])("the checker finds %s", (_, found, message) => expect(found).toMatch(message));

  it("accepts good rules", () => expect(passwordProblems(pw)).toEqual([]));
});

/* ── Signal flags ────────────────────────────────────────────────────────── */

/** The colour at a point of a flag, given as shares of width and height: the last shape that covers it. */
function colorAt(f: SignalFlag, sx: number, sy: number): FlagColor | undefined {
  const [w, h] = f.outline === "pennant" ? [110, 34] : [60, 50];
  const [x, y] = [sx * w, sy * h];
  let found: FlagColor | undefined;
  for (const s of f.shapes) {
    let inside = false;
    if ("circle" in s) inside = (x - s.circle[0]) ** 2 + (y - s.circle[1]) ** 2 <= s.circle[2] ** 2;
    else
      s.points.forEach(([x1, y1], i) => {
        const [x2, y2] = s.points.at(i - 1)!;
        if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
      });
    if (inside) found = s.color;
  }
  return found;
}

describe("signal flags", () => {
  // Colours read from the printed plate: points across the flag as [x, y] shares, pole on the left.
  it.each([
    ["A", [[0.2, 0.5], [0.6, 0.5]], "white blue"],
    ["B", [[0.2, 0.5], [0.6, 0.2]], "red red"],
    ["C", [[0.5, 0.1], [0.5, 0.3], [0.5, 0.5], [0.5, 0.7], [0.5, 0.9]], "blue white red white blue"],
    ["D", [[0.5, 0.1], [0.5, 0.3], [0.5, 0.7], [0.5, 0.9]], "yellow blue blue yellow"],
    ["E", [[0.5, 0.2], [0.5, 0.8]], "blue red"],
    ["F", [[0.51, 0.49], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]], "red white white white white"],
    ["G", [[0.08, 0.5], [0.25, 0.5], [0.42, 0.5], [0.58, 0.5], [0.75, 0.5], [0.92, 0.5]], "yellow blue yellow blue yellow blue"],
    ["H", [[0.2, 0.5], [0.8, 0.5]], "white red"],
    ["I", [[0.5, 0.5], [0.1, 0.1]], "black yellow"],
    ["J", [[0.5, 0.1], [0.5, 0.5], [0.5, 0.9]], "blue white blue"],
    ["K", [[0.2, 0.5], [0.8, 0.5]], "yellow blue"],
    ["L", [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]], "yellow black black yellow"],
    ["M", [[0.51, 0.51], [0.2, 0.2], [0.8, 0.21], [0.5, 0.1], [0.1, 0.5]], "white white white blue blue"],
    ["N", [[0.1, 0.1], [0.4, 0.1], [0.1, 0.4], [0.9, 0.9], [0.9, 0.1]], "blue white white blue white"],
    ["O", [[0.8, 0.2], [0.2, 0.8]], "red yellow"],
    ["P", [[0.5, 0.5], [0.1, 0.5]], "white blue"],
    ["Q", [[0.5, 0.5]], "yellow"],
    ["R", [[0.5, 0.5], [0.5, 0.1], [0.1, 0.5], [0.1, 0.1], [0.9, 0.9]], "yellow yellow yellow red red"],
    ["S", [[0.5, 0.5], [0.1, 0.5]], "blue white"],
    ["T", [[0.1, 0.5], [0.5, 0.5], [0.9, 0.5]], "red white blue"],
    ["U", [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]], "red white white red"],
    ["V", [[0.51, 0.51], [0.2, 0.2], [0.8, 0.21], [0.5, 0.1], [0.1, 0.5]], "red red red white white"],
    ["W", [[0.5, 0.5], [0.25, 0.5], [0.05, 0.5]], "red white blue"],
    ["X", [[0.5, 0.5], [0.5, 0.1], [0.1, 0.5], [0.1, 0.1], [0.9, 0.9]], "blue blue blue white white"],
    ["Y", [[0.05, 0.05], [0.15, 0.15], [0.25, 0.25], [0.95, 0.95], [0.2, 0.09]], "yellow red yellow red red"],
    ["Z", [[0.5, 0.2], [0.8, 0.5], [0.5, 0.8], [0.2, 0.5]], "yellow blue red black"],
    ["1", [[0.23, 0.5], [0.8, 0.5]], "red white"],
    ["2", [[0.23, 0.5], [0.8, 0.5]], "white blue"],
    ["3", [[0.1, 0.5], [0.5, 0.5], [0.9, 0.5]], "red white blue"],
    ["4", [[0.35, 0.3], [0.8, 0.5], [0.1, 0.2], [0.8, 0.3]], "white white red red"],
    ["5", [[0.2, 0.5], [0.8, 0.5]], "yellow blue"],
    ["6", [[0.5, 0.4], [0.5, 0.6]], "black white"],
    ["7", [[0.5, 0.4], [0.5, 0.6]], "yellow red"],
    ["8", [[0.35, 0.3], [0.8, 0.5], [0.1, 0.2], [0.8, 0.3]], "red red white white"],
    ["9", [[0.2, 0.4], [0.8, 0.4], [0.2, 0.6], [0.8, 0.6]], "white black red yellow"],
    ["0", [[0.1, 0.5], [0.5, 0.5], [0.9, 0.5]], "yellow red yellow"],
  ])("draws %s as on the plate", (char, points, colors) => {
    const f = flagOf(char)!;
    expect(points.map(([x, y]) => colorAt(f, x!, y!)).join(" ")).toBe(colors);
    // The words for screen readers name the same colours as the drawing.
    const drawn = new Set(f.shapes.map((s) => s.color));
    for (const c of Object.keys(FLAG_COLORS) as FlagColor[]) expect(f.pattern.includes(c)).toBe(drawn.has(c));
  });

  it("has 26 letters and 10 pennants, no two alike", () => {
    expect(FLAGS.map((f) => f.char).join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890");
    expect(new Set(FLAGS.map((f) => f.outline + JSON.stringify(f.shapes))).size).toBe(36);
    expect(FLAGS.filter((f) => f.outline === "swallow").map((f) => f.char)).toEqual(["A", "B"]);
    expect(flagLabel(flagOf("B")!)).toBe("Flag B, Bravo: swallow-tailed, all red");
    expect(flagLabel(flagOf("6")!)).toMatch(/^Pennant 6, Six: black top half/);
  });

  it("spells words and says what it leaves out", () => {
    const s = spellFlags(" josé 7-x ");
    expect(s.words.map((w) => w.map((f) => f.char).join(""))).toEqual(["JOSE", "7X"]);
    expect(s).toMatchObject({ skipped: ["-"], repeats: false });
    expect(spellFlags("noon").repeats).toBe(true);
    expect(spellFlags("no on").repeats).toBe(false);
    expect(spellFlags("").words).toEqual([]);
  });

  const props = { meanings: { A: "Meaning of A.", O: "Meaning of O." }, example: "SOS", url: "https://example.com" };
  it("spells by typing and by tapping, and explains the picked flag", () => {
    render(<SignalFlags {...props} />);
    const box = screen.getByLabelText("Your word") as HTMLInputElement;
    expect(box.value).toBe("SOS");
    expect(screen.getByText(/Sierra Oscar Sierra/)).toBeTruthy();
    expect(screen.getByText(/substitute pennant/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    const letters = screen.getByRole("group", { name: /Letter flags/ });
    fireEvent.click(within(letters).getByRole("button", { name: /^Flag A, Alfa/ }));
    fireEvent.click(within(letters).getByRole("button", { name: /^Flag R, Romeo/ }));
    expect(box.value).toBe("AR");
    expect(screen.queryByText("On its own:")).toBeNull();
    const word = screen.getByRole("group", { name: "AR" });
    fireEvent.click(within(word).getByRole("button", { name: /^Flag A/ }));
    expect(box.value).toBe("AR");
    expect(screen.getByText("Meaning of A.")).toBeTruthy();
    expect(screen.getByRole("img", { name: /^Flag A, Alfa: swallow-tailed/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete last" }));
    expect(box.value).toBe("A");
  });

  it("checks meanings and example", () => {
    expect(flagProblems(props)).toEqual([]);
    expect(flagProblems({})).toEqual([]);
    const bad = flagProblems({ meanings: { a: "x", AB: "y", "1": "z", C: " " }, example: "NO!" }).join("\n");
    expect(bad).toMatch(/"a".*write it as a capital/);
    expect(bad).toMatch(/"AB", which is not a letter/);
    expect(bad).toMatch(/"1", which is not a letter/);
    expect(bad).toMatch(/no text for "C"/);
    expect(bad).toMatch(/no source link/);
    expect(bad).toMatch(/example "NO!"/);
  });
});

/* ── Registry and server render ──────────────────────────────────────────── */

describe("registry", () => {
  it.each([
    ["order-sorter", order, "Alpha Medal"],
    ["va-ratings", { url: "https://example.com" }, "Add a rating"],
    ["zulu-clock", {}, "--:--:--"],
    ["password-check", pw, "Never type a password you use"],
    ["signal-flags", { example: "GO" }, "Flag G, Golf"],
  ])("renders %s on the server, with and without props", (type, props, text) => {
    expect(WIDGET_TYPES).toContain(type);
    const html = renderToString(<GuideWidgetRenderer widget={{ type, props: { ...props }, caption: "Caption text" }} question="Q" />);
    expect(html).toContain(text);
    expect(html).toContain("Caption text");
    expect(html).not.toMatch(/gradient/);
    expect(renderToString(<GuideWidgetRenderer widget={{ type }} question="Q" />)).toContain("<figure");
  });
});
