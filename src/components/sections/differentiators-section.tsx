import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { differentiators } from "@/content/differentiators";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function DifferentiatorsSection({ text = HOMEPAGE_TEXT_DEFAULTS.different }: { text?: HomeText["different"] }) {
  return (
    <section className="section" aria-labelledby="diff-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={text.eyebrow}
          title={<span id="diff-heading">{formatText(text.title)}</span>}
          description={text.description}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {differentiators.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className="flex flex-col gap-4 bg-surface-1 p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-link">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-h3 font-display">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
