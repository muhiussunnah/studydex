import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
};

/**
 * Entrance reveal implemented in PURE CSS (no framer-motion, no "use client").
 *
 * Content must never depend on the JS bundle to become visible — otherwise a
 * slow connection shows a blank page until hydration. A CSS animation runs as
 * soon as the stylesheet parses and always ends fully visible, and collapses to
 * an instant show under prefers-reduced-motion (handled globally in globals.css).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const style = delay ? ({ animationDelay: `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag className={cn("reveal", className)} style={style}>
      {children}
    </Tag>
  );
}
