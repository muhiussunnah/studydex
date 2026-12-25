# StudyDex page enhancement brief (non-core pages, December 2026)

Site: https://studydex.io: answer-first study guides for US federal, DoD, healthcare-compliance, FEMA, OSHA,
food-safety, CPR/first-aid and research-ethics training, plus a few school subjects that already get traffic.
Traffic comes from Bing. Google has indexed only 1 page, so every page must be clearly better than
Quizlet/Brainly/CourseHero: correct, sourced, specific and useful.

You are enhancing EXISTING pages in place. The URL stays exactly the same. The 62 core pages already meet a higher
standard (`tools/rewrite/REWRITE-BRIEF.md`); this brief is for the rest.

## Audit findings for these pages (why you are doing this)

Almost every page is about 450 words, has one or two H2s, no table, no Sources section, no figure and at most one
internal link. In the core rewrite, about half of the old exam answers turned out wrong or out of date, so assume
these answers may be wrong too until you have checked them.

## Hard rules

- Edit only the .md files in your list, `public/guides/<slug>/` (new folder per page) and `tools/graphics/<slug>/`.
  Never edit any other file. No npm, no git, no deploy. Other agents are editing other pages at the same time.
- Keep `slug`, `subject`, `publishAt` and `volume` exactly as they are. Set `updated: "2026-12-15"`.
- Read the current file first. Keep whatever is correct and useful (good widget data, good FAQ), fix anything wrong.
- **The exam answer must be right.** Verify it against official or authoritative sources (list below). If the current
  answer is wrong or out of date, fix it and report it. If the question exists in more than one version (different
  option sets or a rule that changed, e.g. AHA 2020 vs 2025 guidelines, FDA Food Code 2017 vs 2022), cover the
  versions in a table.
- Never invent anything: no people, authors, interviews, tests, statistics or "we tried". No first-person experience.
  If you cannot verify a fact, leave it out.
- Don't copy Quizlet/Brainly/CourseHero/ServSafe text. Quote any source with at most one short phrase.
- Plain, confident sentences. Second person where natural. No filler ("in today's world", "delve",
  "it's important to note", "plays a crucial role", "in conclusion"), no em-dash chains.
- No alcohol, tobacco, gambling or pork content beyond a neutral safety fact the answer needs.

## Frontmatter

```yaml
---
title: "..."            # the H1. Keep the searcher's question wording (it is the keyword). You may tidy it.
slug: "..."             # unchanged
subject: "..."          # unchanged
volume: 1234            # unchanged
answer: "..."           # 40-70 words. Starts with the correct answer in plain words. Feeds the Quick answer box.
updated: "2026-12-15"
metaTitle: "..."        # see Meta rules
metaDescription: "..."  # see Meta rules
publishAt: "..."        # unchanged
products: ["key1", "key2"]   # optional: 1-3 keys from your allowed list, only if genuinely useful for this topic
figures:
  diagram: {alt: "...", caption: "...", width: 1600, height: 900}
widget:                 # keep the existing widget if its data is correct; fix wrong data; you may switch type
  type: "practice-quiz" | "comparison-table" | "step-flow" | "timeline" | "stat-slider"
  props: {...}          # read the props type in src/components/study-guides/widgets/<type>.tsx
faq:                    # 4-6 real follow-up questions, answers 35-70 words each
  - q: "..."
    a: "..."
---
```

