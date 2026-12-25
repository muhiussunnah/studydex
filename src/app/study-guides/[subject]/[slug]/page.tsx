import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles, GraduationCap } from "lucide-react";
import { marked } from "marked";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { faqPageSchema, breadcrumbSchema, guideArticleSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getSubject } from "@/config/subjects";
import {
  getLiveGuide,
  getLiveGuidesForSubject,
  getLiveGuideParams,
} from "@/lib/study-guides";
import { GuideWidgetRenderer } from "@/components/study-guides/widgets";
import { AdSlot } from "@/components/ad-slot";
import { ViewBeacon } from "@/components/article-extras";
import { injectInContentAds, unitsFor } from "@/lib/ads";
import { applyNofollowRules, getNofollowRules } from "@/lib/external-links";
import { absoluteUrl } from "@/config/site";
import {
  AMAZON_REL,
  amazonTag,
  amazonUrl,
  applyMarkers,
  guideProducts,
  subjectProducts,
  withHeadingIds,
  type Product,
} from "@/lib/amazon";

// ISR: statically render + CDN-cache each guide, revalidate every 15 min so
// drip-published pages (publishAt gate) go live without a redeploy.
export const revalidate = 900;
export const dynamicParams = true;
marked.setOptions({ gfm: true, breaks: false });

export function generateStaticParams() {
  return getLiveGuideParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string; slug: string }>;
}): Promise<Metadata> {
  const { subject, slug } = await params;
  const guide = getLiveGuide(subject, slug);
  if (!guide) return buildMetadata({ title: "Not found", noIndex: true });
  const path = `/study-guides/${subject}/${slug}`;
  return buildMetadata({
    title: guide.metaTitle || guide.title,
    description: guide.metaDescription || guide.answer,
    path,
    type: "article",
    ogImage:
      guide.featuredImage ||
      `/og?eyebrow=${encodeURIComponent(guide.subjectLabel)}&title=${encodeURIComponent(guide.title)}`,
  });
}

const fmtDate = (d: string) => {
  const t = new Date(`${d.slice(0, 10)}T12:00:00Z`);
  return Number.isNaN(t.getTime())
    ? d
    : t.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};

