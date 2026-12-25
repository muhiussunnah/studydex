import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SUBJECTS, getSubject } from "@/config/subjects";
import { getLiveGuide, getLiveGuidesForSubject } from "@/lib/study-guides";
import { HUB_LINKS } from "@/config/hub-links";

// ISR: cache the subject hub, refresh every 10 min to surface newly-dripped guides.
export const revalidate = 600;
export const dynamicParams = true;

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: s.slug }));
}

/** Blurb plus the guide count when it fits Google's ~155 characters. */
function hubDescription(blurb: string, count: number): string {
  const full = `${blurb} ${count} answered questions with explanations.`;
  return full.length <= 155 ? full : blurb;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s) return buildMetadata({ title: "Not found", noIndex: true });
  const count = getLiveGuidesForSubject(subject).length;
  return buildMetadata({
    title: `${s.label} Study Guides & Answers`,
    description: hubDescription(s.blurb, count),
    path: `/study-guides/${subject}`,
  });
}

export default async function SubjectHubPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s) notFound();

  const guides = getLiveGuidesForSubject(subject);
  if (guides.length === 0) notFound();
  const hub = HUB_LINKS[subject];
  const hubGroups = (hub?.groups ?? [])
    .map((g) => ({
      ...g,
      items: g.guides
        .map((ref) => {
          const [subj = "", slug = ""] = ref.split("/");
          const guide = getLiveGuide(subj, slug);
          return guide ? { href: `/study-guides/${subj}/${slug}`, title: guide.title } : null;
        })
        .filter((x): x is { href: string; title: string } => x !== null),
    }))
    .filter((g) => g.items.length > 0);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Study Guides", path: "/study-guides" },
    { name: s.label, path: `/study-guides/${subject}` },
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={s.family === "exam-prep" ? "Exam prep" : "Subject"}
        title={`${s.label} study guides`}
        description={s.blurb}
      />

      <section className="section">
        <div className="container-page">
          {guides.length === 0 ? (
            <p className="text-muted-foreground">
              Guides for {s.label} are being published on a rolling schedule — check back soon.
            </p>
          ) : (
            <>
              <p className="mb-8 text-sm text-muted-foreground">
                {guides.length} explained {guides.length === 1 ? "question" : "questions"}, each
                with the answer, a worked explanation, and something interactive to help it stick.
              </p>
              <ul className="grid gap-4 md:grid-cols-2">
                {guides.map((g, i) => (
                  <Reveal as="li" key={g.slug} delay={Math.min(i * 0.03, 0.3)}>
                    <Link
                      href={`/study-guides/${subject}/${g.slug}`}
                      className="group flex h-full flex-col gap-2 rounded-xl border border-border bg-surface-1 p-5 transition-colors hover:border-accent"
                    >
                      <span className="font-display text-[0.95rem] font-semibold leading-snug text-foreground">
                        {g.title}
                      </span>
                      <span className="line-clamp-2 text-sm text-muted-foreground">{g.answer}</span>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                        Read the guide <ArrowRight className="size-3.5" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {hubGroups.length > 0 && (
        <section className="section pt-0" aria-labelledby="hub-links-title">
          <div className="container-page">
            <h2 id="hub-links-title" className="mb-6 font-display text-2xl font-semibold text-foreground">
              {hub!.title}
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {hubGroups.map((g) => (
                <div key={g.heading} className="rounded-xl border border-border bg-surface-1 p-5">
                  <h3 className="font-display text-lg font-semibold text-foreground">{g.heading}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{g.intro}</p>
                  <ul className="mt-4 space-y-2">
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} className="text-sm text-link underline-offset-4 hover:underline">
                          {it.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
