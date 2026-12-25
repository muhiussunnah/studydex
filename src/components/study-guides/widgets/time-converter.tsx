"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { BUTTON, CalcCard, FIELD, SMALL, Select } from "./calc-ui";
import { type TimeConverterProps, ZONES, convertZone, dayText, describeClock, military, readClock, twelveHour, zoneOf, zonesOf } from "./time-logic";

/**
 * Time converter: one box takes a time in either clock and shows the other
 * one, the spoken form and, if the page asks for it, the same moment in
 * another military letter zone.
 */

const zoneOptions = ZONES.map((z) => ({
  value: z.letter,
  label: `${z.letter} ${z.name} (UTC${z.offset < 0 ? "-" : "+"}${Math.abs(z.offset)}) ${z.where}`,
}));

export function TimeConverter({
  title,
  prompt,
  placeholder = "1800 or 6 pm",
  examples = [],
  zones = false,
  from = "R",
  to = "Z",
  list,
  url,
  urlLabel,
  footnote,
}: TimeConverterProps) {
  const uid = useId();
  const [text, setText] = useState("");
  const [start, setStart] = useState(zoneOf(from)?.letter ?? "R");
  const [end, setEnd] = useState(zoneOf(to)?.letter ?? "Z");

  const read = readClock(text);
  const clock = read?.ok ? describeClock(read.minutes) : null;
  const error = read && !read.ok ? read.error : undefined;
  // A letter typed with the time (1800Z) beats the dropdown.
  const typedZone = read?.ok ? read.zone : undefined;
  const [a, b] = [zoneOf(typedZone ?? start), zoneOf(end)];
  const moved = zones && read?.ok && a && b ? convertZone(read.minutes, a, b) : null;

  const change = (v: string) => setText(v);
  const pickStart = (letter: string) => {
    setStart(letter);
    if (typedZone) setText(text.trim().replace(/ ?[a-z]$/i, ""));
  };

  return (
    <CalcCard title={title ?? "Time converter"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      <label htmlFor={`${uid}-time`} className="block text-sm font-medium text-foreground">
        Time, in either clock
        <input
          id={`${uid}-time`}
          type="text"
          autoComplete="off"
          maxLength={16}
          value={text}
          placeholder={placeholder}
          aria-describedby={`${uid}-note`}
          onChange={(e) => change(e.target.value)}
          className={FIELD}
        />
      </label>
      <p id={`${uid}-note`} className={cn("mt-1", SMALL)}>
        Works with 1800, 18:00, 6 pm and 0600.
      </p>
      {examples.length > 0 && (
        <div role="group" aria-label="Try a time" className="mt-3 flex flex-wrap gap-2">
          {examples.map((x) => (
            <button key={x} type="button" onClick={() => change(String(x))} className={cn(BUTTON, "px-3")}>
              {x}
            </button>
          ))}
        </div>
      )}

      {zones && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Select label="Zone of this time" value={a?.letter ?? start} onChange={pickStart} options={zoneOptions} />
          <Select label="Convert to zone" value={end} onChange={setEnd} options={zoneOptions} />
        </div>
      )}

      <div className="mt-5 border-t border-border pt-5" aria-live="polite">
        {!clock || !read?.ok ? (
          <p className="text-sm text-muted-foreground">{error ?? "Type a time to see it in both clocks."}</p>
        ) : (
          <>
            <dl className="grid gap-3 sm:grid-cols-2">
              <Answer label="Military time" value={clock.military} extra={`24-hour clock ${clock.colon}`} />
              <Answer label="12-hour time" value={clock.twelve} extra={read.note} />
              <Answer label="Said out loud" value={clock.words} wide />
              {moved && a && b && (
                <Answer
                  label={`Same moment in zone ${b.letter} (${b.name})`}
                  value={`${military(moved.minutes)}${b.letter}`}
                  extra={`${twelveHour(moved.minutes)}, ${dayText(moved.day)} as ${clock.military}${a.letter}`}
                  wide
                />
              )}
            </dl>
            {zones && a && list && list.length > 0 && (
              <ul className="mt-3 flex flex-col divide-y divide-border rounded-[--radius] border border-border">
                {zonesOf(list).map((z) => {
                  const there = convertZone(read.minutes, a, z);
                  return (
                    <li key={z.letter} className="flex items-baseline justify-between gap-3 px-4 py-2.5 text-sm">
                      <span className="min-w-0 text-foreground">
                        {z.letter} {z.name} <span className="text-muted-foreground">{z.where}</span>
                      </span>
                      <span className="shrink-0 text-right tabular-nums">
                        <span className="font-semibold text-foreground">{military(there.minutes)}</span>
                        <span className="text-muted-foreground"> {twelveHour(there.minutes)}</span>
                        {there.day !== 0 && <span className="block text-xs text-muted-foreground">{dayText(there.day)}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
            {clock.note && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{clock.note}</p>}
          </>
        )}
      </div>
    </CalcCard>
  );
}

function Answer({ label, value, extra, wide }: { label: string; value: string; extra?: string; wide?: boolean }) {
  return (
    <div className={cn("rounded-[--radius] border border-border p-4", wide && "sm:col-span-2")}>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-base font-semibold text-foreground">
        {value}
        {extra && <span className="block text-sm font-normal text-muted-foreground">{extra}</span>}
      </dd>
    </div>
  );
}
