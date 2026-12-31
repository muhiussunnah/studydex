"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";
import { BUTTON, CalcCard, FIELD, SMALL, Select, WARN } from "./calc-ui";
import { describeClock, readClock } from "./time-logic";
import { type ClockFace, US_ZONES, type ZuluClockProps, clockFace, dateTimeGroup, letterFor, offsetText, readDate, toZulu } from "./zulu-logic";

/**
 * Zulu clock: the current time in UTC, in the reader's own zone and in the US
 * zones, a date-time group to copy, and a converter from local time to Zulu.
 * The server does not know the time of the reader, so it sends placeholders of
 * the same size and the first tick in the browser fills them in.
 */

const letterText = (offset: number) => {
  const zone = letterFor(offset);
  return [zone && `${zone.letter} ${zone.name}`, offsetText(offset)].filter(Boolean).join(", ");
};

export function ZuluClock({ title, prompt, zones = US_ZONES, footnote }: ZuluClockProps) {
  const uid = useId();
  const [now, setNow] = useState<number | null>(null);
  const [copied, setCopied] = useState("");
  const [blocked, setBlocked] = useState(false);
  const [time, setTime] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [from, setFrom] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const at = Date.now();
      setNow(at);
      timer = setTimeout(tick, 1000 - (at % 1000));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  const own = now === null ? "" : Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const here = now === null ? null : clockFace(now, own);
  const group = now === null ? "" : dateTimeGroup(now);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(group);
      setCopied(group);
      setBlocked(false);
    } catch {
      setBlocked(true);
    }
  };

  // The converter starts on today's date in the reader's own zone.
  const dateBox = day ?? here?.iso ?? "";
  const date = readDate(dateBox);
  const read = readClock(time);
  const tz = from || own;
  const place = from ? zones.find((z) => z.tz === from)?.label : "your time zone";
  const error = !read ? "" : !read.ok ? read.error : read.zone ? `Leave out the letter ${read.zone} and choose the zone in the list.` : date === null ? "Choose a date." : "";
  const answer = read?.ok && !error && date !== null && tz ? toZulu(date, read.minutes, tz) : null;

  return (
    <CalcCard title={title ?? "Zulu time now"} prompt={prompt} footnote={footnote}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Face label="Zulu time (UTC)" face={now === null ? null : clockFace(now, "UTC")} line="Coordinated Universal Time" />
        <Face label="Your time" face={here} line={own.replace(/_/g, " ")} />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[--radius] border border-border p-4">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Date-time group</p>
          <p className="mt-0.5 font-mono text-base font-semibold text-foreground">{group || "------Z --- --"}</p>
        </div>
        <button type="button" onClick={copy} disabled={!group} className={cn(BUTTON, "min-w-24")}>
          {copied && copied === group ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied && copied === group ? `Copied ${copied}` : ""}
        </span>
        {blocked && <p className={cn("w-full text-sm", WARN)}>This browser blocks copying. Select the text and copy it by hand.</p>}
      </div>

      <ul aria-label="Time in other zones" className="mt-3 flex flex-col divide-y divide-border rounded-[--radius] border border-border">
        {zones.map((z) => {
          const face = now === null ? null : clockFace(now, z.tz);
          return (
            <li key={z.label} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
              <span className="min-w-0">
                <span className="block font-medium text-foreground">{z.label}</span>
                <span className="block truncate text-xs leading-relaxed text-muted-foreground">
                  {face ? `${letterText(face.offset)}${face.day ? (face.day < 0 ? ", a day behind Zulu" : ", a day ahead of Zulu") : ""}` : "\u00a0"}
                </span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-semibold text-foreground">{face?.hm ?? "--:--"}</span>
                <span className="block text-xs leading-relaxed text-muted-foreground">{face?.twelve ?? "\u00a0"}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 border-t border-border pt-5">
        <p className="mb-3 text-sm font-semibold text-foreground">Turn a local time into Zulu</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <label htmlFor={`${uid}-time`} className="block min-w-0 text-sm font-medium text-foreground">
            Local time
            <input
              id={`${uid}-time`}
              type="text"
              autoComplete="off"
              maxLength={16}
              value={time}
              placeholder="1800 or 6 pm"
              aria-invalid={!!error || undefined}
              aria-describedby={`${uid}-answer`}
              onChange={(e) => setTime(e.target.value)}
              className={FIELD}
            />
          </label>
          <label htmlFor={`${uid}-date`} className="block min-w-0 text-sm font-medium text-foreground">
            Date there
            <input id={`${uid}-date`} type="date" value={dateBox} onChange={(e) => setDay(e.target.value)} className={cn(FIELD, "appearance-none")} />
          </label>
          <Select label="Time zone" value={from} onChange={setFrom} empty="Your own time zone" options={zones.map((z) => ({ value: z.tz, label: z.label }))} />
        </div>

        <div id={`${uid}-answer`} aria-live="polite" className="mt-3">
          {error ? (
            <p className="text-sm text-foreground">{error}</p>
          ) : !answer || !read?.ok || date === null ? (
            <p className="text-sm text-muted-foreground">Type a time to see it in Zulu.</p>
          ) : (
            <div className="rounded-[--radius] border border-border p-4">
              <p className="text-sm text-muted-foreground">
                {describeClock(read.minutes).military} ({describeClock(read.minutes).twelve}) in {place} is
              </p>
              {answer.moments.map((m) => (
                <div key={m.group + m.from} className="mt-1">
                  <p className="text-base font-semibold tabular-nums text-foreground">
                    {m.time} <span className="font-normal">on {m.date}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-foreground">{m.dayNote}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Local time that day is {m.from}. Date-time group {m.group}.
                  </p>
                </div>
              ))}
              {answer.moments.length === 0 && <p className="mt-1 text-base font-semibold text-foreground">Not a real time that day</p>}
              {(answer.note || read.note) && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{[answer.note, read.note].filter(Boolean).join(" ")}</p>}
            </div>
          )}
        </div>
        <p className={cn("mt-2", SMALL)}>Daylight saving time is counted for the date you choose.</p>
      </div>
    </CalcCard>
  );
}

function Face({ label, face, line }: { label: string; face: ClockFace | null; line: string }) {
  return (
    <div className="min-w-0 rounded-[--radius] border border-border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-3xl font-semibold tabular-nums text-foreground">{face?.hms ?? "--:--:--"}</p>
      <p className="text-sm tabular-nums text-foreground">{face?.twelveSeconds ?? "\u00a0"}</p>
      <p className="mt-1 text-sm text-foreground">{face?.date ?? "\u00a0"}</p>
      <p className="truncate text-xs leading-relaxed text-muted-foreground">{line || "\u00a0"}</p>
      <p className="truncate text-xs leading-relaxed text-muted-foreground">{face ? letterText(face.offset) : "\u00a0"}</p>
    </div>
  );
}
