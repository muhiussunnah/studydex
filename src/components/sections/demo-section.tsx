import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

// Route-level code splitting: the interactive demo ships as its own chunk.
const FlashcardDemo = dynamic(
  () => import("@/components/flashcard-demo").then((m) => m.FlashcardDemo),
  {
    loading: () => (
      <div
        className="mx-auto h-[22rem] w-full max-w-md animate-pulse rounded-2xl border border-border bg-surface-2"
        aria-hidden="true"
      />
    ),
  },
);

export function DemoSection({ text = HOMEPAGE_TEXT_DEFAULTS.demo }: { text?: HomeText["demo"] }) {
  return (
    <section
      id="demo"
      className="section relative overflow-hidden border-y border-border bg-surface-1"
      aria-labelledby="demo-heading"
    >
      <div
        className="bg-dots pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow={text.eyebrow}
            title={<span id="demo-heading">{formatText(text.title)}</span>}
            description={text.description}
          />
          <Reveal delay={0.1}>
            <FlashcardDemo />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
