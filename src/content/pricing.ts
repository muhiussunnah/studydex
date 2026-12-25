export type Plan = {
  name: string;
  blurb: string;
  priceMonthly: number;
  priceAnnual: number; // effective per-month price when billed annually
  cta: string;
  href: string;
  featured: boolean;
  features: string[];
};

/**
 * PLACEHOLDER PRICING — the Free tier is genuinely free; the Pro numbers below
 * are indicative and must be confirmed by the founder before launch (logged in
 * the build report). They are the operator's own pricing decision, not a claim
 * about anyone else.
 */
export const plans: Plan[] = [
  {
    name: "Free",
    blurb: "Everything you need to study, forever.",
    priceMonthly: 0,
    priceAnnual: 0,
    cta: "Start free",
    href: "/app",
    featured: false,
    features: [
      "Unlimited flashcard sets",
      "Learn, Test & Match modes",
      "Spaced repetition scheduler",
      "Study on web & mobile",
      "5 AI explanations / day",
    ],
  },
  {
    name: "Pro",
    blurb: "For students who live in their sets.",
    priceMonthly: 7.99,
    priceAnnual: 5.99,
    cta: "Start free trial",
    href: "/app",
    featured: true,
    features: [
      "Everything in Free",
      "Unlimited AI explanations",
      "Custom study schedules",
      "Advanced test generation",
      "Offline mode",
      "Priority support",
    ],
  },
];

export const PRICING_NOTE =
  "Prices in USD. Annual billing shows the effective monthly rate. Taxes may apply.";
