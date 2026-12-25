import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { getAllPosts } from "@/lib/content";
import { getLiveCmsPosts, getLiveGuides, getSubjectsWithCounts } from "@/lib/study-guides";

// Refresh the sitemap every 10 min so freshly-dripped guides appear promptly.
export const revalidate = 600;

// Stable last-modified date for the static marketing/legal pages. Bump this
// only when those pages' content actually changes — NOT on every deploy — so
// we don't send Google a churning `lastmod` for pages that never changed.
const STATIC_PAGES_LASTMOD = new Date("2026-07-16T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/features", changeFrequency: "monthly", priority: 0.9 },
    { path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/study-guides", changeFrequency: "daily", priority: 0.9 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
    { path: "/legal/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/legal/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: STATIC_PAGES_LASTMOD,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const liveGuides = getLiveGuides(now);

  // Newest live-guide `updated` date per subject — a hub genuinely "changes"
  // when a fresh guide drips into it, so use that as the hub's lastmod.
  const hubLastmod = new Map<string, number>();
  for (const g of liveGuides) {
    const t = new Date(g.updated).getTime();
    const cur = hubLastmod.get(g.subject);
    if (cur === undefined || t > cur) hubLastmod.set(g.subject, t);
  }

  // Only subject hubs that currently have live guides.
  const subjectEntries: MetadataRoute.Sitemap = getSubjectsWithCounts(now).map((s) => ({
    url: absoluteUrl(`/study-guides/${s.slug}`),
    lastModified: new Date(hubLastmod.get(s.slug) ?? STATIC_PAGES_LASTMOD.getTime()),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Only guides whose publishAt gate has passed (drip-published).
  const guideEntries: MetadataRoute.Sitemap = liveGuides.map((g) => ({
    url: absoluteUrl(`/study-guides/${g.subject}/${g.slug}`),
    lastModified: new Date(g.updated),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const cmsPages: MetadataRoute.Sitemap = getLiveCmsPosts("page", now).map((p) => ({
    url: absoluteUrl(p.slug),
    lastModified: new Date(p.updated_at ?? p.published_at ?? STATIC_PAGES_LASTMOD),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...cmsPages, ...postEntries, ...subjectEntries, ...guideEntries];
}
