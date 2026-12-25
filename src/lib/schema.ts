import { site, absoluteUrl, activeSocialLinks } from "@/config/site";

type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  const sameAs = activeSocialLinks().map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.brand.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    description: site.brand.description,
    email: site.contact.email,
    // sameAs is emitted only when real, verified accounts exist.
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: site.url,
    name: site.brand.name,
    description: site.brand.description,
    publisher: { "@id": absoluteUrl("/#organization") },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/blog?q={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * SoftwareApplication + WebApplication, category EducationalApplication.
 * NO aggregateRating — no real ratings exist. The only offer is the genuinely
 * free tier (price 0), which is truthful.
 */
export function softwareApplicationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "WebApplication"],
    "@id": absoluteUrl("/#app"),
    name: site.brand.name,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "Flashcards & Spaced Repetition",
    operatingSystem: "Web",
    url: site.url,
    description: site.brand.description,
    browserRequirements: "Requires a modern web browser with JavaScript.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      category: "free",
    },
    featureList: [
      "Flashcards",
      "Spaced repetition (Learn mode)",
      "Practice tests",
      "Match game",
      "AI explanations",
    ],
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function faqPageSchema(items: Array<{ q: string; a: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(
  crumbs: Array<{ name: string; path: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  date: string;
  slug: string;
  author: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };
}

/**
 * QAPage schema for a study-guide answer page. The `answer` text mirrors the
 * on-page extractive answer verbatim (no fabricated votes/authors/dates).
 */
export function qaPageSchema(qa: {
  question: string;
  answer: string;
  url: string;
  dateModified: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: qa.question,
      text: qa.question,
      answerCount: 1,
      dateModified: qa.dateModified,
      acceptedAnswer: {
        "@type": "Answer",
        text: qa.answer,
        url: qa.url,
      },
    },
  };
}

/**
 * Article schema for a study-guide page. Replaces QAPage, which Google reserves
 * for pages where users can post answers (forums); our guides are written by
 * the StudyDex editorial team, so Article is the honest type.
 */
export function guideArticleSchema(a: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  section: string;
  image?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title.slice(0, 110),
    description: a.description.slice(0, 300),
    url: a.url,
    mainEntityOfPage: a.url,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    articleSection: a.section,
    ...(a.image ? { image: a.image } : {}),
    author: { "@type": "Organization", name: "StudyDex editorial team", url: absoluteUrl("/about") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}
