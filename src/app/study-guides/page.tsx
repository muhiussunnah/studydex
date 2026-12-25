import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getSubjectsWithCounts, getLiveGuides } from "@/lib/study-guides";
import type { LucideIcon } from "lucide-react";

// ISR: cache the hub, refresh every 10 min as new subjects/guides go live.
export const revalidate = 600;

export const metadata: Metadata = buildMetadata({
  title: "Study Guide Answers: DoD, Federal & Certification Training",
  description:
    "Answers to DoD, federal, HIPAA, FEMA and certification training questions: the correct option, a worked explanation and an interactive tool on every page.",
  path: "/study-guides",
  keywords: ["study guides", "homework answers explained", "exam question answers", "flashcards"],
});

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.BookOpen;
  return <Cmp className={className} aria-hidden />;
}

export default function StudyGuidesHubPage() {
  const subjects = getSubjectsWithCounts();
  const totalLive = getLiveGuides().length;
  const academic = subjects.filter((s) => s.family === "academic");
  const examPrep = subjects.filter((s) => s.family === "exam-prep");

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Study Guides", path: "/study-guides" },
  ];

  const Group = ({ title, items }: { title: string; items: typeof subjects }) =>
    items.length === 0 ? null : (
      <div className="mb-14 last:mb-0">
        <h2 className="text-h3 mb-6 font-display font-semibold">{title}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={Math.min(i * 0.03, 0.3)}>
              <Link
                href={`/study-guides/${s.slug}`}
                className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-surface-1 p-5 transition-colors hover:border-accent"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent/12 text-accent">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="font-display text-lg font-semibold leading-tight text-foreground">
                  {s.label}
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{s.blurb}</span>
                <span className="mt-auto pt-2 text-xs font-medium text-muted-foreground">
                  {s.count} {s.count === 1 ? "guide" : "guides"}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    );

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Study Guides"
        title="Answers that actually teach"
        description="Every page gives you the correct answer up top, a worked explanation of why, and an interactive tool to lock it in — then turns it into flashcards you can review."
      />

      <section className="section">
        <div className="container-page">
          {totalLive === 0 ? (
            <p className="text-muted-foreground">
              The first guides are publishing shortly on a rolling schedule.
            </p>
          ) : (
            <>
              <p className="mb-10 text-sm text-muted-foreground">
                {totalLive.toLocaleString()} guides live across {subjects.length} subjects, growing daily.
              </p>
              <Group title="Academic subjects" items={academic} />
              <Group title="Exam & certification prep" items={examPrep} />
            </>
          )}
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
