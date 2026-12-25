/**
 * Amazon affiliate layer for study-guide pages (seniorlearningnetwork-style
 * layout): product boxes inside the article, the right-hand product rail and
 * the mobile sticky bar.
 *
 * - Products live in src/content/products.json (real ASINs picked from Amazon
 *   search results by tools/build_products.py; images are local webp copies).
 * - Every subject has a default list in src/content/subject-products.json, so
 *   all legacy guides get relevant products without hand edits.
 * - The tracking tag is read at request time: env AMAZON_TAG, else the
 *   site_settings row "amazon_tag" (saved from the admin), so it can be set or
 *   changed without a redeploy.
 *
 * Article markers (markdown, each on its own line):
 *   {{product:key}}            product box
 *   {{figure:diagram}}         /guides/<slug>/diagram.webp  (alt/size from frontmatter `figures`)
 *   {{figure:infographic}}     /guides/<slug>/infographic.webp
 */
import productsJson from "@/content/products.json";
import subjectProductsJson from "@/content/subject-products.json";
import { loadRows } from "@/lib/db/tables";

export type Product = {
  key: string;
  name: string;
  short: string;
  asin: string;
  img: string;
  best_for: string;
  blurb: string;
};

export type GuideFigure = { alt: string; caption?: string; width?: number; height?: number };

const PRODUCTS = productsJson as Record<string, Product>;
const SUBJECT_PRODUCTS = subjectProductsJson as Record<string, string[]>;

export const AMAZON_REL = "nofollow sponsored noopener";

export function getProduct(key: string): Product | undefined {
  return PRODUCTS[key];
}

/** Tracking tag: env first, then the admin-editable site setting. */
export function amazonTag(): string {
  const env = (process.env.AMAZON_TAG || "").trim();
  if (env) return env;
  try {
    const rows = loadRows("site_settings") as Array<{ key: string; value: string }>;
    return String(rows.find((r) => r.key === "amazon_tag")?.value || "").trim();
  } catch {
    return "";
  }
}

export function amazonUrl(asin: string, tag: string): string {
  return `https://www.amazon.com/dp/${asin}${tag ? `?tag=${encodeURIComponent(tag)}` : ""}`;
}

const esc = (s: string) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

/** Default products for a subject (falls back to general study gear). */
export function subjectProducts(subject: string): Product[] {
  const keys = SUBJECT_PRODUCTS[subject] ?? SUBJECT_PRODUCTS._default ?? [];
  return keys.map(getProduct).filter(Boolean) as Product[];
}

export function productBoxHtml(p: Product, tag: string): string {
  const url = esc(amazonUrl(p.asin, tag));
  return `<aside class="sd-pbox not-prose" aria-label="${esc(p.short)}">
  <a class="sd-pbox-img" href="${url}" target="_blank" rel="${AMAZON_REL}" tabindex="-1" aria-hidden="true"><img src="${esc(p.img)}" alt="" width="132" height="132" loading="lazy" decoding="async"></a>
  <div class="sd-pbox-body">
    <span class="sd-pbox-tag">Best for ${esc(p.best_for)}</span>
    <a class="sd-pbox-name" href="${url}" target="_blank" rel="${AMAZON_REL}">${esc(p.name)}</a>
    <p>${esc(p.blurb)}</p>
    <a class="sd-btn" href="${url}" target="_blank" rel="${AMAZON_REL}" aria-label="See ${esc(p.short)} on Amazon">See it on Amazon</a>
  </div>
</aside>`;
}

function figureHtml(slug: string, kind: string, f?: GuideFigure): string {
  const src = `/guides/${slug}/${kind}.webp`;
  const w = f?.width ?? (kind === "diagram" ? 1600 : 1200);
  const h = f?.height ?? (kind === "diagram" ? 900 : 2400);
  const cap = f?.caption ? `<figcaption>${esc(f.caption)}</figcaption>` : "";
  return `<figure class="sd-fig sd-fig-${kind} not-prose"><img src="${src}" alt="${esc(f?.alt ?? "")}" width="${w}" height="${h}" loading="lazy" decoding="async">${cap}</figure>`;
}

const PRODUCT_RE = /(?:<p>\s*)?\{\{product:([a-z0-9-]+)\}\}(?:\s*<\/p>)?/g;
const FIGURE_RE = /(?:<p>\s*)?\{\{figure:([a-z0-9-]+)\}\}(?:\s*<\/p>)?/g;

/**
 * Replace markers. When the article has no product marker (the 780 legacy
 * guides), one box with `autoKey` goes in before the second H2 — after the
 * answer section, where a reader decides whether to keep reading.
 */
export function applyMarkers(
  html: string,
  opts: { tag: string; slug: string; figures?: Record<string, GuideFigure>; autoKey?: string },
): { html: string; used: string[] } {
  const used: string[] = [];
  let out = html.replace(PRODUCT_RE, (_m, key: string) => {
    const p = getProduct(key);
    if (!p) return "";
    used.push(key);
    return productBoxHtml(p, opts.tag);
  });
  out = out.replace(FIGURE_RE, (_m, kind: string) => figureHtml(opts.slug, kind, opts.figures?.[kind]));
  if (!used.length && opts.autoKey) {
    const p = getProduct(opts.autoKey);
    if (p) {
      const box = productBoxHtml(p, opts.tag);
      const h2s = [...out.matchAll(/<h2[\s>]/g)];
      if (h2s.length >= 2) {
        const at = h2s[1]?.index ?? 0;
        out = out.slice(0, at) + box + out.slice(at);
      } else {
        const end = out.indexOf("</p>");
        out = end >= 0 ? out.slice(0, end + 4) + box + out.slice(end + 4) : out + box;
      }
      used.push(p.key);
    }
  }
  return { html: out, used };
}

const stripTags = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').trim();

/** Give every H2 an id and return the table of contents. */
export function withHeadingIds(html: string): { html: string; toc: Array<{ id: string; text: string }> } {
  const seen = new Set<string>();
  const toc: Array<{ id: string; text: string }> = [];
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const text = stripTags(inner);
    const existing = attrs.match(/\sid="([^"]+)"/);
    let id = existing?.[1];
    if (!id) {
      const base =
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 60) || "section";
      id = base;
      for (let n = 2; seen.has(id); n++) id = `${base}-${n}`;
    }
    seen.add(id);
    if (!/sd-notoc/.test(attrs)) toc.push({ id, text });
    return existing ? `<h2${attrs}>${inner}</h2>` : `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

/**
 * Products for one guide: its own list (frontmatter `products`), then the
 * subject's defaults. `inGuide` = shown as "Products in this guide",
 * `more` = "Top-rated … gear" (never repeats an inGuide item).
 */
export function guideProducts(subject: string, own: string[] | undefined, used: string[]) {
  const ownKeys = [...(own ?? []), ...used].filter((k, i, a) => a.indexOf(k) === i);
  const inGuide = ownKeys.map(getProduct).filter(Boolean) as Product[];
  const more = subjectProducts(subject).filter((p) => !ownKeys.includes(p.key));
  return { inGuide, more };
}
