import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/content/faq";

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Answers About StudyDex",
  description:
    "Is StudyDex free? How does spaced repetition work? Can I study on mobile? Get straight answers to the most common questions about StudyDex.",
  path: "/faq",
  keywords: ["StudyDex FAQ", "flashcard app questions", "spaced repetition explained"],
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
        eyebrow="FAQ"
        title="Answers, without the runaround."
        description="Still stuck after reading these? Reach out and a human will help."
      />
      <section className="section">
        <div className="container-page">
          <FaqAccordion items={faqs} />
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Didn&apos;t find it?{" "}
            <Link href="/contact" className="font-medium text-link underline-offset-4 hover:underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
      <JsonLd
        data={[
          faqPageSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
    </>
  );
}
