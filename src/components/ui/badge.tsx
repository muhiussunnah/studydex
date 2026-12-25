import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: ReactNode;
  className?: string;
  tone?: "neutral" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        tone === "accent"
          ? "border-accent/30 bg-accent/10 text-link"
          : "border-border bg-surface-2 text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
