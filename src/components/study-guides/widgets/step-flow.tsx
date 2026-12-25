"use client";

import { useState } from "react";
import { ChevronRight, CornerDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepFlowStep = {
  label: string;
  detail?: string;
};

export type StepFlowProps = {
  /** "steps" = ordered checklist/sequence; "decision" = branching yes/no walk. */
  mode?: "steps" | "decision";
  steps: StepFlowStep[];
  /** For decision mode: the outcome text shown at the end. */
  outcome?: string;
};

export function StepFlow({ mode = "steps", steps, outcome }: StepFlowProps) {
  const [active, setActive] = useState(0);

  if (mode === "decision") {
    return (
      <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
        <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-accent">
          Walk the decision
        </div>
        <ol className="flex flex-col gap-3">
          {steps.map((s, i) => (
            <li
              key={i}
              className={cn(
                "rounded-[--radius] border p-4 transition-colors",
                i <= active ? "border-accent/50 bg-accent-50/40" : "border-border opacity-60",
              )}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">{s.label}</p>
                  {s.detail && i <= active && (
                    <p className="mt-1 flex gap-1.5 text-sm text-muted-foreground">
                      <CornerDownRight className="mt-0.5 size-3.5 shrink-0" />
                      {s.detail}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center gap-3">
          {active < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setActive((a) => Math.min(a + 1, steps.length - 1))}
              className="inline-flex h-10 items-center gap-1.5 rounded-[--radius] bg-accent px-4 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
            >
              Next step <ChevronRight className="size-4" />
            </button>
          ) : (
            outcome && (
              <p className="rounded-[--radius] border border-green-500/40 bg-green-500/10 px-4 py-2 text-sm font-medium text-foreground">
                {outcome}
              </p>
            )
          )}
          {active > 0 && (
            <button
              type="button"
              onClick={() => setActive(0)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Restart
            </button>
          )}
        </div>
      </div>
    );
  }

  // ordered steps / checklist
  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <ol className="flex flex-col gap-0">
        {steps.map((s, i) => (
          <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <span className="absolute left-[15px] top-8 h-full w-px bg-border" aria-hidden />
            )}
            <span className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-accent bg-surface-1 text-sm font-bold text-accent">
              {i + 1}
            </span>
            <div className="pt-0.5">
              <p className="text-sm font-semibold text-foreground">{s.label}</p>
              {s.detail && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
