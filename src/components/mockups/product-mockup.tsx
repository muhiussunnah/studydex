import {
  Brain,
  ClipboardCheck,
  Flame,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import { BrowserFrame } from "./browser-frame";
import { cn } from "@/lib/utils";

const MODES = [
  { icon: Layers, label: "Cards" },
  { icon: Brain, label: "Learn", active: true },
  { icon: ClipboardCheck, label: "Test" },
  { icon: Zap, label: "Match" },
];

const RATINGS = [
  { label: "Again", sub: "< 1m", tone: "bg-red-500/15 text-red-800 dark:text-red-400" },
  { label: "Hard", sub: "8m", tone: "bg-surface-3 text-foreground" },
  { label: "Good", sub: "1d", tone: "bg-accent/20 text-accent-800 dark:text-link" },
  { label: "Easy", sub: "4d", tone: "bg-accent text-accent-foreground" },
];

/**
 * Hero visual — a coded StudyDex "Learn mode" session. No image bytes; themeable;
 * sharp at any DPR. Decorative (aria-hidden): the real interactive element is the
 * flashcard demo further down the page.
 */
export function ProductMockup({ className }: { className?: string }) {
  return (
    <BrowserFrame className={className}>
      <div className="grid grid-cols-[auto_1fr] bg-surface-1" aria-hidden="true">
        {/* Rail */}
        <div className="hidden flex-col gap-1 border-r border-border bg-surface-2 p-3 sm:flex">
          {MODES.map((m) => (
            <div
              key={m.label}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-2.5 text-[11px] font-medium",
                m.active
                  ? "bg-accent/15 text-accent-800 dark:text-link"
                  : "text-muted-foreground",
              )}
            >
              <m.icon className="h-4 w-4" />
              {m.label}
            </div>
          ))}
        </div>

        {/* Session */}
        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold sm:text-base">
                MCAT — Biochemistry
              </p>
              <p className="text-xs text-muted-foreground">Card 24 of 248</p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent-800 dark:text-link">
              <Flame className="h-3.5 w-3.5" />
              12-day streak
            </div>
          </div>

          {/* Progress */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
            <div className="h-full w-[38%] rounded-full bg-accent" />
          </div>

          {/* Card */}
          <div className="relative flex min-h-[150px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-background p-6 text-center sm:min-h-[180px]">
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-1 text-[10px] font-medium text-accent-800 dark:text-link">
              <Sparkles className="h-3 w-3" />
              AI Explain
            </span>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Term
            </p>
            <p className="font-display text-2xl font-semibold sm:text-3xl">
              Glycolysis
            </p>
            <p className="text-xs text-muted-foreground">Press space to reveal</p>
          </div>

          {/* Ratings */}
          <div className="grid grid-cols-4 gap-2">
            {RATINGS.map((r) => (
              <div
                key={r.label}
                className={cn(
                  "flex flex-col items-center rounded-lg px-2 py-2 text-xs font-semibold",
                  r.tone,
                )}
              >
                {r.label}
                <span className="text-[10px] font-normal opacity-80">{r.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