YAML: quote every string with double quotes and escape inner double quotes (\"). Flow-style objects/arrays for props.
The file must parse with gray-matter (js-yaml).

## Meta rules

- **metaTitle**: 40-60 characters (up to 70 only when the exact question needs it). Do NOT add "| StudyDex".
  Put the exact question wording first; add the answer when it fits. No year, no clickbait, no all caps.
  If the current metaTitle already does this well, keep it.
- **metaDescription**: 130-155 characters. Starts with the direct answer, contains the keyword, ends with what the
  page adds (for example "with a version table" or "plus a practice question"), only if true.

## Body

- 900-1,300 words (more only if the topic truly needs it). Markdown. No H1 in the body.
  4-6 H2s phrased as the questions people search.
- First H2 answers the exam question: the correct answer in **bold**, then why the common wrong options are wrong.
- Each section opens with a 40-80 word direct answer, then detail.
- At least one markdown table built from your sources (version table, comparison, checklist with the rule behind each
  item, numbers, limits, timelines). Name the governing document and section where one exists
  (for example 29 CFR 1926.1053(a)(1), FDA Food Code 2022 §3-501.16, 45 CFR 46.111, NIMS 3rd ed. p. 24,
  AHA 2025 Guidelines Part 7).
- Put `{{figure:diagram}}` on its own line right after the first paragraph of the 2nd H2.
- Product markers are optional: at most 2 `{{product:KEY}}`, each on its own line right after a sentence that explains
  why that item matters there, and only keys from your allowed list. Never claim a product is approved, compliant or
  required unless an official source says so for that exact product.
- Last H2: `## Sources`: markdown links to the official/authoritative documents you used, then the line
  `Last checked: December 15, 2026.`

## Internal links (2-4 per page, descriptive anchors, inside sentences)

- Link once to the subject hub `/study-guides/<subject>`.
- Link to 1-3 related pages in the same subject (or a closely related subject). Every target must be a real file:
  `src/content/study-guides/<subject>/<slug>.md`. Check with ls before linking. Never link to a URL in
  `src/config/gone-paths.json` (removed pages).

## Figure (one diagram per page)

Tools: `F:\ubersuggest\graphics-tools\` — read README.md first. Brand key: `studydex` (flat colours, no gradients).
Run Python with `python -I`. Look at one existing spec for the house style, e.g.
`tools/graphics/which-of-the-following-is-true-of-spillage/diagram.json`.

- `diagram.py` -> 1600x900 diagram of the answer logic (steps, comparison, decision path, version table, numbers).
- Every number and label must come from your sources. Put the spec and PNG in `tools/graphics/<slug>/`.
- Render, then OPEN the PNG with the Read tool and fix clipped, overlapping or crowded text.
- Convert the final PNG to WebP (Pillow, quality 88) at `public/guides/<slug>/diagram.webp`.

## Sources (official or authoritative only; never quiz/flashcard sites)

- FEMA/ICS/NIMS: training.fema.gov (EMI IS course pages), fema.gov (NIMS 3rd ed. 2017, NRF, Community Lifelines),
  ready.gov.
- OSHA: osha.gov, ecfr.gov (29 CFR 1910 / 1926), cdc.gov/niosh.
- Food safety: fda.gov (Food Code 2022 and its Annex), fsis.usda.gov, cdc.gov, foodsafety.gov.
- First aid/CPR/EMS: cpr.heart.org (AHA 2025 Guidelines; check what changed from 2020), redcross.org, ems.gov,
  nremt.org, ilcor.org.
- Research ethics: hhs.gov/ohrp, ecfr.gov (45 CFR 46, 21 CFR 50/54/56/312, 42 CFR 50 subpart F, 34 CFR 99 FERPA),
  the Belmont Report, grants.nih.gov, ori.hhs.gov, ich.org (E6(R3)), fda.gov, studentprivacy.ed.gov.
- Health/anatomy/nursing: medlineplus.gov, ncbi.nlm.nih.gov (StatPearls/Bookshelf), openstax.org (Anatomy &
  Physiology 2e), cms.gov, hhs.gov, cdc.gov.
- Finance/business/economics/marketing: consumerfinance.gov, investor.gov, federalreserve.gov, irs.gov, bls.gov,
  ftc.gov, sba.gov, openstax.org (Principles of Economics/Accounting/Marketing/Management).
- Government/history/literature/language: archives.gov, constitution.congress.gov, supremecourt.gov, loc.gov,
  history.state.gov, uscis.gov, britannica.com, merriam-webster.com, gutenberg.org (primary texts).
- Biology/physics/math/psychology/sociology/fitness/computer: openstax.org, genome.gov, nih.gov, health.gov
  (Physical Activity Guidelines 2nd ed.), cdc.gov, csrc.nist.gov, nist.gov, learn.microsoft.com.
- Driving/boating: the state DMV handbook named by the question, nhtsa.gov, nsc.org, uscgboating.org.

Some .gov and .mil PDFs return 403 to automated fetches; then use another official copy or a search snippet from the
official domain, and say which facts rest on snippets in your report. Never fill a gap from memory.

## Before you finish

Run `node tools/validate_guides.mjs --only <subject/slug,subject/slug,...>` for your pages and fix every problem
until it prints 0 problems.

## Report back (short)

For each page: path, word count, whether the answer changed (old -> new) or a fact was corrected, main sources,
anything unverified. Then the list of webp files.
