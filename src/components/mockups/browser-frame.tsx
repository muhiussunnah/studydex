import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/** A neutral browser chrome around a coded product surface. */
export function BrowserFrame({
  url = "studydex.io/study/mcat-biochem",
  children,
  className,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-surface-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-border-strong" />
          <span className="h-3 w-3 rounded-full bg-border-strong" />
          <span className="h-3 w-3 rounded-full bg-border-strong" />
        </div>
        <div className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
