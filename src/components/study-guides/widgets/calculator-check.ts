/**
 * Entry point for the writer tools: tools/validate_guides.mjs asks for the
 * problems in a calculator's data, tools/gems/try_calculator.mjs for the
 * result a reader would get. Never imported by a page.
 */

import { compileFormulas, formulaProblems, formulaText, type FormulaCalculatorProps } from "./formula-logic";
import { ageGroupOf, compileScore, scoreProblems, scoreText, type ScoreCalculatorProps } from "./score-logic";
import { timeProblems, timeText, type TimeConverterProps } from "./time-logic";

type Widget = { type?: string; props?: unknown } | undefined | null;
type Inputs = Record<string, unknown>;

export const CALCULATORS = ["score-calculator", "formula-calculator", "time-converter"];

export function calculatorProblems(widget: Widget): string[] {
  if (!widget?.type || !CALCULATORS.includes(widget.type)) return [];
  const props = (widget.props ?? {}) as { url?: string };
  const out =
    widget.type === "score-calculator"
      ? scoreProblems(props as ScoreCalculatorProps)
      : widget.type === "formula-calculator"
        ? formulaProblems(props as FormulaCalculatorProps)
        : timeProblems(props as TimeConverterProps);
  if (widget.type !== "time-converter" && !/^https:\/\//.test(props.url ?? "")) out.push("has no source link (url)");
  return out.map((m) => `${widget.type} ${m}`);
}

const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v));

/** The ids a writer can fill in, with what each one accepts. */
export function inputHelp(widget: Widget): string {
  const list = (items: { id: string; label?: string }[]) => items.map((x) => x.id).join(" | ");
  if (widget?.type === "score-calculator") {
    const c = compileScore(widget.props as ScoreCalculatorProps);
    const lines = [
      c.standards.length && `standard: ${list(c.standards)}`,
      c.sexes.length && `sex: ${list(c.sexes)}`,
      c.ages.length && `age: ${list(c.ages)}, or years`,
      ...c.events.flatMap((e) => e.options.map((o) => `${o.id}: ${o.label}, ${o.kind === "ratio" ? '"34/70"' : o.kind}${o.unit ? ` in ${o.unit}` : ""}`)),
    ];
    return lines.filter(Boolean).join("\n");
  }
  if (widget?.type === "formula-calculator") {
    const c = compileFormulas(widget.props as FormulaCalculatorProps);
    return c.inputs
      .map((x) => `${x.id}: ${x.options ? x.options.map((o) => o.value).join(" | ") : `${x.label}, ${x.min} to ${x.max}${x.unit ? ` ${x.unit}` : ""}`}`)
      .join("\n");
  }
  return "time: 1800\nfrom, to: zone letters";
}

/** What the page would show for these inputs, as plain text. */
export function tryCalculator(widget: Widget, inputs: Inputs): string {
  if (widget?.type === "formula-calculator") {
    const c = compileFormulas(widget.props as FormulaCalculatorProps);
    rejectUnknown(inputs, c.inputs.map((x) => x.id));
    return formulaText(c, Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, str(v) ?? ""])));
  }
  if (widget?.type === "time-converter") {
    rejectUnknown(inputs, ["time", "from", "to"]);
    return timeText((widget.props ?? {}) as TimeConverterProps, { time: str(inputs.time), from: str(inputs.from), to: str(inputs.to) });
  }
  if (widget?.type !== "score-calculator") throw new Error(`"${widget?.type}" is not a calculator widget`);

  const c = compileScore(widget.props as ScoreCalculatorProps);
  rejectUnknown(inputs, ["standard", "sex", "age", ...c.events.flatMap((e) => [e.id, ...e.options.map((o) => o.id)])]);
  const pick = (name: string, list: { id: string }[]) => {
    const v = str(inputs[name]) ?? list[0]?.id;
    if (v !== undefined && !list.some((x) => x.id === v)) throw new Error(`${name} "${v}" is not one of ${list.map((x) => x.id).join(", ")}`);
    return v;
  };
  const years = Number(inputs.age);
  const age = pick("age", c.ages.some((a) => a.id === str(inputs.age)) || !(years > 0) ? c.ages : [{ id: String(years) }]);
  const values: Record<string, string> = {};
  const choices: Record<string, string> = {};
  for (const e of c.events)
    for (const o of e.options) {
      const v = str(inputs[o.id]) ?? (o === e.options[0] ? str(inputs[e.id]) : undefined);
      if (v === undefined) continue;
      values[e.id] = v;
      choices[e.id] = o.id;
    }
  const group = c.ages.some((a) => a.id === age) ? age : ageGroupOf(c, years);
  if (c.ages.length && !group) throw new Error(`no age group for ${years}`);
  const who = { standard: pick("standard", c.standards), sex: pick("sex", c.sexes), age: group };
  const head = [who.standard, who.sex, who.age].filter(Boolean).join(", ");
  return `${head ? `${head}\n` : ""}${scoreText(c, { ...who, values, choices })}`;
}

function rejectUnknown(inputs: Inputs, ids: string[]) {
  for (const k of Object.keys(inputs)) if (!ids.includes(k)) throw new Error(`unknown input "${k}". Known: ${ids.join(", ")}`);
}
