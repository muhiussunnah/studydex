import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ViewBeacon } from "@/components/article-extras";
import { getLiveCmsPost } from "@/lib/study-guides";
import { applyNofollowRules, getNofollowRules } from "@/lib/external-links";

/**
 * Static pages written in /admin/pages ("Static page"). Real routes such as
 * /about always win over this one; anything else that is not a live page is a 404.
 */
export const revalidate = 900;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLiveCmsPost(`/${slug}`);
  if (!page || page.page_type !== "page") return buildMetadata({ title: "Not found", noIndex: true });
  return buildMetadata({
    title: page.meta_title || page.title,
    description: page.meta_description || page.excerpt || undefined,
    path: `/${slug}`,
    ogImage: page.featured_image || `/og?eyebrow=StudyDex&title=${encodeURIComponent(page.title)}`,
  });
}

export default async function CmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = `/${slug}`;
  const page = getLiveCmsPost(path);
  if (!page || page.page_type !== "page") notFound();

  const rules = await getNofollowRules();
  const html = applyNofollowRules(page.content ?? "", rules);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.title, path },
  ];
  const customSchema = page.custom_schema ? (JSON.parse(page.custom_schema) as Record<string, unknown>) : null;

  return (
    <>
      {page.custom_css && <style dangerouslySetInnerHTML={{ __html: page.custom_css }} />}
      <article className="section">
        <div className={`container-page ${page.layout === "full-page" ? "" : "max-w-3xl"}`}>
          <Breadcrumbs items={crumbs} />
          <header className="border-b border-border pb-8">
            <h1 className="text-display font-display font-semibold">{page.title}</h1>
          </header>
          <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>
      <JsonLd data={customSchema ?? breadcrumbSchema(crumbs)} />
      <ViewBeacon path={path} />
    </>
  );
}
