import { isLive } from "./schedule";
import { readTable, tableStamp } from "./db/store";
import { getSubject, type Subject } from "@/config/subjects";
import { loadBundledGuides, type Guide, type GuideMeta, type GuideWidget, type GuideFaq } from "./guides-bundled";

export type { Guide, GuideFaq, GuideMeta, GuideWidget } from "./guides-bundled";

/** A blog_posts row saved in the admin (see src/lib/db/blog-posts.js). */
export type CmsRow = {
  id: number;
  _deleted?: boolean;
  title: string;
  slug: string;
  status: string;
  page_type?: string;
  content?: string | null;
  excerpt?: string | null;
  answer?: string | null;
  faq?: GuideFaq[] | null;
  widget?: GuideWidget | null;
  related?: string[] | null;
  volume?: number | null;
  category?: string | null;
  featured_image?: string | null;
  featured_image_alt?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  author_name?: string | null;
  author_role?: string | null;
  custom_css?: string | null;
  custom_schema?: string | null;
  layout?: string | null;
  scheduled_at?: string | null;
  published_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

const OVERLAY_TABLE = "blog_posts_overlay";
const GUIDE_PATH = /^\/study-guides\/([^/]+)\/([^/]+)$/;

export function cmsRows(): CmsRow[] {
  return readTable(OVERLAY_TABLE, []) as CmsRow[];
}

/** Published, or scheduled with its time already passed. */
export function isRowLive(row: CmsRow, now: Date = new Date()): boolean {
  if (row._deleted) return false;
  if (row.status === "published") return true;
  return row.status === "scheduled" && isLive(row.scheduled_at ?? "2999-01-01", now);
}

function rowToGuide(row: CmsRow): Guide | null {
  const m = row.slug?.match(GUIDE_PATH);
  if (!m || row.page_type === "page") return null;
  const subject = m[1] as string;
  return {
    id: row.id,
    slug: m[2] as string,
    subject,
    subjectLabel: getSubject(subject)?.label ?? subject,
    title: row.title,
    answer: row.answer || row.excerpt || "",
    volume: Number(row.volume ?? 0),
    publishAt: row.status === "scheduled" ? (row.scheduled_at ?? undefined) : undefined,
    updated: String(row.updated_at ?? row.published_at ?? "2026-07-16").slice(0, 10),
    widget: row.widget ?? undefined,
    faq: Array.isArray(row.faq) ? row.faq.filter((f) => f && f.q && f.a) : [],
    related: Array.isArray(row.related) ? row.related : [],
    draft: row.status === "draft",
    metaTitle: row.meta_title ?? undefined,
    metaDescription: row.meta_description ?? undefined,
    featuredImage: row.featured_image ?? undefined,
    featuredImageAlt: row.featured_image_alt ?? undefined,
    authorName: row.author_name ?? undefined,
    customCss: row.custom_css ?? undefined,
    customSchema: row.custom_schema ?? undefined,
    layout: row.layout ?? undefined,
    body: "",
    html: row.content ?? "",
  };
}

/**
 * Every guide: the markdown shipped with the deploy, with the admin's edits,
 * additions and deletions applied. Rebuilt only when the admin saves something,
 * so a public read is one stat() plus a Map lookup.
 */
let merged: { stamp: string; list: Guide[]; bySlug: Map<string, Guide> } | null = null;

function allGuidesRaw(): Guide[] {
  return mergedGuides().list;
}

function mergedGuides() {
  const stamp = tableStamp(OVERLAY_TABLE);
  if (merged && merged.stamp === stamp) return merged;
  const edits = new Map(cmsRows().map((r) => [r.id, r]));
  const list: Guide[] = [];
  const bundled = loadBundledGuides();
  const bundledIds = new Set(bundled.map((g) => g.id));
  for (const g of bundled) {
    const edit = edits.get(g.id);
    if (!edit) {
      list.push(g);
    } else if (!edit._deleted) {
      const guide = rowToGuide(edit);
      if (guide) list.push(guide);
    }
  }
  for (const [id, row] of edits) {
    if (bundledIds.has(id) || row._deleted) continue;
    const guide = rowToGuide(row);
    if (guide) list.push(guide);
  }
  merged = { stamp, list, bySlug: new Map(list.map((g) => [`${g.subject}/${g.slug}`, g])) };
  return merged;
}

const guideLive = (g: Guide, now: Date) => !g.draft && isLive(g.publishAt, now);

/** Live guides only (publishAt gate passed), newest-published first. */
export function getLiveGuides(now: Date = new Date()): GuideMeta[] {
  return allGuidesRaw()
    .filter((g) => guideLive(g, now))
    .sort((a, b) => b.volume - a.volume)
    .map(stripBody);
}

export function getLiveGuidesForSubject(subjectSlug: string, now: Date = new Date()): GuideMeta[] {
  return getLiveGuides(now).filter((g) => g.subject === subjectSlug);
}

/** A single guide by subject+slug, only if live. Returns null if gated/absent. */
export function getLiveGuide(
  subjectSlug: string,
  slug: string,
  now: Date = new Date(),
): Guide | null {
  const safe = slug.replace(/[^a-z0-9-]/gi, "");
  const g = mergedGuides().bySlug.get(`${subjectSlug}/${safe}`);
  if (!g) return null;
  return guideLive(g, now) ? g : null;
}

/** Subjects that currently have at least one live guide, with counts. */
export function getSubjectsWithCounts(now: Date = new Date()): Array<Subject & { count: number; volume: number }> {
  const live = getLiveGuides(now);
  const bySlug = new Map<string, { count: number; volume: number }>();
  for (const g of live) {
    const cur = bySlug.get(g.subject) ?? { count: 0, volume: 0 };
    cur.count++;
    cur.volume += g.volume;
    bySlug.set(g.subject, cur);
  }
  const out: Array<Subject & { count: number; volume: number }> = [];
  for (const [slug, agg] of bySlug) {
    const s = getSubject(slug);
    if (s) out.push({ ...s, ...agg });
  }
  return out.sort((a, b) => b.count - a.count);
}

/** All guide params for generateStaticParams / sitemap (live only). */
export function getLiveGuideParams(now: Date = new Date()): Array<{ subject: string; slug: string }> {
  return getLiveGuides(now).map((g) => ({ subject: g.subject, slug: g.slug }));
}

function stripBody(g: Guide): GuideMeta {
  const { body: _body, html: _html, ...meta } = g;
  return meta;
}

export function totalGuidesOnDisk(): number {
  return allGuidesRaw().length;
}

/** Live blog posts or static pages written in the admin, newest first. */
export function getLiveCmsPosts(kind: "blog" | "page", now: Date = new Date()): CmsRow[] {
  return cmsRows()
    .filter((r) => isRowLive(r, now))
    .filter((r) => (kind === "page" ? r.page_type === "page" : r.page_type !== "page" && r.slug?.startsWith("/blog/")))
    .sort((a, b) =>
      String(b.published_at ?? b.scheduled_at ?? "").localeCompare(String(a.published_at ?? a.scheduled_at ?? "")),
    );
}

/** A live admin-written blog post or static page by its full path. */
export function getLiveCmsPost(path: string, now: Date = new Date()): CmsRow | null {
  return cmsRows().find((r) => r.slug === path && isRowLive(r, now)) ?? null;
}