function RailList({ items, tag }: { items: Product[]; tag: string }) {
  return (
    <ol>
      {items.map((p, i) => {
        const url = amazonUrl(p.asin, tag);
        return (
          <li key={p.key}>
            <span className="sd-num" aria-hidden>
              {i + 1}
            </span>
            <a className="sd-rail-img" href={url} target="_blank" rel={AMAZON_REL} tabIndex={-1} aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt="" width={56} height={56} loading="lazy" decoding="async" />
            </a>
            <div>
              <a className="sd-rail-name" href={url} target="_blank" rel={AMAZON_REL}>
                {p.short}
              </a>
              <span className="sd-rail-best">Best for {p.best_for}</span>
              <a className="sd-check" href={url} target="_blank" rel={AMAZON_REL} aria-label={`Check ${p.short} on Amazon`}>
                Check it
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ subject: string; slug: string }>;
}) {
  const { subject, slug } = await params;
  const guide = getLiveGuide(subject, slug);
  const subjectMeta = getSubject(subject);
  if (!guide || !subjectMeta) notFound();

  const path = `/study-guides/${subject}/${slug}`;
  const tag = amazonTag();
  const rules = await getNofollowRules();
  const rawHtml = applyNofollowRules(guide.html ?? (await marked.parse(guide.body)), rules);
  const autoKey = guide.products?.[0] ?? subjectProducts(subject)[0]?.key;
  const marked1 = applyMarkers(rawHtml, { tag, slug, figures: guide.figures, autoKey });
  const { html: withIds, toc } = withHeadingIds(marked1.html);
  const html = injectInContentAds(withIds, unitsFor("in_content", path));
  const sidebarUnits = guide.layout === "full-page" ? [] : unitsFor("sidebar", path);
  const customSchema = guide.customSchema ? (JSON.parse(guide.customSchema) as Record<string, unknown>) : null;
  const { inGuide, more } = guideProducts(subject, guide.products, marked1.used);
  const railTop = inGuide.slice(0, 6);
  const railMore = more.slice(0, Math.max(3, 6 - railTop.length));
  const barPick = railTop[0] ?? railMore[0];
  const widgetTop = guide.widget?.placement === "top";
  if (guide.faq.length) toc.push({ id: "faq", text: "Frequently asked questions" });

  const siblings = getLiveGuidesForSubject(subject)
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 4);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Study Guides", path: "/study-guides" },
    { name: subjectMeta.label, path: `/study-guides/${subject}` },
    { name: guide.title, path },
  ];

  const tocList = (
    <ol>
      {toc.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>{t.text}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {guide.customCss && <style dangerouslySetInnerHTML={{ __html: guide.customCss }} />}
      <div className="sd-guide">
        <Breadcrumbs items={crumbs} />
        <div className="sd-guide-grid">
          {/* Left: sticky table of contents + earning disclosure */}
          <aside className="sd-guide-left" aria-label="On this page">
            <div className="sd-sticky">
              {toc.length > 1 && (
                <nav className="sd-toc">
                  <p className="sd-toc-h">On this page</p>
                  {tocList}
                </nav>
              )}
              <div className="sd-earn">
                <p className="sd-earn-h">Earning information</p>
                <p>As an Amazon Associate, StudyDex earns from qualifying purchases, at no extra cost to you.</p>
              </div>
            </div>
          </aside>

          {/* Center: the article */}
          <article className="sd-guide-main">
            <header className="sd-guide-head">
              <span className="eyebrow">{subjectMeta.label}</span>
              <h1 className="mt-3 font-display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] font-semibold leading-tight">
                {guide.title}
              </h1>
              <p className="sd-byline">
                Updated on <time dateTime={guide.updated}>{fmtDate(guide.updated)}</time> · By the{" "}
                <Link href="/about">StudyDex editorial team</Link>
              </p>
              <p className="sd-earn-inline">As an Amazon Associate, StudyDex earns from qualifying purchases.</p>
            </header>

            <AdSlot placement="after_title" path={path} />

            {guide.featuredImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={guide.featuredImage}
                alt={guide.featuredImageAlt || guide.title}
                className="mt-6 w-full rounded-[--radius] object-cover"
              />
            )}

            {/* Answer first: extractive, snippet-ready */}
            <div className="sd-answer">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-700">
                <Sparkles className="size-3.5" /> Quick answer
              </div>
              <p>{guide.answer}</p>
            </div>

            {widgetTop && <GuideWidgetRenderer widget={guide.widget} question={guide.title} />}

            {toc.length > 1 && (
              <details className="sd-toc-inline">
                <summary>On this page</summary>
                {tocList}
              </details>
            )}

            <div className="prose sd-prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />

            <AdSlot placement="end_of_article" path={path} />

            {!widgetTop && <GuideWidgetRenderer widget={guide.widget} question={guide.title} />}

            {guide.faq.length > 0 && (
              <section className="mt-12" aria-labelledby="faq">
                <h2 id="faq" className="text-h3 mb-5 scroll-mt-28 font-display font-semibold">
                  Frequently asked questions
                </h2>
                <div className="flex flex-col divide-y divide-border rounded-[--radius] border border-border">
                  {guide.faq.map((f, i) => (
                    <details key={i} className="group px-5 py-4" open={i < 2}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                        <h3 className="text-[0.98rem] font-semibold text-foreground">{f.q}</h3>
                        <span className="shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden>
                          +
                        </span>
                      </summary>
                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Study-this-properly funnel into the app */}
            <aside className="my-10 overflow-hidden rounded-[--radius] border border-border bg-surface-1 p-6">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <GraduationCap className="size-5" />
                </span>
                <div className="flex-1">
                  <h2 className="text-h4 font-display font-semibold">Actually remember this</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Reading the answer isn&apos;t the same as knowing it on test day. Turn this into a quick
                    flashcard set in StudyDex and review it with spaced repetition.
                  </p>
                  <Link
                    href="/app"
                    className="mt-4 inline-flex h-10 items-center gap-2 rounded-[--radius] bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    Study this in StudyDex <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </article>

          {/* Right: sticky Amazon product rail */}
          <aside className="sd-guide-right" aria-label="Recommended products">
            <div className="sd-sticky">
              {railTop.length > 0 && (
                <div className="sd-rail">
                  <p className="sd-rail-h">Products in this guide</p>
                  <RailList items={railTop} tag={tag} />
                </div>
              )}
              {railMore.length > 0 && (
                <div className="sd-rail">
                  <p className="sd-rail-h">Top-rated {subjectMeta.label} gear</p>
                  <RailList items={railMore} tag={tag} />
                </div>
              )}
              {sidebarUnits.length > 0 && (
                <div className="sd-rail-ad">
                  <AdSlot placement="sidebar" path={path} />
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Related in this subject */}
      {siblings.length > 0 && (
        <section className="section border-t border-border bg-surface-1">
          <div className="container-page max-w-5xl">
            <h2 className="text-h3 mb-6 font-display font-semibold">More {subjectMeta.label}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/study-guides/${subject}/${s.slug}`}
                    className="flex h-full flex-col gap-2 rounded-xl border border-border bg-background p-5 transition-colors hover:border-border-strong"
                  >
                    <span className="font-display text-[0.95rem] font-semibold leading-snug">{s.title}</span>
                    <span className="line-clamp-2 text-sm text-muted-foreground">{s.answer}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/study-guides/${subject}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-link underline-offset-4 hover:underline"
            >
              All {subjectMeta.label} guides <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Mobile: sticky Amazon bar (replaces the app bar on guide pages) */}
      {barPick && (
        <div className="sd-mbar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={barPick.img} alt="" width={40} height={40} />
          <div className="sd-mbar-txt">
            <span>{railTop.length ? "In this guide" : "Top pick"}</span>
            <b>{barPick.short}</b>
          </div>
          <a className="sd-btn" href={amazonUrl(barPick.asin, tag)} target="_blank" rel={AMAZON_REL}>
            Check it
          </a>
        </div>
      )}

      <ViewBeacon path={path} />
      <JsonLd
        data={
          customSchema ?? [
            guideArticleSchema({
              title: guide.title,
              description: guide.metaDescription || guide.answer,
              url: absoluteUrl(path),
              dateModified: guide.updated,
              datePublished: (guide.publishAt || guide.updated).slice(0, 10),
              section: subjectMeta.label,
              image: guide.figures?.diagram ? absoluteUrl(`/guides/${slug}/diagram.webp`) : undefined,
            }),
            ...(guide.faq.length ? [faqPageSchema(guide.faq)] : []),
            breadcrumbSchema(crumbs),
          ]
        }
      />
    </>
  );
}
