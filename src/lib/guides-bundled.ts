import content from "@/generated/content";
import { getSubject } from "@/config/subjects";

export type GuideFaq = { q: string; a: string };

/** A unique interactive element spec, rendered by the widget registry. */
export type GuideWidget = {
  type: string;
  /** arbitrary, widget-specific config (validated inside each widget) */
  props?: Record<string, unknown>;
  /** short caption shown under the widget */
  caption?: string;
  /** "top" = right after the Quick answer (tool pages); default = after the article */
  placement?: string;
};

/** Figure metadata for {{figure:diagram}} / {{figure:infographic}} markers. */
export type GuideFigureMeta = { alt: string; caption?: string; width?: number; height?: number };

export type GuideMeta = {
  /** Stable CMS row id. */
  id: number;
  slug: string;
  subject: string;
  subjectLabel: string;
  title: string;
  answer: string;
  volume: number;
  publishAt?: string;
  updated: string;
  widget?: GuideWidget;
  faq: GuideFaq[];
  related: string[];
  /** True for a CMS draft: never public. */
  draft?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  authorName?: string;
  customCss?: string;
  customSchema?: string;
  layout?: string;
  /** Amazon product keys for this guide (src/content/products.json), best first. */
  products?: string[];
  figures?: Record<string, GuideFigureMeta>;
};

/** `body` is markdown from the repo. `html` is set instead for guides edited in the admin. */
export type Guide = GuideMeta & { body: string; html?: string };

/** A guide as tools/build-content.mjs stores it. */
export type BundledGuide = Omit<Guide, "subjectLabel" | "html">;

/** Every markdown guide shipped with the deploy. Admin edits are layered on top of them. */
let cache: Guide[] | null = null;

export function loadBundledGuides(): Guide[] {
  cache ??= content.guides.map((g) => ({ ...g, subjectLabel: getSubject(g.subject)?.label ?? g.subject }));
  return cache;
}
