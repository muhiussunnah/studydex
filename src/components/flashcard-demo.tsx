"use client";

import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Card = { term: string; definition: string; hint: string };

const CARDS: Card[] = [
  {
    term: "Mitochondria",
    definition:
      "The organelle that generates most of a cell's ATP through aerobic respiration — the cell's 'powerhouse'.",
    hint: "Mnemonic: Mighty-chondria = the cell's power plant.",
  },
  {
    term: "Osmosis",
    definition:
      "Net movement of water across a semipermeable membrane, from lower to higher solute concentration.",
    hint: "Water 'chases' solute — it flows toward the saltier side.",
  },
  {
    term: "Photosynthesis",
    definition:
      "How plants convert light energy, water, and CO₂ into glucose and oxygen inside chloroplasts.",
    hint: "Light + water + carbon dioxide → sugar + the air you breathe.",
  },
];

export function FlashcardDemo() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const card = CARDS[index] ?? CARDS[0]!;

  const navigate = useCallback((dir: 1 | -1) => {
    setFlipped(false);
    setShowHint(false);
    setIndex((i) => (i + dir + CARDS.length) % CARDS.length);
  }, []);

  const flip = useCallback(() => setFlipped((f) => !f), []);

  const onCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navigate(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigate(-1);
    }
    // Enter/Space flip is handled natively by the <button>.
  };

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Progress dots */}
      <div className="mb-3 flex items-center justify-center gap-2" aria-hidden="true">
        {CARDS.map((c, i) => (
          <span
            key={c.term}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-6 bg-accent" : "w-1.5 bg-border-strong",
            )}
          />
        ))}
      </div>

      {/* Live region for screen readers */}
      <p className="sr-only" aria-live="polite">
        Card {index + 1} of {CARDS.length}. {flipped ? "Definition" : "Term"} showing.
      </p>

      {/* Flip card */}
      <div className="[perspective:1400px]">
        <button
          type="button"
          onClick={flip}
          onKeyDown={onCardKeyDown}
          aria-pressed={flipped}
          aria-label={`Flashcard: ${card.term}. Press to ${flipped ? "hide" : "reveal"} the definition. Arrow keys to change card.`}
          className="group relative block h-64 w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ring)]"
        >
          <div
            className={cn(
              "relative h-full w-full transition-transform duration-300 ease-out-expo [transform-style:preserve-3d]",
              flipped && "[transform:rotateY(180deg)]",
            )}
          >
            {/* Front */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface-1 p-6 text-center [backface-visibility:hidden]">
              <span className="eyebrow">Term</span>
              <span className="font-display text-3xl font-semibold sm:text-4xl">
                {card.term}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Click or press Space to flip
              </span>
            </div>
            {/* Back */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-accent/40 bg-surface-2 p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span className="eyebrow text-link">Definition</span>
              <span className="text-balance text-base leading-relaxed sm:text-lg">
                {card.definition}
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
          aria-label="Previous card"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setShowHint((s) => !s)}
          aria-expanded={showHint}
          className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-link transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          AI Explain
        </button>

        <button
          type="button"
          onClick={() => navigate(1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
          aria-label="Next card"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {showHint && (
        <p
          className="mt-4 rounded-xl border border-border bg-surface-1 p-4 text-sm text-muted-foreground"
          role="status"
        >
          <span className="font-medium text-foreground">Memory hook — </span>
          {card.hint}
        </p>
      )}
    </div>
  );
}
