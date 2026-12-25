import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Tone } from "./calc-values";

/** Look shared by the three calculator widgets. */

const RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]";

export const FIELD = cn(
  "mt-1 h-10 w-full min-w-0 rounded-[--radius] border border-border bg-background px-3 text-sm font-normal text-foreground placeholder:text-muted-foreground",
  RING,
);
export const BUTTON = cn("h-10 rounded-[--radius] border border-border px-4 text-sm font-medium text-foreground hover:bg-surface-2", RING);
export const SMALL = "text-xs font-normal leading-relaxed text-muted-foreground";
export const WARN = "text-red-600 dark:text-red-400";

export const TONE: Record<Tone, string> = {
  yes: "border-green-500/50 bg-green-500/10 text-foreground",
  no: "border-red-500/50 bg-red-500/10 text-foreground",
  maybe: "border-amber-500/50 bg-amber-500/10 text-foreground",
};

export function Badge({ tone = "maybe", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[tone])}>{children}</span>;
}

export function CalcCard({
  title,
  prompt,
  url,
  urlLabel,
  footnote,
  children,
}: {
  title: string;
  prompt?: string;
  url?: string;
  urlLabel?: string;
  footnote?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-link">{title}</div>
      {prompt && <p className="mb-4 text-[0.95rem] font-medium text-foreground">{prompt}</p>}
      {children}
      {url && (
        <p className="mt-4">
          <a
            href={url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-link hover:underline"
          >
            {urlLabel ?? "Official source"} <ExternalLink className="size-3.5 shrink-0" />
          </a>
        </p>
      )}
      {footnote && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{footnote}</p>}
    </div>
  );
}

/** Dropdown with its label above it. */
export function Select({
  label,
  value,
  onChange,
  options,
  empty,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  /** Text of the first, empty choice. Without it a choice is always made. */
  empty?: string;
}) {
  return (
    <label className="block text-sm font-medium text-foreground">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className={cn(FIELD, "truncate")}>
        {empty && <option value="">{empty}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Text box for a number or a time, with an error the screen reader hears. */
export function ValueInput({
  id,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  describedBy,
  decimal = true,
}: {
  id: string;
  /** Used when no visible label wraps the box. */
  label?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: boolean;
  describedBy?: string;
  decimal?: boolean;
}) {
  return (
    <input
      id={id}
      type="text"
      inputMode={decimal ? "decimal" : "numeric"}
      autoComplete="off"
      maxLength={16}
      aria-label={label}
      aria-invalid={error || undefined}
      aria-describedby={describedBy}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      className={cn(FIELD, error && "border-red-500/60")}
    />
  );
}
