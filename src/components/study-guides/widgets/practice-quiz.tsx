"use client";

import { useState } from "react";
import { Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export type PracticeQuizProps = {
  /** The question stem. Defaults to the page's H1 when omitted. */
  question?: string;
  options: string[];
  /** Indices of correct option(s). More than one → multi-select. */
  correct: number[];
  /** Shown after the user checks their answer. */
  explanation?: string;
};

export function PracticeQuiz({ question, options, correct, explanation }: PracticeQuizProps) {
  const multi = correct.length > 1;
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const correctSet = new Set(correct);
  const toggle = (i: number) => {
    if (checked) return;
    setPicked((p) =>
      multi ? (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]) : [i],
    );
  };
  const isRight =
    checked &&
    picked.length === correct.length &&
    picked.every((i) => correctSet.has(i));

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">
        Practice question{multi ? " · select all that apply" : ""}
      </div>
      {question ? (
        <p className="mb-4 text-[0.95rem] font-medium text-foreground">{question}</p>
      ) : (
        <div className="mb-4" />
      )}
      <ul className="flex flex-col gap-2">
        {options.map((opt, i) => {
          const isPicked = picked.includes(i);
          const showRight = checked && correctSet.has(i);
          const showWrong = checked && isPicked && !correctSet.has(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={isPicked}
                disabled={checked}
                className={cn(
                  "flex w-full items-center gap-3 rounded-[--radius] border px-4 py-3 text-left text-sm transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                  !checked && "border-border hover:border-accent hover:bg-surface-2",
                  isPicked && !checked && "border-accent bg-accent-50/60",
                  showRight && "border-green-500/60 bg-green-500/10",
                  showWrong && "border-red-500/60 bg-red-500/10",
                  checked && !showRight && !showWrong && "border-border opacity-70",
                )}
              >
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.7rem] font-semibold",
                    isPicked ? "border-accent" : "border-border-strong",
                    showRight && "border-green-600 bg-green-600 text-white",
                    showWrong && "border-red-600 bg-red-600 text-white",
                  )}
                >
                  {showRight ? <Check className="size-3" /> : showWrong ? <X className="size-3" /> : String.fromCharCode(65 + i)}
                </span>
                <span className="text-foreground">{opt}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center gap-3">
        {!checked ? (
          <button
            type="button"
            onClick={() => setChecked(true)}
            disabled={picked.length === 0}
            className="inline-flex h-10 items-center rounded-[--radius] bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
          >
            Check answer
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setChecked(false);
              setPicked([]);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-[--radius] border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <RotateCcw className="size-4" /> Try again
          </button>
        )}
        {checked && (
          <span className={cn("text-sm font-semibold", isRight ? "text-green-600" : "text-red-600")}>
            {isRight ? "Correct" : "Not quite"}
          </span>
        )}
      </div>

      {checked && explanation && (
        <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
          {explanation}
        </p>
      )}
    </div>
  );
}
