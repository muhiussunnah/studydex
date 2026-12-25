import { BrainCircuit, Gauge, Sparkles, type LucideIcon } from "lucide-react";

export type Differentiator = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/**
 * Product positioning (design principles / intent) — NOT verified comparative
 * benchmarks. Flagged in the build report: concrete "better than X by Y" claims
 * require real measurement once the product ships.
 */
export const differentiators: Differentiator[] = [
  {
    title: "Spaced repetition, unpaywalled",
    description:
      "The single most effective study technique shouldn't be a premium upsell. StudyDex puts the adaptive scheduler in the free tier, where it belongs.",
    icon: BrainCircuit,
  },
  {
    title: "A tutor on every card",
    description:
      "Most flashcard apps stop at the flip. When a card doesn't click, StudyDex explains it inline — plain language, worked examples, memory hooks — instead of sending you to search.",
    icon: Sparkles,
  },
  {
    title: "Built for speed",
    description:
      "Keyboard-first controls, instant navigation, and a UI that stays out of the way. Studying should feel like flow, not friction.",
    icon: Gauge,
  },
];
