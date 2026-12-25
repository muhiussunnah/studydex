# StudyDex core page rewrite brief (December 2026)

Site: https://studydex.io: answer-first study guides for US federal, DoD, VA and contractor mandatory training.
Its traffic comes from Bing (283k impressions/3 months); its readers are federal and DoD staff on government computers.
Google has indexed only 1 page, so every core page must be clearly better than Quizlet/Brainly/CourseHero:
correct, sourced, specific, with something the reader cannot get elsewhere (non-commodity).

You are rewriting EXISTING pages in place. The URL stays exactly the same.

## Hard rules

- Edit only: the .md files in your list, `public/guides/<slug>/` (new folder per page), `tools/graphics/<slug>/`.
  Never edit any other file. No npm, no git, no deploy.
- Keep `slug`, `subject` and `publishAt` exactly as they are. Set `updated: "2026-12-15"`. Keep `volume` as it is.
- Read the current file first (and, for a merged page, the extra file named in your task). Keep whatever is correct and
  useful, fix anything wrong, then rewrite the page to the standard below.
- **The exam answer must be right.** Verify it against official sources. If the current answer is wrong or out of date,
  fix it and say so in your report. If an exam question exists in more than one version (different option sets),
  cover each version in a table, like the reference page below does.
- Never invent anything: no people, authors, interviews, tests, statistics or "we tried". No first-person experience.
  If you cannot verify a fact, leave it out.
- Don't copy Quizlet/Brainly/CourseHero text. Quote any source with at most one short phrase.
- Plain, confident, declarative sentences. Second person where natural. No filler ("in today's world", "delve",
  "it's important to note"), no em-dash chains.

Reference page that already meets the standard (read it first):
`src/content/study-guides/dod-security-training/steps-in-derivative-classification.md`
and its graphic specs in `tools/graphics/steps-in-derivative-classification/`.

## Frontmatter

```yaml
---
title: "..."            # the H1. Keep the searcher's question wording (it is the keyword). You may tidy it.
slug: "..."             # unchanged
subject: "..."          # unchanged
volume: 1234            # unchanged
answer: "..."           # 40-70 words. Starts with the exam-correct answer in plain words. Feeds the Quick answer box and schema.
updated: "2026-12-15"
publishAt: "..."        # unchanged
metaTitle: "..."        # see Meta rules
metaDescription: "..."  # see Meta rules
products: ["key1", "key2", "key3"]   # 3-4 keys from your allowed list, most relevant first
figures:
  diagram: {alt: "...", caption: "...", width: 1600, height: 900}
  infographic: {alt: "...", caption: "...", width: 1200, height: <real height>}
widget:
  type: "practice-quiz" | "comparison-table" | "step-flow" | "timeline"
  placement: "top"      # optional: show it right under the Quick answer (good for practice-quiz)
  props: {...}          # read the widget's props type in src/components/study-guides/widgets/<type>.tsx
faq:                    # 5-7 real follow-up questions (People Also Ask style), answers 35-70 words each
  - q: "..."
    a: "..."
---
```

YAML: quote every string with double quotes and escape inner double quotes (\"). Flow-style objects/arrays for props,
like the reference page. The file must parse with gray-matter (js-yaml).

## Meta rules (the most important lines on the page for clicks)

- **metaTitle**: 40-60 characters. Do NOT add "| StudyDex" (the site adds it when it fits).
  Put the exact question wording (the keyword) first; add the answer when it fits, e.g.
  `Cover Sheet for a Secret Document: SF 704 (Red)` or `Which Is True of Spillage? (Cyber Awareness Answer)`.
  No year, no clickbait ("ultimate", "shocking"), no all caps.
- **metaDescription**: 130-155 characters. Starts with the direct answer, contains the main keyword, ends with what
  the page adds (for example "plus why the other options are wrong" or "with a practice question"), only if true.

## Body

- 1,000-1,600 words. Markdown. No H1 in the body. 5-7 H2s phrased as the questions people search.
- First H2 answers the exam question: the correct option in **bold**, then why each wrong option is wrong.
- Each section opens with a 40-80 word direct answer block, then detail.
- At least one markdown table built from your sources (a version table, a comparison, a checklist with the rule
  behind each item, deadlines, form numbers...). Name real entities and numbers: the governing document and section
  (for example DoDM 5200.01 Vol. 3, 32 CFR 2001.43, E.O. 13526, DoDI 8170.01, 45 CFR 164.528, VA Directive 6066).
- Put `{{figure:diagram}}` on its own line right after the 2nd H2's first paragraph, and `{{figure:infographic}}`
  on its own line right before the Sources H2.
- 1-3 product markers `{{product:KEY}}`, each on its own line right after a sentence explaining why that item matters
  in that section. Don't claim a product is approved, compliant or required unless an official source says so for
  that exact product; say what the rule requires and that the reader follows their agency's approved method.
- Last H2: `## Sources`: markdown links to the official documents you used, then the line
  `Last checked: December 15, 2026.`

## Internal links (3-5 per page, descriptive anchors, inside sentences)

- DoD/federal pages: link to the hub `/study-guides/dod-security-training` once, and to 2-4 related pages from the
  core list below or the three hub pages:
  `/study-guides/dod-security-training/cui-basic-vs-cui-specified`,
  `/study-guides/dod-security-training/what-dod-instruction-implements-the-dod-cui-program`,
  `/study-guides/dod-security-training/steps-in-derivative-classification`.
- HIPAA/VA pages: link to 3-4 related HIPAA/VA pages from the core list.
- Every link target must be a real file: `src/content/study-guides/<subject>/<slug>.md`. Check before linking.
- Core list (all being rewritten now): `tools/rewrite/core-groups.json` (URLs are `/study-guides/<entry>`).

## Figures (both required for every page)

Tools: `F:\ubersuggest\graphics-tools\` — read README.md first. Brand key: `studydex` (flat colours, no gradients).
Run Python with `python -I`.

1. `diagram.py` -> 1600x900 diagram of the answer logic (steps, comparison, version table, decision path).
2. `infographic_pro.py` -> tall 1200 px infographic that shows at least one thing the diagram does not
   (the rule, the numbers, the forms, the checklist).

Every number and label must come from your sources. Put specs and PNGs in `tools/graphics/<slug>/`. Render, then OPEN
each PNG with the Read tool (crop tall ones into parts with Pillow first) and fix clipped, overlapping or crowded text.
Convert the final PNGs to WebP (Pillow, quality 88) at `public/guides/<slug>/diagram.webp` and
`public/guides/<slug>/infographic.webp`, and put the real pixel sizes in `figures`.

## Sources

Use official sources: ecfr.gov, federalregister.gov, archives.gov (ISOO, CUI Registry), esd.whs.mil (DoD issuances),
cdse.edu, dcsa.mil, public.cyber.mil, dodig.mil, gsa.gov, travel.dod.mil (JTR, DTS), hhs.gov (HIPAA), va.gov,
cms.gov, opm.gov, dfas.mil, gao.gov, armypubs.army.mil, navy.mil / mynavyhr.navy.mil, jcs.mil, state.gov (CTIP).
Some .mil and cdse.edu PDFs return 403 to automated fetches; then use another official copy (ecfr.gov, a DoD IG or GAO
report quoting it, an official mirror) or a search result snippet from the official domain, and say which facts rest
on snippets in your report. Never fill a gap from memory.

## Report back (short)

For each page: path, word count, whether the exam answer changed (old -> new), sources used, anything unverified.
Then the list of webp files.
