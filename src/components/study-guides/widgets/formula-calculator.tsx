"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { convertUnit, formatNumber, listText, otherUnit, parseMeasure, unitSystem } from "./calc-values";
import { BUTTON, Badge, CalcCard, SMALL, Select, ValueInput, WARN } from "./calc-ui";
import { type CompiledInput, type FormulaCalculatorProps, compileFormulas, formulaReport } from "./formula-logic";

/**
 * Formula calculator: the reader fills in a few numbers and gets every result
 * of an official equation, with the band each result falls in. Inputs, lookup
 * tables, formulas and bands come from the guide's frontmatter; formulas run
 * in the small language of formula-logic.ts.
 */

/** Text as typed, and the text for the other unit system. Results use the typed one, so switching loses nothing. */
type Entry = { text: string; other: string; switched: boolean };

export function FormulaCalculator(props: FormulaCalculatorProps) {
  const { title, prompt, url, urlLabel, footnote, unitSwitch = true } = props;
  const c = useMemo(() => compileFormulas(props), [props]);
  const uid = useId();
  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const [switched, setSwitched] = useState(false);
  const [left, setLeft] = useState<Record<string, boolean>>({});

  const home = c.inputs.map((x) => unitSystem(x.unit)).find(Boolean);
  const systems = home === "metric" ? ["Metric", "US units"] : ["US units", "Metric"];

  const raw: Record<string, string> = {};
  for (const x of c.inputs) {
    const e = entries[x.id];
    if (e) raw[x.id] = e.switched && e.text.trim() ? `${e.text} ${otherUnit(x.unit)}` : e.text;
  }
  const report = formulaReport(c, raw, switched);
  const visible = c.inputs.filter((x) => report.visible.includes(x.id));
  const touched = Object.values(entries).some((e) => e.text.trim());

  const set = (x: CompiledInput, text: string) => {
    const to = otherUnit(x.unit);
    const on = switched && !!to;
    let other = "";
    if (to && text.trim()) {
      const p = parseMeasure(on ? `${text} ${to}` : text, x.unit);
      if (p.ok) other = formatNumber(on ? p.value : convertUnit(p.value, x.unit!, to), 1).replace(/,/g, "");
    }
    setEntries((p) => ({ ...p, [x.id]: { text, other, switched: on } }));
  };
  const shownText = (x: CompiledInput) => {
    const e = entries[x.id];
    if (!e) return x.default === undefined ? "" : String(x.default);
    return !otherUnit(x.unit) || e.switched === switched ? e.text : e.other;
  };

  return (
    <CalcCard title={title ?? "Calculator"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      {unitSwitch && home && (
        <div role="group" aria-label="Units" className="mb-4 flex flex-wrap gap-2">
          {systems.map((name, i) => {
            const on = switched === (i === 1);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => setSwitched(i === 1)}
                className={cn(BUTTON, on && "border-accent bg-accent-50/60 dark:bg-accent-500/10")}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((x) => {
          const id = `${uid}-${x.id}`;
          const error = left[x.id] ? report.errors[x.id] : undefined;
          const unit = x.kind === "time" ? "mm:ss" : switched ? (otherUnit(x.unit) ?? x.unit) : x.unit;
          const text = shownText(x);
          const box = {
            onBlur: () => setLeft((p) => ({ ...p, [x.id]: true })),
            error: !!error,
            describedBy: x.help || error ? `${id}-note` : undefined,
          };
          const head = (
            <>
              {x.label}
              {(unit || x.optional) && (
                <span className="font-normal text-muted-foreground"> ({[unit, x.optional && "optional"].filter(Boolean).join(", ")})</span>
              )}
            </>
          );
          return (
            <div key={x.id} className="min-w-0">
              {x.options ? (
                <Select
                  label={x.optional ? `${x.label} (optional)` : x.label}
                  value={text}
                  onChange={(v) => set(x, v)}
                  empty={x.default === undefined ? "Choose" : undefined}
                  options={x.options.map((o) => ({ value: String(o.value), label: o.label }))}
                />
              ) : x.feet && !switched ? (
                <FeetBoxes id={id} label={x.optional ? `${x.label} (optional)` : x.label} value={text} onChange={(v) => set(x, v)} {...box} />
              ) : (
                <label htmlFor={id} className="block text-sm font-medium text-foreground">
                  {head}
                  <ValueInput
                    id={id}
                    value={text}
                    onChange={(v) => set(x, v)}
                    placeholder={x.placeholder ?? (x.kind === "time" ? "mm:ss" : undefined)}
                    decimal={x.kind !== "time" && !x.whole}
                    {...box}
                  />
                </label>
              )}
              {(x.help || error) && (
                <p id={`${id}-note`} className={cn("mt-1", SMALL)}>
                  {error && <span className={cn("block font-medium", WARN)}>{error}</span>}
                  {x.help}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 border-t border-border pt-5" aria-live="polite">
        {report.blocked && touched && <p className={cn("text-sm font-medium", WARN)}>{report.blocked}</p>}
        {report.rows.length > 0 && (
          <ul className="flex flex-col gap-3">
            {report.rows.map((r) => (
              <li key={r.id} className="rounded-[--radius] border border-border p-4">
                <p className="text-sm text-muted-foreground">{r.label}</p>
                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                  <p className="text-base font-semibold tabular-nums text-foreground">{r.value}</p>
                  {r.badge && <Badge tone={r.tone}>{r.badge}</Badge>}
                </div>
                {r.text && <p className="mt-1 text-sm leading-relaxed text-foreground">{r.text}</p>}
                {r.note && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.note}</p>}
              </li>
            ))}
          </ul>
        )}
        {report.missing.length > 0 && (
          <p className={cn("text-sm text-muted-foreground", report.rows.length > 0 && "mt-3")}>
            {touched ? `Still to enter: ${listText(report.missing)}.` : "Fill in the boxes to see the result."}
          </p>
        )}
        {!report.missing.length && !report.rows.length && !report.blocked && (
          <p className="text-sm text-muted-foreground">Check the values above to see the result.</p>
        )}
      </div>

      {touched && (
        <button
          type="button"
          onClick={() => {
            setEntries({});
            setLeft({});
          }}
          className={cn(BUTTON, "mt-4")}
        >
          Clear
        </button>
      )}
    </CalcCard>
  );
}

/** Height as feet and inches; hands over text such as 5'10. */
function FeetBoxes({
  id,
  label,
  value,
  onChange,
  ...box
}: { id: string; label: string; value: string; onChange: (v: string) => void } & Omit<React.ComponentProps<typeof ValueInput>, "id" | "value" | "onChange" | "label">) {
  const m = /^(\d*)'(.*)$/.exec(value);
  const inches = Number(value);
  const [ft, rest] = m ? [m[1]!, m[2]!] : value && Number.isFinite(inches) ? [String(Math.floor(inches / 12)), String(Math.round((inches % 12) * 10) / 10)] : ["", value];
  const join = (f: string, i: string) => (f || i ? (f ? `${f}'${i}` : `0'${i}`) : "");
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium text-foreground">{label}</legend>
      <div className="grid grid-cols-2 gap-2">
        {([["feet", ft, (v: string) => join(v, rest)], ["inches", rest, (v: string) => join(ft, v)]] as const).map(([unit, v, next]) => (
          <span key={unit} className="relative block">
            <ValueInput {...box} id={`${id}-${unit}`} label={`${label}, ${unit}`} value={v === "0" && unit === "feet" ? "" : v} onChange={(x) => onChange(next(x.replace(/'/g, "")))} />
            <span aria-hidden className="pointer-events-none absolute bottom-2.5 right-3 text-sm text-muted-foreground">
              {unit === "feet" ? "ft" : "in"}
            </span>
          </span>
        ))}
      </div>
    </fieldset>
  );
}

