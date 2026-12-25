import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/content/faq";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function FaqSection({ limit, text = HOMEPAGE_TEXT_DEFAULTS.faq }: { limit?: number; text?: HomeText["faq"] }) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={text.eyebrow}
          title={<span id="faq-heading">{formatText(text.title)}</span>}
        />
        <Reveal className="mt-12">
          <FaqAccordion items={items} />
        </Reveal>
        {limit && limit < faqs.length && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            More questions?{" "}
            <Link href="/faq" className="font-medium text-link underline-offset-4 hover:underline">
              See the full FAQ
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
