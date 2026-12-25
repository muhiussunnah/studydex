import { Reveal } from "@/components/ui/reveal";
import { SignupForm } from "@/components/forms/signup-form";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

export function FinalCta({ text = HOMEPAGE_TEXT_DEFAULTS.cta }: { text?: HomeText["cta"] }) {
  return (
    <section className="section" aria-labelledby="cta-heading">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-surface-1 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            className="accent-glow pointer-events-none absolute inset-x-0 top-0 h-64"
            aria-hidden="true"
          />
          <div
            className="bg-dots pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex max-w-xl flex-col items-center">
            <h2 id="cta-heading" className="text-display font-display">
              {formatText(text.title)}
            </h2>
            <p className="text-lead mt-4 text-muted-foreground">
              {text.text}
            </p>
            <div className="mt-8 w-full max-w-md">
              <SignupForm size="lg" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
