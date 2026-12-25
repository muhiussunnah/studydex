import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PricingTable } from "@/components/pricing-table";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function PricingSection({ text = HOMEPAGE_TEXT_DEFAULTS.pricing }: { text?: HomeText["pricing"] }) {
  return (
    <section
      id="pricing"
      className="section border-t border-border bg-surface-1"
      aria-labelledby="pricing-heading"
    >
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={text.eyebrow}
          title={<span id="pricing-heading">{formatText(text.title)}</span>}
          description={text.description}
        />
        <Reveal className="mt-12">
          <PricingTable />
        </Reveal>
      </div>
    </section>
  );
}
