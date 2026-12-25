import bundled from "@/generated/content";
import { readingTime } from "./utils";
import { getLiveCmsPost, getLiveCmsPosts, type CmsRow } from "./study-guides";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  readingMinutes: number;
};

/** `html` is set for posts written in the admin (ready to render, no markdown step). */
export type Post = PostMeta & {
  content: string;
  html?: string;
  metaTitle?: string;
  metaDescription?: string;
  featuredImage?: string;
  customCss?: string;
  customSchema?: string;
};

function rowToPost(row: CmsRow): Post {
  const text = String(row.content ?? "").replace(/<[^>]+>/g, " ");
  return {
    slug: row.slug.replace(/^\/blog\//, ""),
    title: row.title,
    description: row.excerpt ?? "",
    date: String(row.published_at ?? row.scheduled_at ?? row.created_at ?? "1970-01-01"),
    author: row.author_name ?? "The StudyDex team",
    tags: row.category ? [row.category] : [],
    readingMinutes: readingTime(text),
    content: "",
    html: row.content ?? "",
    metaTitle: row.meta_title ?? undefined,
    metaDescription: row.meta_description ?? undefined,
    featuredImage: row.featured_image ?? undefined,
    customCss: row.custom_css ?? undefined,
    customSchema: row.custom_schema ?? undefined,
  };
}

export function getPostSlugs(): string[] {
  return bundled.posts.map((p) => p.slug);
}

export function getPost(slug: string): Post | null {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
  const cms = getLiveCmsPost(`/blog/${safeSlug}`);
  if (cms) return rowToPost(cms);
  const post = bundled.posts.find((p) => p.slug === safeSlug);
  return post ? { ...post, readingMinutes: readingTime(post.content) } : null;
}

export function getAllPosts(): PostMeta[] {
  const fromCms = getLiveCmsPosts("blog").map(rowToPost);
  const cmsSlugs = new Set(fromCms.map((p) => p.slug));
  return [
    ...fromCms,
    ...getPostSlugs()
      .filter((slug) => !cmsSlugs.has(slug))
      .map((slug) => getPost(slug))
      .filter((p): p is Post => Boolean(p)),
  ]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((post): PostMeta => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      author: post.author,
      tags: post.tags,
      readingMinutes: post.readingMinutes,
    }));
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  for (const post of getAllPosts()) post.tags.forEach((t) => set.add(t));
  return [...set].sort();
}
