"use client";

import { useId, useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUTTON, Badge, CalcCard, FIELD, SMALL } from "./calc-ui";
import { type PasswordCheckProps, passwordReport } from "./password-logic";

/**
 * Password check: tries an example password against the rules a guide explains.
 * The text lives in this component's state and nowhere else. Do not add
 * analytics, storage, logging or a request here, and keep the field out of any
 * form, so no browser or password manager offers to save it.
 */

export function PasswordCheck(props: PasswordCheckProps) {
  const { title, prompt, footnote, url, urlLabel } = props;
  const uid = useId();
  const [text, setText] = useState("");
  const report = passwordReport(props, text);
  const all = report?.results.length ?? 0;

  return (
    <CalcCard title={title ?? "Try a password against the rules"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      <label htmlFor={`${uid}-text`} className="block text-sm font-medium text-foreground">
        Example password
        <input
          id={`${uid}-text`}
          type="text"
          value={text}
          maxLength={256}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          data-1p-ignore
          data-lpignore="true"
          data-bwignore
          aria-describedby={`${uid}-note`}
          onChange={(e) => setText(e.target.value)}
          className={cn(FIELD, "font-mono")}
        />
      </label>
      <p id={`${uid}-note`} className="mt-1 text-sm leading-relaxed text-foreground">
        <strong className="font-semibold">Make up an example. Never type a password you use.</strong>{" "}
        <span className="text-muted-foreground">The check runs in your browser. Nothing you type is sent or saved.</span>
      </p>

      <div className="mt-5 border-t border-border pt-5">
        {!report ? (
          <p className="text-sm text-muted-foreground">Type an example to see which rules it meets.</p>
        ) : (
          <>
            <div aria-live="polite">
              <Badge tone={report.passed === all ? "yes" : "no"}>
                {report.passed === all ? `Meets ${all === 1 ? "the rule" : `all ${all} rules`}` : `Meets ${report.passed} of ${all} rules`}
              </Badge>
            </div>
            <ul className="mt-3 flex flex-col divide-y divide-border rounded-[--radius] border border-border">
              {report.results.map(({ rule, ok, detail }) => (
                <li key={rule.id} className="flex items-start gap-3 px-4 py-3 text-sm">
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-foreground",
                      ok ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10",
                    )}
                  >
                    {ok ? <Check aria-hidden className="size-3" /> : <X aria-hidden className="size-3" />}
                    <span className="sr-only">{ok ? "Met:" : "Not met:"}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-foreground">{rule.label}</span>
                    <span className="mt-0.5 block break-words leading-relaxed text-foreground">{detail}</span>
                    {rule.why && <span className="mt-0.5 block leading-relaxed text-muted-foreground">{rule.why}</span>}
                    {rule.source && <Source text={rule.source} />}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 rounded-[--radius] border border-border p-4">
              <p className="text-sm text-muted-foreground">Rough size of the search, at most</p>
              <p className="mt-0.5 text-base font-semibold tabular-nums text-foreground">{report.space.bits} bits</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                {report.pattern
                  ? "This example has a common word, a run or a repeat in it, so the real figure is far lower."
                  : "This is an upper limit. It is only true when a computer picked every character at random."}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {report.space.length} characters out of {report.space.pool} possible ones ({report.space.kinds}). Each bit doubles the number of guesses. Words, names and dates are guessed long before random text.
              </p>
            </div>
            <button type="button" onClick={() => setText("")} className={cn(BUTTON, "mt-4")}>
              Clear
            </button>
          </>
        )}
      </div>
    </CalcCard>
  );
}

function Source({ text }: { text: string }) {
  const link = /^https:\/\/([^/]+)/.exec(text);
  return (
    <span className={cn("mt-0.5 block break-words", SMALL)}>
      Source:{" "}
      {link ? (
        <a href={text} target="_blank" rel="noopener" className="font-medium text-link hover:underline">
          {link[1]!.replace(/^www\./, "")}
        </a>
      ) : (
        text
      )}
    </span>
  );
}
