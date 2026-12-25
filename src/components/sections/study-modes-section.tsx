import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { studyModes } from "@/content/study-modes";
import { cn } from "@/lib/utils";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function StudyModesSection({ text = HOMEPAGE_TEXT_DEFAULTS.modes }: { text?: HomeText["modes"] }) {
  return (
    <section id="study-modes" className="section" aria-labelledby="modes-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={text.eyebrow}
          title={<span id="modes-heading">{formatText(text.title)}</span>}
          description={text.description}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {studyModes.map((mode, i) => (
            <Reveal
              key={mode.key}
              delay={i * 0.05}
              className={cn(
                "card-surface group relative flex flex-col gap-4 p-6 transition-colors hover:border-border-strong",
                // First card spans two columns on large screens for an asymmetric grid.
                i === 0 && "lg:col-span-2",
              )}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-link">
                <mode.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-h3 font-display">{mode.name}</h3>
                  <span className="text-xs font-medium text-muted-foreground">
                    {mode.tagline}
                  </span>
                </div>
                <p className="mt-2 text-muted-foreground">{mode.description}</p>
              </div>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {mode.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
