"use client";

import { cn } from "@/lib/utils";

export type TimelineEvent = {
  when: string;
  title: string;
  detail?: string;
};

export type TimelineProps = {
  events: TimelineEvent[];
};

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <ol className="flex flex-col gap-0">
        {events.map((e, i) => (
          <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
            {i < events.length - 1 && (
              <span className="absolute left-[7px] top-4 h-full w-px bg-border" aria-hidden />
            )}
            <span
              className={cn(
                "z-10 mt-1 size-3.5 shrink-0 rounded-full border-2 border-accent",
                i === 0 ? "bg-accent" : "bg-surface-1",
              )}
              aria-hidden
            />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-accent">{e.when}</div>
              <p className="mt-0.5 text-sm font-semibold text-foreground">{e.title}</p>
              {e.detail && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
