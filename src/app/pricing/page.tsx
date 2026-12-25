import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { PricingTable } from "@/components/pricing-table";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = buildMetadata({
  title: "Pricing — Free Forever, Pro When You Need It",
  description:
    "StudyDex is free forever, including spaced repetition. Upgrade to Pro for unlimited AI explanations and power-user tools. Compare plans and start free today.",
  path: "/pricing",
  keywords: ["flashcard app pricing", "free flashcards", "study app subscription"],
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
        eyebrow="Pricing"
        title="Honest pricing. The good part is free."
        description="Spaced repetition and every core study mode are free forever. Pro is for students who want unlimited AI and extra control."
      />
      <section className="section">
        <div className="container-page">
          <PricingTable />
        </div>
      </section>
      <FaqSection limit={4} />
      <FinalCta />
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
        ]}
      />
    </>
  );
}
