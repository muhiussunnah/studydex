"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { BUTTON, CalcCard, FIELD } from "./calc-ui";
import { FLAGS, FLAG_COLORS, FLAG_EDGE, FLAG_SIZE, MAX_SIGNAL, type SignalFlag, type SignalFlagsProps, flagLabel, flagOf, spellFlags } from "./flag-data";

/**
 * Signal flags: a typed word in flags of the International Code of Signals,
 * the whole set to tap, and the name and single-letter meaning of the flag the
 * reader picked. Flags are drawn from flag-data.ts and are never mirrored.
 */

const LETTERS = FLAGS.filter((f) => f.outline !== "pennant");
const PENNANTS = FLAGS.filter((f) => f.outline === "pennant");

const PICK = "rounded-[--radius] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]";
const pickTone = (on: boolean) => (on ? "border-accent bg-accent-50/60 dark:bg-accent-500/10" : "border-border hover:border-accent hover:bg-surface-2");

export function SignalFlags({ title, prompt, meanings, example = "", footnote, url, urlLabel }: SignalFlagsProps) {
  const uid = useId();
  const [text, setText] = useState(example.slice(0, MAX_SIGNAL));
  const [chosen, setChosen] = useState<string | null>(null);

  const { words, skipped, repeats } = spellFlags(text);
  const flag = chosen === null ? undefined : flagOf(chosen);
  const meaning = flag && meanings?.[flag.char];

  const tap = (f: SignalFlag) => {
    setChosen(f.char);
    setText((t) => (t.length < MAX_SIGNAL ? t + f.char : t));
  };

  return (
    <CalcCard title={title ?? "Spell it in signal flags"} prompt={prompt} url={url} urlLabel={urlLabel} footnote={footnote}>
      <label htmlFor={`${uid}-word`} className="block text-sm font-medium text-foreground">
        Your word
        <input
          id={`${uid}-word`}
          type="text"
          value={text}
          maxLength={MAX_SIGNAL}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="Letters and digits"
          onChange={(e) => setText(e.target.value)}
          className={cn(FIELD, "uppercase placeholder:normal-case")}
        />
      </label>

      <div className="mt-3 min-h-24 rounded-[--radius] border border-border bg-surface-2 p-4">
        {words.length === 0 ? (
          <p className="text-sm text-muted-foreground">Type a word, or tap the flags below.</p>
        ) : (
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {words.map((word, w) => (
              <div key={w} role="group" aria-label={word.map((f) => f.char).join("")} className="flex flex-wrap gap-1">
                {word.map((f, i) => (
                  <button key={i} type="button" aria-label={flagLabel(f)} aria-pressed={f.char === chosen} onClick={() => setChosen(f.char)} className={cn(PICK, "flex flex-col items-center justify-end p-1", pickTone(f.char === chosen))}>
                    <FlagPicture flag={f} width={FLAG_SIZE[f.outline][0] * 0.75} />
                    <span className="mt-0.5 text-xs font-semibold text-foreground">{f.char}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      <div aria-live="polite">
        {words.length > 0 && (
          <p className="mt-2 break-words text-sm leading-relaxed text-foreground">
            <span className="text-muted-foreground">Said out loud: </span>
            {words.map((w) => w.map((f) => f.name).join(" ")).join(", ")}
          </p>
        )}
        {skipped.length > 0 && <p className="mt-1 text-sm leading-relaxed text-foreground">There is no flag for {skipped.join(" ")}, so it is left out.</p>}
      </div>
      {repeats && (
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          A character comes more than once. A ship with a single set of flags hoists a substitute pennant for the repeat.
        </p>
      )}
      {text && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setText((t) => Array.from(t).slice(0, -1).join(""))} className={BUTTON}>
            Delete last
          </button>
          <button
            type="button"
            onClick={() => {
              setText("");
              setChosen(null);
            }}
            className={BUTTON}
          >
            Clear
          </button>
        </div>
      )}

      <div className="mt-5 border-t border-border pt-5" aria-live="polite">
        {!flag ? (
          <p className="text-sm text-muted-foreground">Tap a flag to see its name{meanings ? " and what it means on its own" : ""}.</p>
        ) : (
          <div className="flex flex-wrap items-start gap-4 rounded-[--radius] border border-border p-4">
            <FlagPicture flag={flag} width={flag.outline === "pennant" ? 132 : 84} label={flagLabel(flag)} />
            <div className="min-w-0 flex-1 basis-40">
              <p className="text-base font-semibold text-foreground">
                {flag.char} {flag.name}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                {flag.outline === "pennant" ? "Numeral pennant" : "Letter flag"}: {flag.pattern}.
              </p>
              {meaning && (
                <p className="mt-1 text-sm leading-relaxed text-foreground">
                  <span className="font-semibold">On its own: </span>
                  {meaning}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <FlagGrid label="Letter flags" flags={LETTERS} chosen={chosen} onPick={tap} columns="grid-cols-5 sm:grid-cols-9" />
      <FlagGrid label="Numeral pennants" flags={PENNANTS} chosen={chosen} onPick={tap} columns="grid-cols-3 sm:grid-cols-5" />
    </CalcCard>
  );
}

function FlagGrid({ label, flags, chosen, onPick, columns }: { label: string; flags: SignalFlag[]; chosen: string | null; onPick: (f: SignalFlag) => void; columns: string }) {
  return (
    <div role="group" aria-label={`${label}, tap to add to the word`} className="mt-4">
      <p aria-hidden className="mb-1.5 text-xs font-semibold text-muted-foreground">
        {label}
      </p>
      <div className={cn("grid gap-1.5", columns)}>
        {flags.map((f) => (
          <button key={f.char} type="button" aria-label={flagLabel(f)} onClick={() => onPick(f)} className={cn(PICK, "flex min-w-0 flex-col items-center justify-end p-1.5", pickTone(f.char === chosen))}>
            <FlagPicture flag={f} />
            <span className="mt-1 text-xs font-semibold text-foreground">{f.char}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** One flag from its shapes. Without a label it is decoration: the button around it carries the name. */
export function FlagPicture({ flag, width, label }: { flag: SignalFlag; width?: number; label?: string }) {
  const clip = `flag${useId().replace(/[^a-z0-9]/gi, "")}`;
  const [w, h] = FLAG_SIZE[flag.outline];
  const edge = FLAG_EDGE[flag.outline].map((p) => p.join()).join(" ");
  return (
    <svg
      viewBox={`-1 -1 ${w + 2} ${h + 2}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      style={width ? { width } : undefined}
      className={cn("block h-auto max-w-full", !width && "w-full")}
    >
      <clipPath id={clip}>
        <polygon points={edge} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {flag.shapes.map((s, i) =>
          "circle" in s ? (
            <circle key={i} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} fill={FLAG_COLORS[s.color]} />
          ) : (
            <polygon key={i} points={s.points.map((p) => p.join()).join(" ")} fill={FLAG_COLORS[s.color]} />
          ),
        )}
      </g>
      <polygon points={edge} fill="none" stroke="#8a8a84" strokeWidth={1.2} strokeLinejoin="round" />
    </svg>
  );
}
