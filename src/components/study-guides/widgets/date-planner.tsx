"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Date planner: the reader picks their case and enters one date of their own
 * (for example, the day they left a cleared job) and gets every deadline that
 * follows from it. Cases, offsets and notes come from the guide's frontmatter.
 */

export type DateRow = {
  label: string;
  /** Offsets from the entered date. Negative values count back. */
  years?: number;
  months?: number;
  days?: number;
  note?: string;
};
export type DateCase = { label: string; dateLabel?: string; rows: DateRow[] };

export type DatePlannerProps = {
  title?: string;
  prompt?: string;
  caseLabel?: string;
  /** Label of the date field when a case does not set its own. */
  dateLabel?: string;
  cases: DateCase[];
  footnote?: string;
};

const DAY = 86_400_000;

/** Parses yyyy-mm-dd as a UTC day, so no time zone can shift it. */
function parseDay(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return y >= 1950 && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d ? dt : null;
}

/** Adds an offset; Jan 31 + 1 month gives the last day of February. */
export function addOffset(from: Date, row: Pick<DateRow, "years" | "months" | "days">): Date {
  const months = (row.years ?? 0) * 12 + (row.months ?? 0);
  const y = from.getUTCFullYear();
  const m = from.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const base = Date.UTC(y, m, Math.min(from.getUTCDate(), lastDay));
  return new Date(base + (row.days ?? 0) * DAY);
}

const fmt = (d: Date) =>
  d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** Distance from today in the unit people would say: days, then months, then years. */
export function relative(d: Date, now: Date = new Date()): { text: string; past: boolean } {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const n = Math.round((d.getTime() - today) / DAY);
  if (n === 0) return { text: "today", past: false };
  const abs = Math.abs(n);
  const [count, unit] = abs < 90 ? [abs, "day"] : abs < 730 ? [Math.round(abs / 30.44), "month"] : [Math.round(abs / 365.25), "year"];
  const span = `${count} ${unit}${count === 1 ? "" : "s"}`;
  return n > 0 ? { text: `in ${span}`, past: false } : { text: `${span} ago`, past: true };
}

/** A row that counts back from the date is a look-back, not a missed deadline. */
const countsBack = (row: DateRow) => (row.years ?? 0) * 365 + (row.months ?? 0) * 30 + (row.days ?? 0) < 0;

export function DatePlanner({
  title,
  prompt,
  caseLabel = "Your case",
  dateLabel = "Your date",
  cases = [],
  footnote,
}: DatePlannerProps) {
  const [ci, setCi] = useState(0);
  const [value, setValue] = useState("");

  const c = cases[ci];
  const day = parseDay(value);
  const field =
    "mt-1 h-10 w-full rounded-[--radius] border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]";

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Work out your dates"}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}

      <div className="grid gap-3 sm:grid-cols-2">
        {cases.length > 1 && (
          <label className="block text-sm font-medium text-foreground">
            {caseLabel}
            <select value={ci} onChange={(e) => setCi(Number(e.target.value))} className={field}>
              {cases.map((x, i) => (
                <option key={i} value={i}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="block text-sm font-medium text-foreground">
          {c?.dateLabel ?? dateLabel}
          <input type="date" value={value} onChange={(e) => setValue(e.target.value)} className={field} />
        </label>
      </div>

      <div className="mt-5 border-t border-border pt-5" aria-live="polite">
        {!day || !c ? (
          <p className="text-sm text-muted-foreground">Enter a date to see your deadlines.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {c.rows.map((row, i) => {
              const d = addOffset(day, row);
              const rel = relative(d);
              return (
                <li key={i} className="rounded-[--radius] border border-border p-4">
                  <p className="text-sm text-muted-foreground">{row.label}</p>
                  <p className="mt-0.5 text-base font-semibold text-foreground">
                    {fmt(d)}
                    <span className={cn("ml-2 text-sm font-normal", rel.past && !countsBack(row) ? "text-red-600" : "text-muted-foreground")}>
                      {rel.text}
                    </span>
                  </p>
                  {row.note && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{row.note}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
