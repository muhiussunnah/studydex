/**
 * "Built for" subjects/exams — used in place of a social-proof strip, because
 * no real user counts, logos, or testimonials exist yet. These are subject
 * categories the product serves, not claims about customers.
 */
export const subjects: string[] = [
  "MCAT",
  "USMLE Step 1",
  "SAT & ACT",
  "AP Exams",
  "Bar Exam",
  "NCLEX Nursing",
  "GRE & GMAT",
  "Languages",
  "Anatomy",
  "Organic Chemistry",
  "Vocabulary",
  "History Dates",
];

export const seededDecks: Array<{ title: string; count: number; subject: string }> = [
  { title: "MCAT — Biochemistry", count: 248, subject: "Pre-med" },
  { title: "Spanish 2 — Verbs", count: 120, subject: "Languages" },
  { title: "AP US History — Unit 4", count: 86, subject: "AP" },
  { title: "USMLE — Pharmacology", count: 312, subject: "Medicine" },
  { title: "Organic Chem — Reactions", count: 154, subject: "Chemistry" },
  { title: "SAT — Vocabulary", count: 200, subject: "Test prep" },
];
