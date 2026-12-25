import { z } from "zod";

/**
 * Single source of truth for StudyDex.
 *
 * Zod-validated at module load, so an invalid config fails the build instead of
 * shipping broken data. Every component reads from here — there are no hardcoded
 * brand strings elsewhere in the app.
 */

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "G-QBQBBP901F";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://studydex.io").replace(
  /\/+$/,
  "",
);

const socialSchema = z.object({
  twitter: z.string().url().optional(),
  instagram: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  producthunt: z.string().url().optional(),
  youtube: z.string().url().optional(),
});

const siteConfigSchema = z.object({
  brand: z.object({
    name: z.string().min(1),
    shortName: z.string().min(1),
    domain: z.string().min(1),
    tagline: z.string().min(1),
    description: z.string().min(20).max(220),
  }),
  url: z.string().url(),
  locale: z.string().min(2),
  contact: z.object({
    email: z.string().email(),
    supportUrl: z.string().min(1),
  }),
  social: socialSchema,
  cta: z.object({
    primary: z.object({ label: z.string().min(1), href: z.string().min(1) }),
    secondary: z.object({ label: z.string().min(1), href: z.string().min(1) }),
  }),
  theme: z.object({
    defaultMode: z.enum(["light", "dark", "system"]),
    radius: z.string(),
    accentName: z.string(),
    fonts: z.object({
      display: z.string(),
      sans: z.string(),
      mono: z.string(),
    }),
  }),
  analytics: z.object({
    plausibleDomain: z.string().optional(),
    ga4Id: z.string().optional(),
  }),
  featureFlags: z.object({
    pricing: z.boolean(),
    demo: z.boolean(),
    testimonials: z.boolean(),
    blog: z.boolean(),
    analytics: z.boolean(),
  }),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;

const raw = {
  brand: {
    name: "StudyDex",
    shortName: "StudyDex",
    domain: "studydex.io",
    tagline: "Index your memory.",
    description:
      "Study smarter with flashcards, spaced repetition, and AI explanations that turn any subject into recall you can trust.",
  },
  url: SITE_URL,
  locale: "en-US",
  contact: {
    // The domain is yours; this mailbox must be created (or forward it) — see
    // CONTACT_FORWARD_EMAIL in .env.example. Flagged as a placeholder in the report.
    email: "hello@studydex.io",
    supportUrl: "/contact",
  },
  social: {
    // No verified StudyDex social accounts exist yet — the domain was registered
    // 2026-07-15. Real, verified URLs go here once the accounts are live; until
    // then the footer renders none. DO NOT add unverified handles.
  },
  cta: {
    primary: { label: "Start free", href: "/app" },
    secondary: { label: "Log in", href: "/app/login" },
  },
  theme: {
    defaultMode: "system",
    radius: "0.75rem",
    accentName: "amber",
    fonts: {
      display: "Fraunces",
      sans: "Inter Tight",
      mono: "JetBrains Mono",
    },
  },
  analytics: {
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || undefined,
    // Public by nature: the ID is in every page. NEXT_PUBLIC_GA4_ID="" turns it off.
    ga4Id: GA4_ID || undefined,
  },
  featureFlags: {
    pricing: true,
    demo: true,
    // No real testimonials exist — the section is omitted entirely until they do.
    testimonials: false,
    blog: true,
    analytics: Boolean(
      process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || GA4_ID,
    ),
  },
} satisfies z.input<typeof siteConfigSchema>;

export const site: SiteConfig = siteConfigSchema.parse(raw);

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = ""): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Only the social links that are actually configured, in display order. */
export function activeSocialLinks(): Array<{ key: string; href: string }> {
  const order = [
    "twitter",
    "instagram",
    "linkedin",
    "youtube",
    "github",
    "producthunt",
  ] as const;
  const result: Array<{ key: string; href: string }> = [];
  for (const key of order) {
    const href = site.social[key];
    if (href) result.push({ key, href });
  }
  return result;
}
