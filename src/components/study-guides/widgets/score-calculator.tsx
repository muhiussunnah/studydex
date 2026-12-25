"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { type Tone, formatNumber, listText, parseNumber } from "./calc-values";
import { BUTTON, Badge, CalcCard, FIELD, SMALL, Select, TONE, ValueInput, WARN } from "./calc-ui";
import {
  type EventReport,
  type ScoreCalculatorProps,
  type ScoreReport,
  ageGroupOf,
  chosenOption,
  compileScore,
  eventsFor,
  scoreReport,
} from "./score-logic";

/**
 * Score calculator: the reader enters the results of a fitness test and gets
 * the points per event, the total, the category and what is still missing.
 * The official score tables come from the guide's frontmatter.
 */

const PLACEHOLDER = { reps: "0", time: "mm:ss", seconds: "0", distance: "0", weight: "0", ratio: "0", number: "0" };
const STATUS: Record<ScoreReport["status"], { text: string; tone: Tone } | null> = {
  pass: { text: "Pass", tone: "yes" },
  fail: { text: "Not passing", tone: "no" },
  incomplete: null,
  scored: null,
  empty: null,
};

export function ScoreCalculator(props: ScoreCalculatorProps) {
  const { title, prompt, url, urlLabel, footnote, askAge } = props;
  const c = useMemo(() => compileScore(props), [props]);
  const uid = useId();
  const [standard, setStandard] = useState(c.standards[0]?.id);
  const [sex, setSex] = useState(c.sexes[0]?.id);
  const [group, setGroup] = useState(c.ages[0]?.id);
  const [years, setYears] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [left, setLeft] = useState<Record<string, boolean>>({});

  const typed = parseNumber(years);
  const age = askAge ? (typed.ok ? ageGroupOf(c, Math.floor(typed.value)) : undefined) : group;
  const std = c.standards.find((s) => s.id === standard);
  const who = { standard, sex, age };
  const ready = !askAge || age !== undefined;
  const report = scoreReport(c, { ...who, values, choices });
  const byId = new Map(report.events.map((e) => [e.id, e]));

  const name = (list: { id: string; label: string }[], id?: string) => list.find((x) => x.id === id)?.label;
  const person = [
    std?.label,
    c.sexes.length > 0 && (std?.sex ? "same table for everyone" : name(c.sexes, sex)),
    c.ages.length > 0 && !std?.age && age && `${props.ageLabel ?? "Age"} ${name(c.ages, age)}`,
  ].filter(Boolean);

  const set = (id: string, v: string) => setValues((p) => ({ ...p, [id]: v }));
  const status = STATUS[report.status];

  return (
    <CalcCard title={title ?? "Score calculator"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      <div className="grid gap-3 sm:grid-cols-2">
        {c.standards.length > 1 && (
          <Select
            label={props.standardLabel ?? "Standard"}
            value={standard ?? ""}
            onChange={setStandard}
            options={c.standards.map((s) => ({ value: s.id, label: s.label }))}
          />
        )}
        {c.sexes.length > 1 && !std?.sex && (
          <Select label="Sex" value={sex ?? ""} onChange={setSex} options={c.sexes.map((s) => ({ value: s.id, label: s.label }))} />
        )}
        {c.ages.length > 1 && !std?.age && !askAge && (
          <Select
            label={props.ageLabel ?? "Age group"}
            value={group ?? ""}
            onChange={setGroup}
            options={c.ages.map((a) => ({ value: a.id, label: a.label }))}
          />
        )}
        {askAge && !std?.age && (
          <label className="block text-sm font-medium text-foreground">
            {props.ageLabel ?? "Age"}
            <ValueInput id={`${uid}-age`} value={years} onChange={setYears} placeholder="Years" decimal={false} describedBy={`${uid}-age-note`} />
            <span id={`${uid}-age-note`} className={cn("mt-1 block", SMALL)}>
              {age ? `Age group ${name(c.ages, age)}` : years.trim() ? "No table for this age." : "The tables depend on your age."}
            </span>
          </label>
        )}
      </div>
      {std?.note && <p className={cn("mt-2", SMALL)}>{std.note}</p>}

      <div className="mt-5 grid gap-x-4 gap-y-5 border-t border-border pt-5 sm:grid-cols-2">
        {eventsFor(c, who).map((e) => {
          const r = byId.get(e.id);
          const o = chosenOption(e, choices);
          const id = `${uid}-${e.id}`;
          const value = values[e.id] ?? "";
          const error = left[e.id] && r?.state === "invalid" ? r.error : undefined;
          const targets = ready && r && [r.toPass && `Minimum ${r.toPass}.`, r.toMax && `Full points at ${r.toMax}.`].filter(Boolean).join(" ");
          const unit = o.kind === "time" ? "mm:ss" : (o.unit ?? (o.kind === "seconds" ? "seconds" : ""));
          const box = {
            onBlur: () => setLeft((p) => ({ ...p, [e.id]: true })),
            placeholder: PLACEHOLDER[o.kind],
            error: !!error,
            describedBy: `${id}-note`,
            decimal: o.kind !== "reps" && o.kind !== "time",
          };
          const grouped = e.options.length > 1 || o.kind === "ratio";
          const head = (
            <>
              {e.label}
              {unit && <span className="font-normal text-muted-foreground"> ({unit})</span>}
            </>
          );
          return (
            <div key={e.id} className="min-w-0">
              {grouped ? (
                <fieldset className="min-w-0">
                  <legend className="text-sm font-medium text-foreground">{head}</legend>
                  {e.options.length > 1 && (
                    <select
                      aria-label={`${e.label}: exercise`}
                      value={o.id}
                      onChange={(ev) => {
                        setChoices((p) => ({ ...p, [e.id]: ev.target.value }));
                        set(e.id, "");
                      }}
                      className={cn(FIELD, "truncate")}
                    >
                      {e.options.map((x) => (
                        <option key={x.id} value={x.id}>
                          {x.label}
                        </option>
                      ))}
                    </select>
                  )}
                  {o.kind === "ratio" ? (
                    <RatioBoxes id={id} parts={o.parts} value={value} onChange={(v) => set(e.id, v)} {...box} />
                  ) : (
                    <ValueInput id={id} label={`${o.label} result`} value={value} onChange={(v) => set(e.id, v)} {...box} />
                  )}
                </fieldset>
              ) : (
                <label htmlFor={id} className="block text-sm font-medium text-foreground">
                  {head}
                  <ValueInput id={id} value={value} onChange={(v) => set(e.id, v)} {...box} />
                </label>
              )}
              <p id={`${id}-note`} className={cn("mt-1", SMALL)}>
                {error && <span className={cn("block font-medium", WARN)}>{error}</span>}
                {[o.help ?? (grouped ? e.help : undefined), targets].filter(Boolean).join(" ")}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 border-t border-border pt-5" aria-live="polite">
        {!ready || report.status === "empty" ? (
          <p className="text-sm text-muted-foreground">
            {ready ? "Enter your results to see your points." : "Enter your age, then your results, to see your points."}
          </p>
        ) : (
          <>
            {person.length > 0 && <p className="mb-3 text-sm font-semibold text-foreground">{person.join(", ")}</p>}
            <ul className="flex flex-col divide-y divide-border rounded-[--radius] border border-border">
              {report.events.map((e) => (
                <EventLine key={e.id} e={e} />
              ))}
            </ul>

            {report.total !== undefined && (
              <div className={cn("mt-3 rounded-[--radius] border p-4", status ? TONE[status.tone] : "border-border")}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-base font-semibold text-foreground">
                    {props.total?.label ?? "Total"}: {formatNumber(report.total)}{" "}
                    <span className="text-sm font-normal text-muted-foreground">of {formatNumber(report.maximum)}</span>
                  </p>
                  {status && <Badge tone={status.tone}>{status.text}</Badge>}
                </div>
                {report.category && (
                  <p className="mt-1 text-sm text-foreground">
                    {props.categoryLabel ?? "Category"}: <span className="font-semibold">{report.category.label}</span>
                    {report.category.text && <span className="text-muted-foreground">. {report.category.text}</span>}
                  </p>
                )}
                {report.onPoints && (
                  <p className="mt-1 text-sm text-muted-foreground">On points alone this would be {report.onPoints.label}.</p>
                )}
                {report.reasons.map((x) => (
                  <p key={x} className="mt-1 text-sm text-foreground">
                    {x}
                  </p>
                ))}
              </div>
            )}

            {report.missing.length > 0 && (
              <p className="mt-3 text-sm text-muted-foreground">Still to enter: {listText(report.missing)}.</p>
            )}

            {report.weakest && (
              <p className="mt-3 text-sm text-foreground">
                <span className="font-semibold">Weakest event: {report.weakest.label}.</span>{" "}
                {report.weakest.next && (
                  <span className="text-muted-foreground">
                    The next step there is {formatNumber(report.weakest.next.points)} points at {report.weakest.next.result}.
                  </span>
                )}
              </p>
            )}

            {report.next && (
              <div className="mt-3 text-sm text-foreground">
                <p>
                  <span className="font-semibold">
                    {formatNumber(report.next.gap)} {report.next.gap === 1 ? "point" : "points"} to {report.next.label}
                  </span>{" "}
                  <span className="text-muted-foreground">
                    ({formatNumber(report.next.min)}).{" "}
                    {report.next.ways.length > 0 ? "One of these would close the gap on its own:" : "No single event can close the gap on its own."}
                  </span>
                </p>
                {report.next.ways.length > 0 && (
                  <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                    {report.next.ways.map((w) => (
                      <li key={w.label}>
                        {w.label}: {w.result}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {Object.values(values).some(Boolean) && (
        <button
          type="button"
          onClick={() => {
            setValues({});
            setLeft({});
          }}
          className={cn(BUTTON, "mt-4")}
        >
          Clear results
        </button>
      )}
    </CalcCard>
  );
}

function EventLine({ e }: { e: EventReport }) {
  const name = e.label === e.option.label ? e.label : `${e.label}: ${e.option.label}`;
  return (
    <li className="px-4 py-3 text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <span className="min-w-0 text-foreground">
          {name}
          {e.result && <span className="text-muted-foreground"> {e.result}</span>}
        </span>
        <span className="shrink-0 tabular-nums text-foreground">
          {e.state === "scored" ? (
            <>
              <span className="font-semibold">{formatNumber(e.points ?? 0)}</span>
              <span className="text-muted-foreground"> of {formatNumber(e.max)}</span>
            </>
          ) : (
            <span className="text-muted-foreground">{e.state === "no-table" ? "No table for this group" : e.state === "invalid" ? "Check the result" : "Not entered"}</span>
          )}
        </span>
      </div>
      {e.category && <p className={cn("mt-0.5", SMALL)}>{e.category}</p>}
      {e.belowMinimum && <p className={cn("mt-0.5 text-xs font-medium", WARN)}>Below the minimum of {formatNumber(e.minimum ?? 0)} points</p>}
      {e.next && (
        <p className={cn("mt-0.5", SMALL)}>
          {formatNumber(e.next.points)} points at {e.next.result}
        </p>
      )}
    </li>
  );
}

/** Two boxes whose values are divided, for example waist and height. */
function RatioBoxes({
  id,
  parts = ["First value", "Second value"],
  value,
  onChange,
  ...box
}: { id: string; parts?: [string, string]; value: string; onChange: (v: string) => void } & Omit<React.ComponentProps<typeof ValueInput>, "id" | "value" | "onChange" | "label">) {
  const [a = "", b = ""] = value.split("/");
  return (
    <div className="mt-1 grid grid-cols-2 gap-2">
      {([[parts[0], a, (v: string) => `${v}/${b}`], [parts[1], b, (v: string) => `${a}/${v}`]] as const).map(([label, v, join], i) => (
        <label key={label} className="block text-xs text-muted-foreground">
          {label}
          <ValueInput {...box} id={`${id}-${i}`} value={v} onChange={(x) => onChange(join(x.replace(/\//g, "")))} />
        </label>
      ))}
    </div>
  );
}
