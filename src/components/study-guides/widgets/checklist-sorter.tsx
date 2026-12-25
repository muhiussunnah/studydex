"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Checklist sorter: the reader ticks what applies to their own situation
 * (for example, what a planned social media post contains) and gets each
 * ticked item sorted into its group, with the reason and the action to take.
 * All content comes from the guide's frontmatter, so each page brings its own
 * sourced groups and items.
 */

export type ChecklistGroup = { id: string; label: string; description?: string };
export type ChecklistItem = { label: string; group: string; why?: string; action?: string };

export type ChecklistSorterProps = {
  title?: string;
  prompt?: string;
  groups: ChecklistGroup[];
  items: ChecklistItem[];
  /** Heading above the result, e.g. "What your post would reveal". */
  resultLabel?: string;
  /** Shown when nothing is ticked after "Check". */
  emptyText?: string;
  footnote?: string;
};

export function ChecklistSorter({
  title,
  prompt,
  groups = [],
  items = [],
  resultLabel = "Your result",
  emptyText = "Nothing ticked.",
  footnote,
}: ChecklistSorterProps) {
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (i: number) => {
    setChecked(false);
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  };

  const byGroup = groups
    .map((g) => ({
      g,
      hits: picked.map((i) => items[i]).filter((it): it is ChecklistItem => !!it && it.group === g.id),
    }))
    .filter((x) => x.hits.length > 0);

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Check your own case"}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}

      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((it, i) => {
          const on = picked.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                className={cn(
                  "flex w-full items-start gap-3 rounded-[--radius] border px-3 py-2.5 text-left text-sm transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                  on ? "border-accent bg-accent-50/60" : "border-border hover:border-accent hover:bg-surface-2",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm border",
                    on ? "border-accent bg-accent text-accent-foreground" : "border-border-strong",
                  )}
                >
                  {on && <Check className="size-3" />}
                </span>
                <span className="text-foreground">{it.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex h-10 items-center rounded-[--radius] bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          Check
        </button>
        {(picked.length > 0 || checked) && (
          <button
            type="button"
            onClick={() => {
              setPicked([]);
              setChecked(false);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-[--radius] border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <RotateCcw className="size-4" /> Reset
          </button>
        )}
      </div>

      {checked && (
        <div className="mt-5 border-t border-border pt-5" aria-live="polite">
          <div className="mb-3 text-sm font-semibold text-foreground">
            {resultLabel}
            {picked.length > 0 && (
              <span className="ml-2 font-normal text-muted-foreground">
                {picked.length} of {items.length} ticked, in {byGroup.length} of {groups.length} groups
              </span>
            )}
          </div>
          {picked.length === 0 ? (
            <p className="text-sm text-muted-foreground">{emptyText}</p>
          ) : (
            <div className="flex flex-col gap-4">
              {byGroup.map(({ g, hits }) => (
                <div key={g.id} className="rounded-[--radius] border border-border p-4">
                  <p className="text-sm font-semibold text-foreground">{g.label}</p>
                  {g.description && <p className="mt-0.5 text-xs text-muted-foreground">{g.description}</p>}
                  <ul className="mt-3 flex flex-col gap-3">
                    {hits.map((it, k) => (
                      <li key={k} className="text-sm">
                        <p className="font-medium text-foreground">{it.label}</p>
                        {it.why && <p className="mt-0.5 leading-relaxed text-muted-foreground">{it.why}</p>}
                        {it.action && (
                          <p className="mt-1 leading-relaxed text-foreground">
                            <span className="font-semibold text-accent">Do instead: </span>
                            {it.action}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
