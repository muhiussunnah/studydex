import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/config/site";

/**
 * robots.txt — optimized for both search crawlers and AI/LLM crawlers (GEO).
 *
 * - Everything public is crawlable; only the app shell (`/app`), API, dynamic
 *   OG image route, and thin search-query URLs are disallowed.
 * - AI crawlers are explicitly WELCOMED (we want to be cited by ChatGPT, Claude,
 *   Perplexity, Gemini). The site also exposes /llms.txt for AI discovery.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = [
    "/app", // product shell / login — not content
    "/admin", // CMS
    "/login",
    "/ads/", // ad frames
    "/api/", // endpoints
    "/*?q=", // blog search result pages (thin, duplicative)
  ];
  // Note: /og (dynamic OG images) is intentionally left crawlable — social
  // platforms and Google fetch it for link previews and rich results.

  // Reputable search + AI user-agents we explicitly allow full access.
  const allowedAgents = [
    "*",
    // Search
    "Googlebot",
    "Googlebot-Image",
    "Bingbot",
    "DuckDuckBot",
    "Applebot",
    "YandexBot",
    // AI / LLM crawlers (GEO)
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
    "cohere-ai",
    "Meta-ExternalAgent",
  ];

  return {
    rules: allowedAgents.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow,
    })),
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
