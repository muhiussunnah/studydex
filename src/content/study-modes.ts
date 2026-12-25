import {
  Brain,
  ClipboardCheck,
  Layers,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type StudyMode = {
  key: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

/**
 * The five study modes. These describe the product's intended feature set
 * (product vision) — not usage metrics or claims of superiority.
 */
export const studyModes: StudyMode[] = [
  {
    key: "cards",
    name: "Flashcards",
    tagline: "The fastest way in",
    description:
      "Flip through any set with keyboard-speed controls. Star the ones that trip you up and drill just those.",
    icon: Layers,
    points: ["Keyboard-first flipping", "Star & filter hard cards", "Audio & image support"],
  },
  {
    key: "learn",
    name: "Learn",
    tagline: "Spaced repetition, done right",
    description:
      "An adaptive schedule surfaces each card exactly when you're about to forget it — the science of durable memory, automated.",
    icon: Brain,
    points: ["Adaptive intervals", "Forgetting-curve aware", "Daily review queue"],
  },
  {
    key: "test",
    name: "Test",
    tagline: "Exam-day rehearsal",
    description:
      "Generate a mock test from any set — multiple choice, written, true/false — then get an instant, itemized breakdown.",
    icon: ClipboardCheck,
    points: ["Mixed question types", "Timed mode", "Itemized results"],
  },
  {
    key: "match",
    name: "Match",
    tagline: "Recall as a game",
    description:
      "Race the clock pairing terms and definitions. The kind of low-stakes practice that makes an hour disappear.",
    icon: Zap,
    points: ["Speed leaderboard", "Muscle-memory recall", "Great on mobile"],
  },
  {
    key: "ai",
    name: "AI Explain",
    tagline: "A tutor on every card",
    description:
      "Stuck on a concept? Ask for a plain-language explanation, a worked example, or a memory hook — inline, without leaving the card.",
    icon: Sparkles,
    points: ["Plain-language answers", "Worked examples", "Mnemonic generator"],
  },
];
