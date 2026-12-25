import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { JsonLd } from "@/components/ui/json-ld";
import {
  breadcrumbSchema,
  faqPageSchema,
  softwareApplicationSchema,
} from "@/lib/schema";
import { faqs } from "@/content/faq";
import { Hero } from "@/components/sections/hero";
import { BuiltFor } from "@/components/sections/built-for";
import { StudyModesSection } from "@/components/sections/study-modes-section";
import { DemoSection } from "@/components/sections/demo-section";
import { Story } from "@/components/sections/story";
import { DifferentiatorsSection } from "@/components/sections/differentiators-section";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import HomepageBlocks from "@/components/HomepageBlocks";
import { getSiteContent } from "@/lib/site-content";
import { getHomepageBlocks } from "@/lib/homepage-blocks";
import { homepageTextFromSettings } from "@/lib/homepage-text";

export const metadata: Metadata = buildMetadata({
  title: "Free Flashcards & Spaced Repetition Study App",
  description:
    "Study smarter with StudyDex: free flashcards, automatic spaced repetition, and an AI tutor on every card. Build your first set free — no credit card.",
  path: "/",
  keywords: [
    "flashcards",
    "spaced repetition",
    "study app",
    "flashcard maker",
    "exam prep",
    "AI flashcards",
    "learn mode",
    "free study tool",
  ],
});

export default async function HomePage() {
  const [{ settings }, blocks] = await Promise.all([getSiteContent(), getHomepageBlocks()]);
  const text = homepageTextFromSettings(settings);
  return (
    <>
      <Hero text={text.hero} />
      <BuiltFor text={text.builtFor} />
      <StudyModesSection text={text.modes} />
      <DemoSection text={text.demo} />
      <HomepageBlocks blocks={blocks} />
      <Story text={text.story} />
      <DifferentiatorsSection text={text.different} />
      {/* Testimonials intentionally omitted — no real testimonials exist yet. */}
      <GalleryPreview text={text.gallery} />
      {site.featureFlags.pricing && <PricingSection text={text.pricing} />}
      <FaqSection limit={6} text={text.faq} />
      <FinalCta text={text.cta} />
      <JsonLd
        data={[
          softwareApplicationSchema(),
          faqPageSchema(faqs),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
    </>
  );
}
