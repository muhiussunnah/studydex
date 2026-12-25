import { cn } from "@/lib/utils";

/**
 * StudyDex mark: a stacked index of cards with an amber tab — "index your
 * memory". Pure SVG, currentColor-aware, crisp at any size.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      <rect
        x="5.5"
        y="9"
        width="21"
        height="15"
        rx="3.2"
        className="fill-surface-2 stroke-border-strong"
        strokeWidth="1.4"
      />
      <rect
        x="3"
        y="5.5"
        width="21"
        height="15"
        rx="3.2"
        className="fill-surface-1 stroke-border-strong"
        strokeWidth="1.4"
      />
      <path
        d="M3 9.5a3.2 3.2 0 0 1 3.2-3.2H12v4.6a1 1 0 0 1-1 1H3V9.5Z"
        className="fill-[color:var(--accent)]"
      />
      <line
        x1="7.5"
        y1="15.5"
        x2="19"
        y2="15.5"
        className="stroke-foreground/45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="7.5"
        y1="18.5"
        x2="15.5"
        y2="18.5"
        className="stroke-foreground/25"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      {withWordmark && (
        <span className="font-display text-lg font-semibold tracking-tight">
          Study<span className="text-link">Dex</span>
        </span>
      )}
    </span>
  );
}
