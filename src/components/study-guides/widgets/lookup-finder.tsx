"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lookup finder: the reader searches or picks the case they have (for example,
 * a type of information they handle) and gets the sourced answer for it:
 * a verdict badge, a short summary and labelled fields with a link to the
 * official source. All options come from the guide's frontmatter.
 */

export type LookupField = { label: string; value: string };
export type LookupOption = {
  label: string;
  /** Short verdict shown as a badge, e.g. "CUI Basic". */
  badge?: string;
  tone?: "yes" | "no" | "maybe";
  summary?: string;
  fields?: LookupField[];
  url?: string;
  urlLabel?: string;
};

export type LookupFinderProps = {
  title?: string;
  prompt?: string;
  placeholder?: string;
  options: LookupOption[];
  footnote?: string;
};

const TONE: Record<string, string> = {
  yes: "border-green-500/50 bg-green-500/10 text-foreground",
  no: "border-red-500/50 bg-red-500/10 text-foreground",
  maybe: "border-amber-500/50 bg-amber-500/10 text-foreground",
};

export function LookupFinder({ title, prompt, placeholder, options = [], footnote }: LookupFinderProps) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<number | null>(null);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return options
      .map((o, i) => ({ o, i }))
      .filter(({ o }) => !t || o.label.toLowerCase().includes(t) || (o.badge ?? "").toLowerCase().includes(t));
  }, [q, options]);

  const cur = sel !== null ? options[sel] : null;

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Look it up"}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}

      <label className="relative mb-3 block">
        <span className="sr-only">Search</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder ?? "Search"}
          className="h-10 w-full rounded-[--radius] border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
        />
      </label>

      <ul className="flex max-h-64 flex-col gap-1.5 overflow-y-auto pr-1">
        {list.map(({ o, i }) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={sel === i}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-[--radius] border px-3 py-2 text-left text-sm transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                sel === i ? "border-accent bg-accent-50/60" : "border-border hover:border-accent hover:bg-surface-2",
              )}
            >
              <span className="text-foreground">{o.label}</span>
              {o.badge && <span className="shrink-0 text-xs text-muted-foreground">{o.badge}</span>}
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="px-1 py-2 text-sm text-muted-foreground">No match. Try a shorter word.</li>}
      </ul>

      {cur && (
        <div className="mt-5 border-t border-border pt-5" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-foreground">{cur.label}</p>
            {cur.badge && (
              <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[cur.tone ?? "maybe"])}>
                {cur.badge}
              </span>
            )}
          </div>
          {cur.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cur.summary}</p>}
          {cur.fields && cur.fields.length > 0 && (
            <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[minmax(0,10rem)_1fr]">
              {cur.fields.map((f, k) => (
                <div key={k} className="contents">
                  <dt className="font-medium text-foreground">{f.label}</dt>
                  <dd className="text-muted-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {cur.url && (
            <a
              href={cur.url}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              {cur.urlLabel ?? "Official source"} <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      )}

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
