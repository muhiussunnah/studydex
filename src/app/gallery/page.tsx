import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { DeckCard } from "@/components/mockups/deck-card";
import { ProductMockup } from "@/components/mockups/product-mockup";
import { FlashcardDemo } from "@/components/flashcard-demo";
import { seededDecks } from "@/content/subjects";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Gallery — See StudyDex in Action",
  description:
    "A visual tour of StudyDex: study sessions, decks across subjects, and the live flashcard experience. Every surface here is the real, coded product.",
  path: "/gallery",
  keywords: ["StudyDex screenshots", "flashcard app gallery", "study set examples"],
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
        eyebrow="Gallery"
        title="Every surface, up close."
        description="No stock photos, no mock screenshots — these are the real coded surfaces you'll use every day."
      />

      <section className="section">
        <div className="container-page flex flex-col gap-16">
          <Reveal className="mx-auto w-full max-w-3xl">
            <ProductMockup />
          </Reveal>

          {/* Masonry of decks */}
          <div className="[column-fill:_balance] gap-4 sm:columns-2 lg:columns-3">
            {seededDecks.map((deck, i) => (
              <div key={deck.title} className="mb-4 break-inside-avoid">
                <DeckCard
                  title={deck.title}
                  count={deck.count}
                  subject={deck.subject}
                  index={i}
                  className={i % 3 === 0 ? "h-52" : "h-40"}
                />
              </div>
            ))}
          </div>

          <div className="grid items-center gap-10 rounded-3xl border border-border bg-surface-1 p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow">Live component</span>
              <h2 className="text-h2 mt-3 font-display">The card you&apos;ll actually study.</h2>
              <p className="mt-4 text-muted-foreground">
                This is the same interactive flashcard from the home page — flip it,
                move between cards, and try AI Explain.
              </p>
            </div>
            <FlashcardDemo />
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
    </>
  );
}
