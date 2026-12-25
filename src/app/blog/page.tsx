import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { getAllPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Study Science, Guides & Tips",
  description:
    "Evidence-based guides on spaced repetition, active recall, and making flashcards that actually stick. Study smarter with the StudyDex blog.",
  path: "/blog",
  keywords: ["study tips", "spaced repetition guide", "active recall", "how to study"],
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  const posts = getAllPosts().filter((post) => {
    if (!query) return true;
    const haystack = `${post.title} ${post.description} ${post.tags.join(" ")}`.toLowerCase();
    return haystack.includes(query);
  });

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
        eyebrow="Blog"
        title="Study smarter, backed by evidence."
        description="Short, practical guides on how memory actually works — and how to use that to study less and remember more."
      />
      <section className="section">
        <div className="container-page">
          {query && (
            <p className="mb-8 text-sm text-muted-foreground">
              {posts.length} result{posts.length === 1 ? "" : "s"} for “{q}”.{" "}
              <Link href="/blog" className="text-link underline-offset-4 hover:underline">
                Clear
              </Link>
            </p>
          )}

          {posts.length === 0 ? (
            <p className="text-muted-foreground">No posts found. Check back soon.</p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal as="li" key={post.slug} delay={i * 0.05}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface-1 p-6 transition-colors hover:border-border-strong"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-h3 font-display leading-tight transition-colors group-hover:text-link">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">{post.description}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {formatDate(post.date)} · {post.readingMinutes} min read
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
    </>
  );
}
