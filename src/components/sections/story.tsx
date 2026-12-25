import { Reveal } from "@/components/ui/reveal";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function Story({ text = HOMEPAGE_TEXT_DEFAULTS.story }: { text?: HomeText["story"] }) {
  return (
    <section className="section" aria-labelledby="story-heading">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{text.eyebrow}</span>
            <h2 id="story-heading" className="text-display mt-4 font-display">
              {formatText(text.title)}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5 text-lead text-muted-foreground">
            <p>{text.body1}</p>
            <p>{text.body2}</p>
            <p className="text-foreground">{text.body3}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
