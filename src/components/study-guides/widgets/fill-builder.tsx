"use client";

import { useState } from "react";

/**
 * Fill builder: the reader fills in or picks each line of a set format (a
 * 9-line request, a designation block) and gets the finished text to copy or
 * print. Fields and wording come from the guide's frontmatter. Nothing typed
 * here leaves the browser.
 */

export type FillOption = { label: string; text: string };
export type FillField = {
  id: string;
  label: string;
  help?: string;
  /** Shown in the result until the field is filled. */
  placeholder?: string;
  /** With options the field is a dropdown; without them it is a text box. */
  options?: FillOption[];
};

export type FillBuilderProps = {
  title?: string;
  prompt?: string;
  fields: FillField[];
  /** Output lines. `{id}` is replaced by the field's value. */
  output: string[];
  resultLabel?: string;
  warning?: string;
  footnote?: string;
};

export function FillBuilder({ title, prompt, fields = [], output = [], resultLabel = "Result", warning, footnote }: FillBuilderProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const set = (id: string, v: string) => {
    setCopied(false);
    setValues((p) => ({ ...p, [id]: v }));
  };
  const byId = new Map(fields.map((f) => [f.id, f]));
  const text = output
    .map((line) => line.replace(/\{([a-z0-9_-]+)\}/gi, (_, id: string) => values[id]?.trim() || `[${byId.get(id)?.placeholder ?? "not filled"}]`))
    .join("\n");
  const filled = fields.filter((f) => values[f.id]?.trim()).length;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const field =
    "mt-1 min-h-10 w-full rounded-[--radius] border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]";
  const button =
    "h-10 rounded-[--radius] border border-border px-4 text-sm font-medium text-foreground hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]";

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{title ?? "Build yours"}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.id} className="block text-sm font-medium text-foreground">
            {f.label}
            {f.options ? (
              <select value={values[f.id] ?? ""} onChange={(e) => set(f.id, e.target.value)} className={field}>
                <option value="">Choose</option>
                {f.options.map((o) => (
                  <option key={o.text} value={o.text}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={values[f.id] ?? ""}
                maxLength={160}
                placeholder={f.placeholder}
                onChange={(e) => set(f.id, e.target.value)}
                className={field}
              />
            )}
            {f.help && <span className="mt-1 block text-xs font-normal leading-relaxed text-muted-foreground">{f.help}</span>}
          </label>
        ))}
      </div>

      <div className="mt-5 border-t border-border pt-5">
        <p className="text-sm font-semibold text-foreground">
          {resultLabel}{" "}
          <span className="font-normal text-muted-foreground" aria-live="polite">
            ({filled} of {fields.length} filled)
          </span>
        </p>
        <pre className="mt-2 whitespace-pre-wrap break-words rounded-[--radius] border border-border bg-background p-4 font-mono text-sm leading-relaxed text-foreground">
          {text}
        </pre>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={copy} className={button}>
            {copied ? "Copied" : "Copy text"}
          </button>
          <button type="button" onClick={() => setValues({})} className={button}>
            Clear
          </button>
        </div>
        {warning && <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">{warning}</p>}
      </div>

      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}
