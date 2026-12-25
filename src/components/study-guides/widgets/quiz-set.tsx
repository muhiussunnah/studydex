"use client";

import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Quiz set: a short practice drill of several questions. The reader answers
 * them one by one, sees why each answer is right with its source, and ends
 * with a score and the topics to review. Questions come from the frontmatter.
 */

export type QuizSetQuestion = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  why?: string;
  /** Short topic name, used in the review list, e.g. "Spillage". */
  topic?: string;
};

export type QuizSetProps = {
  title?: string;
  prompt?: string;
  questions: QuizSetQuestion[];
  footnote?: string;
};

export function QuizSet({ title, prompt, questions = [], footnote }: QuizSetProps) {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<(number | undefined)[]>([]);

  const total = questions.length;
  const done = at >= total;
  const cur = questions[at];
  const pick = picks[at];
  const answered = pick !== undefined;

  const score = questions.reduce((n, x, i) => n + (picks[i] === x.answer ? 1 : 0), 0);
  const missed = questions.filter((x, i) => picks[i] !== undefined && picks[i] !== x.answer);

  const choose = (i: number) => {
    if (answered) return;
    setPicks((p) => {
      const next = [...p];
      next[at] = i;
      return next;
    });
  };
  const reset = () => {
    setAt(0);
    setPicks([]);
  };

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Practice set"}</span>
        <span className="text-xs text-muted-foreground">
          {done ? `Score ${score} of ${total}` : `Question ${at + 1} of ${total}`}
        </span>
      </div>
      {prompt && at === 0 && !answered && <p className="mb-4 text-sm text-muted-foreground">{prompt}</p>}

      {!done && cur && (
        <div>
          <p className="mb-4 text-[0.95rem] font-medium text-foreground">{cur.q}</p>
          <ul className="flex flex-col gap-2">
            {cur.options.map((opt, i) => {
              const right = answered && i === cur.answer;
              const wrong = answered && i === pick && i !== cur.answer;
              return (
                <li key={`${at}-${i}`}>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    disabled={answered}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[--radius] border px-4 py-3 text-left text-sm transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]",
                      !answered && "border-border hover:border-accent hover:bg-surface-2",
                      right && "border-green-500/60 bg-green-500/10",
                      wrong && "border-red-500/60 bg-red-500/10",
                      answered && !right && !wrong && "border-border opacity-70",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border border-border-strong text-[0.7rem] font-semibold",
                        right && "border-green-600 bg-green-600 text-white",
                        wrong && "border-red-600 bg-red-600 text-white",
                      )}
                    >
                      {right ? <Check className="size-3" /> : wrong ? <X className="size-3" /> : String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-foreground">{opt}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite">
            {answered && (
              <div className="mt-4 border-t border-border pt-4">
                <p className={cn("text-sm font-semibold", pick === cur.answer ? "text-green-600" : "text-red-600")}>
                  {pick === cur.answer ? "Correct" : "Not quite"}
                </p>
                {cur.why && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{cur.why}</p>}
                <button
                  type="button"
                  onClick={() => setAt((n) => n + 1)}
                  className="mt-4 inline-flex h-10 items-center rounded-[--radius] bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  {at + 1 < total ? "Next question" : "See my score"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {done && total > 0 && (
        <div aria-live="polite">
          <p className="mt-2 text-lg font-semibold text-foreground">
            You got {score} of {total} right.
          </p>
          {missed.length > 0 ? (
            <>
              <p className="mt-2 text-sm text-muted-foreground">Review these before you take the course check:</p>
              <ul className="mt-2 flex flex-col gap-2">
                {missed.map((x, i) => (
                  <li key={i} className="rounded-[--radius] border border-border px-4 py-3 text-sm">
                    <p className="font-medium text-foreground">{x.topic ? `${x.topic}: ${x.q}` : x.q}</p>
                    <p className="mt-0.5 text-muted-foreground">{x.options[x.answer]}</p>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">No topics to review.</p>
          )}
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-[--radius] border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <RotateCcw className="size-4" /> Start over
          </button>
        </div>
      )}

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
