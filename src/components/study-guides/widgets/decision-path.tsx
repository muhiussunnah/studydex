"use client";

import { useState } from "react";
import { ArrowLeft, ExternalLink, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Decision path: the reader answers a few questions about their own case and
 * lands on the outcome that fits it, with the steps to take and the source.
 * Questions and outcomes come from the guide's frontmatter. An option's `next`
 * is the id of another question or of a result.
 */

export type DecisionOption = { label: string; next: string };
export type DecisionQuestion = { question: string; help?: string; options: DecisionOption[] };
export type DecisionResult = {
  badge?: string;
  tone?: "yes" | "no" | "maybe";
  title: string;
  summary?: string;
  steps?: string[];
  url?: string;
  urlLabel?: string;
};

export type DecisionPathProps = {
  title?: string;
  prompt?: string;
  start: string;
  questions: Record<string, DecisionQuestion>;
  results: Record<string, DecisionResult>;
  footnote?: string;
};

const TONE: Record<string, string> = {
  yes: "border-green-500/50 bg-green-500/10 text-foreground",
  no: "border-red-500/50 bg-red-500/10 text-foreground",
  maybe: "border-amber-500/50 bg-amber-500/10 text-foreground",
};

export function DecisionPath({ title, prompt, start, questions = {}, results = {}, footnote }: DecisionPathProps) {
  // Each entry is a question already answered, with the label the reader chose.
  const [trail, setTrail] = useState<{ id: string; label: string }[]>([]);
  const [current, setCurrent] = useState(start);

  const q = questions[current];
  const r = results[current];

  const choose = (o: DecisionOption) => {
    setTrail((t) => [...t, { id: current, label: o.label }]);
    setCurrent(o.next);
  };
  const back = () => {
    const last = trail[trail.length - 1];
    if (!last) return;
    setTrail((t) => t.slice(0, -1));
    setCurrent(last.id);
  };
  const reset = () => {
    setTrail([]);
    setCurrent(start);
  };

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Find your answer"}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}

      {trail.length > 0 && (
        <ol className="mb-4 flex flex-col gap-1.5 border-l-2 border-border pl-4 text-sm">
          {trail.map((t, i) => (
            <li key={i} className="text-muted-foreground">
              {questions[t.id]?.question} <span className="font-medium text-foreground">{t.label}</span>
            </li>
          ))}
        </ol>
      )}

      <div aria-live="polite">
        {q && (
          <div>
            <p className="text-base font-semibold text-foreground">{q.question}</p>
            {q.help && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{q.help}</p>}
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((o, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => choose(o)}
                  className={cn(
                    "rounded-[--radius] border border-border px-3 py-2.5 text-left text-sm text-foreground transition-colors",
                    "hover:border-accent hover:bg-surface-2",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {r && (
          <div className="rounded-[--radius] border border-border p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-base font-semibold text-foreground">{r.title}</p>
              {r.badge && (
                <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[r.tone ?? "maybe"])}>
                  {r.badge}
                </span>
              )}
            </div>
            {r.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.summary}</p>}
            {r.steps && r.steps.length > 0 && (
              <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-relaxed text-foreground">
                {r.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            )}
            {r.url && (
              <a
                href={r.url}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                {r.urlLabel ?? "Official source"} <ExternalLink className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {trail.length > 0 && (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={back}
            className="inline-flex h-10 items-center gap-2 rounded-[--radius] border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <ArrowLeft className="size-4" /> Back
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 items-center gap-2 rounded-[--radius] border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <RotateCcw className="size-4" /> Start over
          </button>
        </div>
      )}

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
