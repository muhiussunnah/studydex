import { subjects } from "@/content/subjects";
import { HOMEPAGE_TEXT_DEFAULTS } from "@/lib/homepage-text";

type HomeText = typeof HOMEPAGE_TEXT_DEFAULTS;

/**
 * Replaces a social-proof / logo strip — no real customer logos, user counts, or
 * testimonials exist yet. This is an honest "built for these subjects" band.
 */
export function BuiltFor({ text = HOMEPAGE_TEXT_DEFAULTS.builtFor }: { text?: HomeText["builtFor"] }) {
  const track = [...subjects, ...subjects];
  return (
    <section
      className="section-sm border-y border-border bg-surface-1"
      aria-label="Subjects and exams StudyDex is built for"
    >
      <div className="container-page">
        <p className="eyebrow mb-8 text-center">
          {text.label}
        </p>
      </div>
      <div className="fade-mask-x relative overflow-hidden">
        <ul className="animate-marquee flex w-max items-center gap-3 pr-3">
          {track.map((subject, i) => (
            <li
              key={`${subject}-${i}`}
              className="whitespace-nowrap rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground"
            >
              {subject}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
