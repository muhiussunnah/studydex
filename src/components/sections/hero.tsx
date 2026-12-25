import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SignupForm } from "@/components/forms/signup-form";
import { ProductMockup } from "@/components/mockups/product-mockup";
import { formatText } from "@/components/FormattedText";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;


export function Hero({ text = HOMEPAGE_TEXT_DEFAULTS.hero }: { text?: HomeText["hero"] }) {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div
        className="accent-glow pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        aria-hidden="true"
      />
      <div
        className="bg-grid fade-mask-b pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
          {/* Copy */}
          <div className="flex flex-col">
            <Reveal>
              <Badge tone="accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {text.badge}
              </Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 id="hero-heading" className="text-hero mt-6 font-display font-semibold">
                {formatText(text.title)}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-lead mt-6 max-w-xl text-muted-foreground">
                {formatText(text.subtitle)}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 max-w-md">
              <SignupForm size="lg" />
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {text.proof.map(({ text: p }) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Visual */}
          <Reveal delay={0.15} className="relative">
            <div className="relative lg:translate-x-4">
              <ProductMockup className="lg:rotate-[1.2deg]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
