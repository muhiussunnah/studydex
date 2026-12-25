import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { marked } from "marked";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { getAllPosts, getPost, getPostSlugs } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { ViewBeacon } from "@/components/article-extras";
import { injectInContentAds, unitsFor } from "@/lib/ads";
import { applyNofollowRules, getNofollowRules } from "@/lib/external-links";

// Render on demand (consistent with the rest of the app, which is dynamic due to
// the nonce CSP in middleware). Markdown is compiled with `marked` — a pure-JS
// parser with no runtime code generation, so it is portable across Node runtimes.
export const revalidate = 900;
export const dynamicParams = true;

marked.setOptions({ gfm: true, breaks: false });

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ title: "Not found", noIndex: true });
  return buildMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: post.tags,
    ogImage: post.featuredImage || `/og?eyebrow=${encodeURIComponent("StudyDex Blog")}&title=${encodeURIComponent(post.title)}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const rules = await getNofollowRules();
  const articleHtml = applyNofollowRules(post.html ?? (await marked.parse(post.content)), rules);
  const html = injectInContentAds(articleHtml, unitsFor("in_content", path));
  const customSchema = post.customSchema ? (JSON.parse(post.customSchema) as Record<string, unknown>) : null;

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <>
      <article className="section">
        <div className="container-page max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <header className="flex flex-col gap-4 border-b border-border pb-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-display font-display font-semibold">{post.title}</h1>
            <p className="text-lead text-muted-foreground">{post.description}</p>
            <p className="text-sm text-muted-foreground">
              {post.author} · {formatDate(post.date)} · {post.readingMinutes} min read
            </p>
          </header>

          <AdSlot placement="after_title" path={path} />

          {/* Content is authored by us (trusted), compiled from markdown at request time. */}
          <div
            className="prose mt-8"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <AdSlot placement="end_of_article" path={path} />

          <footer className="mt-14 border-t border-border pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-link underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all posts
            </Link>
          </footer>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-border bg-surface-1">
          <div className="container-page max-w-3xl">
            <h2 className="text-h3 mb-6 font-display">Keep reading</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="flex h-full flex-col gap-2 rounded-xl border border-border bg-background p-5 transition-colors hover:border-border-strong"
                  >
                    <span className="font-display text-lg font-semibold leading-tight">
                      {p.title}
                    </span>
                    <span className="text-sm text-muted-foreground">{p.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ViewBeacon path={path} />
      {post.customCss && <style dangerouslySetInnerHTML={{ __html: post.customCss }} />}
      <JsonLd
        data={customSchema ?? [
          articleSchema({
            title: post.title,
            description: post.description,
            date: post.date,
            slug: post.slug,
            author: post.author,
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
    </>
  );
}
