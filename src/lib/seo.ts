import type { Metadata } from "next";
import { site, absoluteUrl } from "@/config/site";

type BuildMetadataArgs = {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
};

const DEFAULT_OG = "/og";

/** Longest title Google shows in full (about 600 px). */
const TITLE_MAX = 60;

/**
 * Adds " | StudyDex" only when the whole title still fits, so long question
 * titles keep their keywords visible instead of losing them to truncation.
 */
function withBrand(title: string): string {
  const t = title.trim();
  if (/studydex/i.test(t)) return t; // already names the brand
  const branded = `${t} | ${site.brand.name}`;
  return branded.length <= TITLE_MAX ? branded : t;
}

/** Cuts a description at a word boundary (max 155 chars) instead of mid-word. */
export function metaDescription(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 100) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–—(]+$/, "")}…`;
}

/** Shared metadata builder — used by generateMetadata in every route. */
export function buildMetadata({
  title,
  description = site.brand.description,
  path = "/",
  ogImage = DEFAULT_OG,
  keywords,
  noIndex = false,
  type = "website",
}: BuildMetadataArgs = {}): Metadata {
  const url = absoluteUrl(path);
  description = metaDescription(description);
  const fullTitle = title ? withBrand(title) : `${site.brand.name} — ${site.brand.tagline}`;
  const ogImageUrl = absoluteUrl(ogImage);

  return {
    title: fullTitle,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      url,
      siteName: site.brand.name,
      title: fullTitle,
      description,
      locale: site.locale.replace("-", "_"),
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: site.brand.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
