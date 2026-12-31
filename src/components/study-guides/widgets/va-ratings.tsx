"use client";

import { useId, useMemo, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUTTON, CalcCard, FIELD, SMALL, Select } from "./calc-ui";
import { listText } from "./calc-values";
import {
  LIMBS,
  type Limb,
  MAX_RATINGS,
  type VaPart,
  type VaRating,
  type VaRatingsProps,
  type VaStep,
  amountFor,
  explainDegree,
  explainFactor,
  explainStep,
  money,
  vaReport,
} from "./va-logic";

/**
 * VA ratings: combines several disability ratings the way 38 CFR 4.25 and 4.26
 * do and shows every step, with the monthly amount when the guide brings the
 * official rate table.
 */

type Row = { id: number; percent: string; label: string; limb: string };

const row = (id: number): Row => ({ id, percent: "", label: "", limb: "" });
const PERCENTS = Array.from({ length: 11 }, (_, i) => ({ value: String(i * 10), label: `${i * 10} percent` })).reverse();
const LIMB_OPTIONS = LIMBS.map((l) => ({ value: l.id, label: l.label }));

const named = (p: VaPart) => `${p.value}${p.name && ` (${p.name})`}`;

export function VaRatings({ title, prompt, url, urlLabel, footnote, amounts }: VaRatingsProps) {
  const uid = useId();
  const [rows, setRows] = useState<Row[]>([row(1), row(2)]);
  const [column, setColumn] = useState(0);

  const ratings = useMemo(
    () => rows.filter((r) => r.percent).map((r): VaRating => ({ percent: Number(r.percent), label: r.label, limb: (r.limb || undefined) as Limb | undefined })),
    [rows],
  );
  const report = useMemo(() => vaReport(ratings), [ratings]);
  const amount = amountFor(amounts, report.degree, column);
  const touched = rows.some((r) => r.percent || r.label || r.limb);

  const change = (id: number, part: Partial<Row>) => setRows((p) => p.map((r) => (r.id === id ? { ...r, ...part } : r)));
  const add = () => setRows((p) => [...p, row(Math.max(0, ...p.map((r) => r.id)) + 1)]);

  return (
    <CalcCard title={title ?? "Combined rating"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      <div className="flex flex-col gap-3">
        {rows.map((r, i) => (
          <fieldset key={r.id} className="min-w-0 rounded-[--radius] border border-border p-4">
            <legend className="px-1 text-sm font-semibold text-foreground">Rating {i + 1}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Select label="Percent" value={r.percent} onChange={(v) => change(r.id, { percent: v })} empty="Choose" options={PERCENTS} />
              <Select label="Arm or leg" value={r.limb} onChange={(v) => change(r.id, { limb: v })} empty="Neither" options={LIMB_OPTIONS} />
              <div className="col-span-2 flex items-end gap-2 sm:col-span-1">
                <label className="block min-w-0 flex-1 text-sm font-medium text-foreground">
                  Name <span className="font-normal text-muted-foreground">(optional)</span>
                  <input type="text" value={r.label} maxLength={40} autoComplete="off" onChange={(e) => change(r.id, { label: e.target.value })} className={FIELD} />
                </label>
                {rows.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove rating ${i + 1}`}
                    onClick={() => setRows((p) => p.filter((x) => x.id !== r.id))}
                    className={cn(BUTTON, "flex w-10 shrink-0 items-center justify-center px-0")}
                  >
                    <X aria-hidden className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {rows.length < MAX_RATINGS && (
          <button type="button" onClick={add} className={BUTTON}>
            Add a rating
          </button>
        )}
        {touched && (
          <button type="button" onClick={() => setRows([row(1), row(2)])} className={BUTTON}>
            Clear
          </button>
        )}
      </div>
      <p className={cn("mt-2", SMALL)}>Arm covers hand to shoulder, leg covers foot to hip. This tool does not send or save what you enter.</p>

      <div className="mt-5 border-t border-border pt-5">
        <div aria-live="polite">
          {ratings.length === 0 ? (
            <p className="text-sm text-muted-foreground">Choose a percent to see the combined rating.</p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">Combined VA rating</p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums text-foreground">{report.degree} percent</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                Combined value {report.value}. {explainDegree(report)}
              </p>
            </>
          )}
        </div>

        {ratings.length > 0 && amounts && (
          <div className="mt-4 rounded-[--radius] border border-border p-4">
            {amounts.columns.length > 1 && (
              <div className="mb-3">
                <Select label="Amount for" value={String(column)} onChange={(v) => setColumn(Number(v))} options={amounts.columns.map((c, i) => ({ value: String(i), label: c }))} />
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              Monthly amount at {report.degree} percent{amounts.columns.length === 1 && `, ${amounts.columns[0]}`}
            </p>
            <p className="mt-0.5 text-base font-semibold tabular-nums text-foreground" aria-live="polite">
              {amount === undefined ? "No monthly amount" : money(amount)}
            </p>
            <p className={cn("mt-1", SMALL)}>Rates effective {amounts.effective}.</p>
            {amounts.url && (
              <a href={amounts.url} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-link hover:underline">
                {amounts.urlLabel ?? "Official rates"} <ExternalLink aria-hidden className="size-3.5 shrink-0" />
              </a>
            )}
          </div>
        )}

        {report.counted > 0 && (
          <section aria-labelledby={`${uid}-steps`} className="mt-5">
            <p id={`${uid}-steps`} className="text-sm font-semibold text-foreground">
              Every step
            </p>
            {report.group && (
              <div className="mt-3 rounded-[--radius] border border-border p-4">
                <p className="text-sm font-semibold text-foreground">Both sides first: the bilateral factor</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {listText(report.group.order.map(named))} affect both arms or both legs, so they are combined on their own.
                </p>
                <Steps steps={report.group.steps} />
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  <span className="font-semibold">Add 10 percent: {report.group.withFactor}.</span> {explainFactor(report.group)}
                </p>
              </div>
            )}
            {report.left.length > 0 && report.standard && (
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                {listText(report.left.map(named))} {report.left.length === 1 ? "is" : "are"} kept out of the bilateral factor. With {report.left.length === 1 ? "it" : "them"} the combined
                value would be {report.standard.value}, which is only {report.standard.degree} percent. The rule (38 CFR 4.26(d)) gives you the higher rating.
              </p>
            )}
            <div className="mt-3 rounded-[--radius] border border-border p-4">
              <p className="text-sm font-semibold text-foreground">{report.steps.length ? "Highest to lowest" : "One value, nothing to combine"}</p>
              <p className="mt-0.5 break-words text-sm leading-relaxed text-muted-foreground">{report.order.map(named).join(", ")}</p>
              <Steps steps={report.steps} />
            </div>
          </section>
        )}
        {report.zeros > 0 && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A rating of 0 percent does not change the combined value.</p>}
      </div>
    </CalcCard>
  );
}

function Steps({ steps }: { steps: VaStep[] }) {
  if (!steps.length) return null;
  return (
    <ol className="mt-3 flex flex-col gap-3">
      {steps.map((s, i) => (
        <li key={i} className="text-sm">
          <p className="break-words font-medium tabular-nums text-foreground">
            {s.from} and {named(s.with)} give {s.value}
          </p>
          <p className="mt-0.5 leading-relaxed tabular-nums text-muted-foreground">{explainStep(s)}</p>
        </li>
      ))}
    </ol>
  );
}
