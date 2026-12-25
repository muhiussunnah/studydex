import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { Story } from "@/components/sections/story";
import { FinalCta } from "@/components/sections/final-cta";
import { Reveal } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    title: "Evidence over hype",
    body: "We build on what learning science actually shows works — retrieval practice and spacing — not whatever demos well.",
  },
  {
    title: "Free where it matters",
    body: "The techniques that make you remember shouldn't cost money. We monetize convenience, never the core science.",
  },
  {
    title: "Fast, quiet, out of the way",
    body: "The best study tool is the one you forget you're using. We obsess over speed and get out of your way.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "About — Why We Built StudyDex",
  description:
    "StudyDex exists because the most effective way to study kept ending up behind a paywall. Why we put spaced repetition in the free tier, where it belongs.",
  path: "/about",
  keywords: ["about StudyDex", "study app mission", "spaced repetition free"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        eyebrow="About"
        title="Study smarter, keep more, pay less."
        description="That's the whole reason StudyDex exists. Here's the longer version."
      />
      <Story />
      <section className="section border-t border-border bg-surface-1">
        <div className="container-page">
          <span className="eyebrow">What we believe</span>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.06}
                className="card-surface flex flex-col gap-3 p-6"
              >
                <h2 className="text-h3 font-display">{p.title}</h2>
                <p className="text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
            StudyDex is an independent product and is not affiliated with, endorsed
            by, or connected to Quizlet or any other study platform mentioned on
            this site.
          </p>
        </div>
      </section>
      <FinalCta />
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
    </>
  );
}
