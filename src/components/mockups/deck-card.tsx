import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-accent/25 to-transparent",
  "from-sky-500/20 to-transparent",
  "from-violet-500/20 to-transparent",
  "from-emerald-500/20 to-transparent",
  "from-rose-500/20 to-transparent",
  "from-amber-500/20 to-transparent",
];

/** A coded "study set" tile for the gallery — no images. */
export function DeckCard({
  title,
  count,
  subject,
  index = 0,
  className,
}: {
  title: string;
  count: number;
  subject: string;
  index?: number;
  className?: string;
}) {
  const gradient = GRADIENTS[index % GRADIENTS.length];
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface-1 p-5 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70",
          gradient,
        )}
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
          <Layers className="h-3 w-3" />
          {count} cards
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">{subject}</span>
      </div>
      <p className="relative mt-8 font-display text-lg font-semibold leading-tight">
        {title}
      </p>
    </div>
  );
}
