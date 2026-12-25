/**
 * Every text on the homepage, editable in /admin/homepage -> "Homepage text".
 * Saved as one JSON value in site_settings.homepage_text. Anything not saved
 * there falls back to the defaults below, which are the original copy.
 *
 * Formatting inside a text (see src/components/FormattedText.js):
 *   *word*    -> accent color
 *   **words** -> bold
 *   new line  -> line break
 *
 * Client-safe: no server imports, so the admin editor can use it too.
 */

export const HOMEPAGE_TEXT_KEY = 'homepage_text';

const FORMAT_HINT = '*word* = accent color, **words** = bold, Enter = new line.';

export const HOMEPAGE_TEXT_DEFAULTS = {
  hero: {
    badge: 'AI explanations on every card',
    title: 'Index your memory.\n*Master anything.*',
    subtitle:
      'StudyDex turns any subject into recall you can trust — flashcards, spaced repetition that schedules itself, and a tutor built into every card. Start in under a minute.',
    proof: [{ text: 'Free forever plan' }, { text: 'No credit card' }, { text: '5 study modes' }],
  },
  builtFor: {
    label: "Built for the material you're actually tested on",
  },
  modes: {
    eyebrow: 'Five ways to study',
    title: 'One set. Every way to learn it.',
    description: "Build a set once, then attack it from five angles. Each mode reinforces the last — that's what makes it stick.",
  },
  demo: {
    eyebrow: 'Try it right here',
    title: 'This is StudyDex. Go ahead — flip a card.',
    description:
      'No signup, no download. Flip the card, walk through all three, and tap AI Explain for a memory hook. This is the real component from the app.',
  },
  story: {
    eyebrow: 'Why we built this',
    title: 'We were tired of paying to remember things.',
    body1:
      'Every flashcard app eventually asks you to pay for the one feature that actually works: spaced repetition. The technique is decades old, backed by more research than almost anything else in learning science — and it kept ending up behind a paywall.',
    body2:
      "So StudyDex starts from the opposite premise. The scheduler that moves facts into long-term memory is free. The AI that explains a concept when it doesn't click is one tap away. And the whole thing is fast enough to use every single day — which, it turns out, is the only way any of this works.",
    body3: "That's the entire pitch: study smarter, keep more, pay less.",
  },
  different: {
    eyebrow: 'What makes it different',
    title: 'Not another flashcard clone.',
    description: 'Three deliberate choices that shape everything about how StudyDex works.',
  },
  gallery: {
    eyebrow: 'Product surfaces',
    title: 'A look inside.',
    description: 'Real coded surfaces from the app — study sets, decks, and modes.',
  },
  pricing: {
    eyebrow: 'Pricing',
    title: "Free where it counts. Pro when you're ready.",
    description: 'The study science is free forever. Upgrade only if you want unlimited AI and power-user tools.',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Everything else you might ask.',
  },
  cta: {
    title: 'Start remembering more today.',
    text: 'Create your first set and run it through every mode in the next five minutes. Free forever — no card required.',
  },
};

const headingFields = (extra = []) => [
  { key: 'eyebrow', label: 'Small label above the heading' },
  { key: 'title', label: 'Heading', type: 'textarea', rows: 2, preview: true, hint: FORMAT_HINT },
  ...extra,
];

const description = { key: 'description', label: 'Text under the heading', type: 'textarea', rows: 3 };

export const HOMEPAGE_TEXT_SECTIONS = [
  {
    key: 'hero',
    label: 'Hero',
    description: 'The very top of the homepage: badge, headline, text and the three short points.',
    fields: [
      { key: 'badge', label: 'Badge above the headline' },
      { key: 'title', label: 'Headline (H1)', type: 'textarea', rows: 3, preview: true, hint: `Keep it under ~70 characters. ${FORMAT_HINT}` },
      { key: 'subtitle', label: 'Text under the headline', type: 'textarea', rows: 3, preview: true, hint: FORMAT_HINT },
      {
        key: 'proof',
        label: 'Short points under the form',
        type: 'list',
        itemLabel: 'Point',
        max: 5,
        fields: [{ key: 'text', label: 'Text' }],
      },
    ],
  },
  {
    key: 'builtFor',
    label: 'Subjects band',
    description: 'The strip of subjects under the hero.',
    fields: [{ key: 'label', label: 'Label above the subjects' }],
  },
  { key: 'modes', label: 'Study modes', description: 'The five study modes section.', fields: headingFields([description]) },
  { key: 'demo', label: 'Demo', description: 'The flip-a-card demo.', fields: headingFields([description]) },
  {
    key: 'story',
    label: 'Story',
    description: 'Why StudyDex exists.',
    fields: headingFields([
      { key: 'body1', label: 'First paragraph', type: 'textarea', rows: 4 },
      { key: 'body2', label: 'Second paragraph', type: 'textarea', rows: 4 },
      { key: 'body3', label: 'Closing line', type: 'textarea', rows: 2 },
    ]),
  },
  { key: 'different', label: 'Different', description: 'The three differentiators.', fields: headingFields([description]) },
  { key: 'gallery', label: 'Gallery', description: 'The product surfaces preview.', fields: headingFields([description]) },
  { key: 'pricing', label: 'Pricing', description: 'The heading above the pricing cards. Prices stay in the code.', fields: headingFields([description]) },
  { key: 'faq', label: 'FAQ', description: 'The heading above the questions.', fields: headingFields() },
  {
    key: 'cta',
    label: 'Final call to action',
    description: 'The last section before the footer.',
    fields: [
      { key: 'title', label: 'Heading', type: 'textarea', rows: 2, preview: true, hint: FORMAT_HINT },
      { key: 'text', label: 'Text', type: 'textarea', rows: 3 },
    ],
  },
];

const MAX_TEXT = 5000;
const MAX_ITEMS = 30;

const asText = (v) => (typeof v === 'string' ? v.slice(0, MAX_TEXT) : null);

function resolveList(saved, defaults) {
  if (!Array.isArray(saved)) return defaults.map((item) => ({ ...item }));
  const keys = Object.keys(defaults[0] || {});
  return saved
    .filter((item) => item && typeof item === 'object')
    .slice(0, MAX_ITEMS)
    .map((item) => Object.fromEntries(keys.map((k) => [k, asText(item[k]) ?? ''])));
}

/**
 * Saved texts on top of the defaults. A saved string is used as-is, even when
 * empty (that hides the element). A missing one falls back to the default.
 */
/** @returns {typeof HOMEPAGE_TEXT_DEFAULTS} */
export function resolveHomepageText(saved) {
  const src = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  const out = {};
  for (const [section, defaults] of Object.entries(HOMEPAGE_TEXT_DEFAULTS)) {
    const s = src[section] && typeof src[section] === 'object' ? src[section] : {};
    const merged = {};
    for (const [key, def] of Object.entries(defaults)) {
      if (Array.isArray(def)) merged[key] = resolveList(s[key], def);
      else if (typeof def === 'boolean') merged[key] = typeof s[key] === 'boolean' ? s[key] : def;
      else merged[key] = asText(s[key]) ?? def;
    }
    out[section] = merged;
  }
  return out;
}

/** The homepage texts from the site_settings map (see getSiteContent). */
/** @returns {typeof HOMEPAGE_TEXT_DEFAULTS} */
export function homepageTextFromSettings(settings = {}) {
  let saved = {};
  try {
    const raw = settings?.[HOMEPAGE_TEXT_KEY];
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = {};
  }
  return resolveHomepageText(saved);
}
