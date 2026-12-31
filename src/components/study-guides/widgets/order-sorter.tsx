"use client";

import { useId, useState } from "react";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUTTON, CalcCard, FIELD, Select } from "./calc-ui";
import { type OrderSorterProps, findItems, inOrder, rackRows, rankText } from "./order-logic";

/**
 * Order sorter: the reader ticks the items they have (ribbons, tubes, unit
 * awards) and gets them back in the official order. The order is the order of
 * the list in the guide's frontmatter. With perRow the result is also drawn as
 * a ribbon rack.
 */

export function OrderSorter({
  title,
  prompt,
  lists = [],
  perRow = 1,
  resultLabel = "In official order",
  countLabel = "Ticked",
  url,
  urlLabel,
  footnote,
}: OrderSorterProps) {
  const uid = useId();
  const [listId, setListId] = useState(lists[0]?.id ?? "");
  const [query, setQuery] = useState("");
  /** Ticks per list, so switching lists and back loses nothing. */
  const [ticks, setTicks] = useState<Record<string, number[]>>({});

  const list = lists.find((l) => l.id === listId) ?? lists[0];
  const picked = (list && ticks[list.id]) ?? [];
  const total = list?.items?.length ?? 0;
  const groups = findItems(list, query);
  const done = inOrder(list, picked);

  const setPicked = (next: number[]) => list && setTicks((p) => ({ ...p, [list.id]: next }));
  const toggle = (i: number) => setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i]);

  return (
    <CalcCard title={title ?? "Put yours in order"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      {lists.length > 1 && (
        <div className="mb-3">
          <Select
            label="List"
            value={list?.id ?? ""}
            onChange={(v) => {
              setListId(v);
              setQuery("");
            }}
            options={lists.map((l) => ({ value: l.id, label: l.label }))}
          />
        </div>
      )}

      {total > 8 && (
        <label className="relative mb-3 block">
          <span className="sr-only">Search the list</span>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" autoComplete="off" className={cn(FIELD, "mt-0 pl-9")} />
        </label>
      )}

      <div role="group" aria-label={list?.label ?? "Items"} className="max-h-80 overflow-y-auto pr-1">
        {groups.map(({ group, choices }, g) => (
          <div key={group ?? ""} className={cn(g > 0 && "mt-4")}>
            {group && (
              <p id={`${uid}-g${g}`} className="mb-1.5 text-xs font-semibold text-muted-foreground">
                {group}
              </p>
            )}
            <ul aria-labelledby={group ? `${uid}-g${g}` : undefined} className="flex flex-col gap-1.5">
              {choices.map(({ item, index }) => {
                const on = picked.includes(index);
                return (
                  <li key={index}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(index)}
                      className={cn(
                        "flex min-h-10 w-full items-start gap-3 rounded-[--radius] border px-3 py-2 text-left text-sm transition-colors",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                        on ? "border-accent bg-accent-50/60 dark:bg-accent-500/10" : "border-border hover:border-accent hover:bg-surface-2",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm border",
                          on ? "border-accent bg-accent text-accent-foreground" : "border-border-strong",
                        )}
                      >
                        {on && <Check className="size-3" />}
                      </span>
                      <span className="min-w-0 flex-1 break-words text-foreground">{item.label}</span>
                      {item.swatches && <Swatches colors={item.swatches} className="mt-0.5 h-4 w-12 shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {groups.length === 0 && <p className="px-1 py-2 text-sm text-muted-foreground">No match. Try a shorter word.</p>}
      </div>

      <div className="mt-5 border-t border-border pt-5">
        <p className="text-sm font-semibold text-foreground">
          {resultLabel}{" "}
          <span className="font-normal text-muted-foreground" aria-live="polite">
            ({countLabel}: {done.length} of {total})
          </span>
        </p>
        {done.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">Tick what you have. The order appears here.</p>
        ) : (
          <>
            {perRow > 1 && (
              <div className="mt-3 rounded-[--radius] border border-border bg-surface-2 p-4">
                <div aria-hidden className="mx-auto flex flex-col gap-0.5" style={{ maxWidth: `${perRow * 6}rem` }}>
                  {rackRows(done.map((item, i) => ({ item, place: i + 1 })), perRow).map((row, r) => (
                    <div key={r} className="flex justify-center gap-0.5">
                      {row.map(({ item, place }) => (
                        <span key={place} title={item.label} className="block" style={{ width: `${100 / perRow}%` }}>
                          {item.swatches ? (
                            <Swatches colors={item.swatches} className="aspect-[11/3] w-full" />
                          ) : (
                            <span className="flex aspect-[11/3] w-full items-center justify-center border border-muted-foreground bg-surface-1 text-xs font-semibold leading-none text-foreground">
                              {place}
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">Seen from the front. The first one is at the top left.</p>
              </div>
            )}
            <ol className="mt-3 flex flex-col divide-y divide-border rounded-[--radius] border border-border">
              {done.map((item, i) => (
                <li key={item.label} className="flex items-start gap-3 px-4 py-2.5 text-sm">
                  <span className="w-6 shrink-0 font-semibold tabular-nums text-foreground">{i + 1}.</span>
                  <span className="min-w-0 flex-1 break-words">
                    <span className="font-medium text-foreground">{item.label}</span>
                    {item.rank !== undefined && <span className="text-muted-foreground"> ({rankText(item.rank)})</span>}
                    {item.note && <span className="mt-0.5 block leading-relaxed text-muted-foreground">{item.note}</span>}
                  </span>
                  {item.swatches && <Swatches colors={item.swatches} className="mt-0.5 h-4 w-12 shrink-0" />}
                </li>
              ))}
            </ol>
            <button type="button" onClick={() => setPicked([])} className={cn(BUTTON, "mt-4")}>
              Clear
            </button>
          </>
        )}
      </div>
    </CalcCard>
  );
}

/** Flat stripe bar; decoration only, the name is always next to it as text. */
function Swatches({ colors, className }: { colors: string[]; className?: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${colors.length || 1} 1`} preserveAspectRatio="none" shapeRendering="crispEdges" className={cn("block border border-muted-foreground", className)}>
      {colors.map((c, i) => (
        <rect key={i} x={i} width={1} height={1} fill={c} />
      ))}
    </svg>
  );
}
