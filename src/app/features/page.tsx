import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { StudyModesSection } from "@/components/sections/study-modes-section";
import { DifferentiatorsSection } from "@/components/sections/differentiators-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = buildMetadata({
  title: "Features — Study Modes, Spaced Repetition & AI",
  description:
    "Explore every StudyDex study mode: flashcards, adaptive spaced repetition, practice tests, Match, and inline AI explanations. See how it all fits together.",
  path: "/features",
  keywords: [
    "flashcard features",
    "spaced repetition app",
    "practice test generator",
    "AI study tool",
  ],
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ]}
        eyebrow="Features"
        title="Every mode you need to actually remember it."
        description="StudyDex isn't one feature with a landing page — it's a full study loop. Build a set once, then reinforce it five different ways."
      />
      <StudyModesSection />
      <DifferentiatorsSection />
      <FinalCta />
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" },
          ]),
        ]}
      />
    </>
  );
}
