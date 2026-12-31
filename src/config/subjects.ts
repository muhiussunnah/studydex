/**
 * Subject taxonomy for the /study-guides section — the site's topical silos.
 * Each keyword-answer page lives under exactly one subject:
 *   /study-guides/{subject}/{slug}
 *
 * Two families:
 *  - "academic": school/college subjects (biology, economics, …)
 *  - "exam-prep": coherent certification/licensing verticals (FEMA, CITI, ServSafe, …)
 */

export type SubjectFamily = "academic" | "exam-prep";

export type Subject = {
  slug: string;
  label: string;
  /** one-line hub description (also used as meta description seed) */
  blurb: string;
  family: SubjectFamily;
  /** lucide-react icon name */
  icon: string;
};

export const SUBJECTS: Subject[] = [
  // ---- Academic ----
  { slug: "biology", label: "Biology", family: "academic", icon: "Dna",
    blurb: "Cells, genetics, ecology, and the systems of living things — answered with worked explanations and diagrams." },
  { slug: "chemistry", label: "Chemistry", family: "academic", icon: "FlaskConical",
    blurb: "Atoms, bonds, reactions, and the periodic table — with step-by-step reasoning and interactive tools." },
  { slug: "physics", label: "Physics", family: "academic", icon: "Atom",
    blurb: "Forces, energy, motion, and waves — explained with the math worked out and the concept made visual." },
  { slug: "math", label: "Mathematics", family: "academic", icon: "Sigma",
    blurb: "Algebra, geometry, and proofs — solved step by step with interactive graphs and figures." },
  { slug: "statistics-data", label: "Statistics & Data", family: "academic", icon: "BarChart3",
    blurb: "Probability, distributions, and data analysis — with calculators and plotted examples." },
  { slug: "economics", label: "Economics & Personal Finance", family: "academic", icon: "TrendingUp",
    blurb: "Supply and demand, incentives, and money decisions — with graphs and calculators you can run." },
  { slug: "accounting-finance", label: "Accounting & Finance", family: "academic", icon: "Calculator",
    blurb: "Assets, ledgers, interest, and investing — with worked numbers and comparison tables." },
  { slug: "business-management", label: "Business & Management", family: "academic", icon: "Briefcase",
    blurb: "Strategy, operations, and leadership — turned into checklists, frameworks, and clear answers." },
  { slug: "marketing", label: "Marketing", family: "academic", icon: "Megaphone",
    blurb: "The marketing mix, branding, and consumer behavior — with budget tools and real examples." },
  { slug: "psychology", label: "Psychology", family: "academic", icon: "Brain",
    blurb: "Behavior, memory, conditioning, and cognition — explained with clear models and examples." },
  { slug: "sociology", label: "Sociology & Social Studies", family: "academic", icon: "Users",
    blurb: "Society, culture, norms, and social structure — answered with context and comparison." },
  { slug: "government-civics", label: "Government, Law & Civics", family: "academic", icon: "Landmark",
    blurb: "The Constitution, branches, rights, and landmark cases — with decision trees and briefs." },
  { slug: "history", label: "History", family: "academic", icon: "ScrollText",
    blurb: "Wars, revolutions, and turning points — with timelines and cause-and-effect breakdowns." },
  { slug: "geography", label: "Geography", family: "academic", icon: "Globe2",
    blurb: "Regions, climate, and the physical world — with maps and labeled visuals." },
  { slug: "earth-space", label: "Earth & Space Science", family: "academic", icon: "Orbit",
    blurb: "Planets, plate tectonics, weather, and rocks — explained with diagrams and cycles." },
  { slug: "literature-writing", label: "Literature & Writing", family: "academic", icon: "BookOpen",
    blurb: "Themes, literary devices, and strong writing — with method you can reuse on any passage." },
  { slug: "language-vocab", label: "Reading & Vocabulary", family: "academic", icon: "Languages",
    blurb: "Roots, context clues, and central ideas — with word-builders and example banks." },
  { slug: "computer-technology", label: "Computer Science & Technology", family: "academic", icon: "Cpu",
    blurb: "How software, hardware, and networks work — explained plainly with practical examples." },
  { slug: "health-medicine", label: "Health & Medicine", family: "academic", icon: "HeartPulse",
    blurb: "Nutrition, wellness, disease, and the body — with clear comparisons and checklists." },
  { slug: "anatomy-nursing", label: "Anatomy, Physiology & Nursing", family: "academic", icon: "Stethoscope",
    blurb: "Body systems and clinical basics — with labeled diagrams and function tables for NCLEX-style prep." },

  // ---- Exam prep verticals ----
  { slug: "dod-security-training", label: "DoD Security Training", family: "exam-prep", icon: "ShieldAlert",
    blurb: "CUI, classified information, Cyber Awareness, SERE and other DoD mandatory training, answered from the official rules with tools and practice questions." },
  { slug: "military-standards", label: "Military Standards & Basic Training", family: "exam-prep", icon: "Medal",
    blurb: "Fitness tests, body composition, ranks, creeds and boot camp for the US services, checked against the current rules, with calculators and finders." },
  { slug: "veterans-benefits", label: "Veterans Benefits & Transition", family: "exam-prep", icon: "HandHeart",
    blurb: "VA ratings, claims, education and home loan rules read from the regulation, with calculators and date planners." },
  { slug: "fema-ics-nims", label: "FEMA / ICS / NIMS", family: "exam-prep", icon: "Siren",
    blurb: "Incident Command and NIMS answers — with org-chart visuals and the reasoning behind each role." },
  { slug: "first-aid-cpr", label: "First Aid, CPR & EMS", family: "exam-prep", icon: "Cross",
    blurb: "CPR, AED, and first-aid steps — as decision trees and rate/ratio tables, not bare answer keys." },
  { slug: "boating-license", label: "Boating License Prep", family: "exam-prep", icon: "Sailboat",
    blurb: "Boat-Ed style questions — with labeled diagrams and docking/PFD decision tools." },
  { slug: "driving-dmv", label: "Driving & DMV", family: "exam-prep", icon: "Car",
    blurb: "Road signs and driving rules — with scenario quizzes and reaction-distance calculators." },
  { slug: "food-safety", label: "Food Safety (ServSafe)", family: "exam-prep", icon: "UtensilsCrossed",
    blurb: "Safe temperatures, contamination, and sanitation — with lookup tools and checklists." },
  { slug: "osha-safety", label: "OSHA & Workplace Safety", family: "exam-prep", icon: "HardHat",
    blurb: "Hazards, PPE, and controls — with labeled hazard diagrams and prevention checklists." },
  { slug: "transportation-safety", label: "DOT, CDL & Transportation Safety", family: "exam-prep", icon: "Truck",
    blurb: "CDL knowledge tests, hazmat, DOT rules and port access, answered from 49 CFR with practice questions and finders." },
  { slug: "research-ethics-citi", label: "Research Ethics (CITI)", family: "exam-prep", icon: "ShieldCheck",
    blurb: "IRB, consent, and integrity — explained with decision trees and plain-language examples." },
  { slug: "fitness-pe", label: "Fitness & PE", family: "exam-prep", icon: "Dumbbell",
    blurb: "Training principles and health-related fitness — with FITT planners and target-zone tools." },
  { slug: "it-cybersecurity", label: "IT & Cybersecurity", family: "exam-prep", icon: "Lock",
    blurb: "Phishing, passwords, and safe computing — with interactive checkers and clear rules." },
];

export const SUBJECT_BY_SLUG: Record<string, Subject> = Object.fromEntries(
  SUBJECTS.map((s) => [s.slug, s]),
);

export function getSubject(slug: string): Subject | undefined {
  return SUBJECT_BY_SLUG[slug];
}

export const ACADEMIC_SUBJECTS = SUBJECTS.filter((s) => s.family === "academic");
export const EXAM_PREP_SUBJECTS = SUBJECTS.filter((s) => s.family === "exam-prep");
