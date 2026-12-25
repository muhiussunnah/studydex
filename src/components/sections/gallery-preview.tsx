import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DeckCard } from "@/components/mockups/deck-card";
import { seededDecks } from "@/content/subjects";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function GalleryPreview({ text = HOMEPAGE_TEXT_DEFAULTS.gallery }: { text?: HomeText["gallery"] }) {
  return (
    <section className="section border-t border-border" aria-labelledby="gallery-heading">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={text.eyebrow}
            title={<span id="gallery-heading">{formatText(text.title)}</span>}
            description={text.description}
          />
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-link underline-offset-4 hover:underline"
          >
            See the full gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {seededDecks.map((deck, i) => (
            <Reveal key={deck.title} delay={i * 0.04}>
              <DeckCard
                title={deck.title}
                count={deck.count}
                subject={deck.subject}
                index={i}
                className="h-40"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
