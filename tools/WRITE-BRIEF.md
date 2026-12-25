# StudyDex article brief (Dec 2026, DoD security training cluster)

Site: https://studydex.io — answer-first study guides for US workplace and certification training.
Its real audience (Bing data, 283k impressions/3 months) is US federal, DoD, VA and contractor staff doing
mandatory annual training: CUI, information security, SERE, HIPAA, travel card, cyber awareness.
Google has indexed only 1 page so far, so every new page must be clearly better than Quizlet/Brainly/CourseHero:
correct, sourced, specific, with something the reader cannot get elsewhere (non-commodity).

## Where files go (Next.js repo F:\ubersuggest\studydex)

- Article: `src/content/study-guides/dod-security-training/<slug>.md` (subject folder is new; create it).
- Graphics: `public/guides/<slug>/diagram.webp` and `public/guides/<slug>/infographic.webp`.
- Graphic specs + PNGs you render: `tools/graphics/<slug>/` (not served).
- Do NOT edit any other file in the repo, do not run npm/git, do not deploy anything.

## Markdown file format

```yaml
---
title: "..."                 # the H1, phrased like the searcher's question or "X vs Y" (no year)
slug: "<slug>"               # given below; must match the file name
subject: "dod-security-training"
volume: 14800                # main keyword monthly US volume
answer: "..."                # 40-70 word direct answer (BLUF). Shown in the Quick answer box and used as schema answer.
updated: "2026-12-15"
publishAt: "2026-12-15T00:00:00.000Z"
metaTitle: "... | StudyDex"  # <= 60 chars before " | StudyDex"
metaDescription: "..."       # 140-155 chars, contains the main keyword and the answer
products: ["key1", "key2", "key3"]   # 3-5 product keys for the right-hand rail, best first
figures:
  diagram: {alt: "...", caption: "...", width: 1600, height: 900}
  infographic: {alt: "...", caption: "...", width: 1200, height: <real height>}
widget:                      # see your page's section
  type: "..."
  placement: "top"           # optional: render right after the Quick answer instead of at the end
  props: {...}
faq:                         # 5-7 real follow-up questions (People Also Ask style), answers 35-70 words
  - q: "..."
    a: "..."
---
```

Body = markdown (GFM tables allowed, inline HTML allowed sparingly). Rules:

- H2s (`##`) phrased as the questions people search. 5-8 H2s. No H1 in the body.
- Every section opens with a 40-80 word direct answer sentence block, then detail. Declarative sentences.
- Name real entities and numbers: Executive Order 13556 (Nov 4, 2010), 32 CFR Part 2002 (Sept 14, 2016),
  DoDI 5200.48 (March 6, 2020), ISOO / National Archives (NARA) CUI Registry, CUI Marking Handbook,
  NIST SP 800-171, DFARS 252.204-7012, CDSE, DCSA, Under Secretary of Defense for Intelligence and Security (USD(I&S)).
  Verify every fact you state against the official source (WebFetch archives.gov/cui, ecfr.gov 32 CFR 2002,
  esd.whs.mil DoDI 5200.48 PDF, dodcui.mil, cdse.edu). If you cannot verify a fact, leave it out.
- At least one table. A "Sources" H2 at the end of the body (before FAQ is rendered) listing the official documents
  you used as markdown links, with the line "Last checked: December 15, 2026."
- Exam-question pages must state the exam-correct answer in bold in the first section and explain why each
  wrong option is wrong.
- Internal links (2-4, natural anchors) to these live StudyDex pages where relevant:
  - /study-guides/government-civics/who-is-responsible-for-applying-cui-markings-and-dissemination
  - /study-guides/it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures
  - /study-guides/government-civics/what-coversheet-is-attached-to-help-protect-a-secret-document
  - /study-guides/it-cybersecurity/which-of-the-following-is-true-of-spillage
  - /study-guides/it-cybersecurity/when-opening-and-closing-a-security-container-complete-the
  - /study-guides/it-cybersecurity/which-of-the-following-is-true-of-transmitting-sensitive
  And to the two sibling pages being written today (they go live together):
  - /study-guides/dod-security-training/cui-basic-vs-cui-specified
  - /study-guides/dod-security-training/what-dod-instruction-implements-the-dod-cui-program
  - /study-guides/dod-security-training/steps-in-derivative-classification
- Length: 1,400-2,000 words of body. No filler, no "in today's world", no "delve", no em-dash overuse.
- Voice: plain, confident, second person where natural. Byline is the StudyDex editorial team; never invent a
  person, a test, an interview or "we tried". No first-person experience claims.
- Never copy Quizlet/Brainly/CourseHero text. Don't quote any source more than one short phrase.

## Amazon product boxes (the site earns from Amazon; be relevant, not spammy)

Put 2-3 product markers in context, each on its own line, right after a sentence that explains why the item
matters for that section (e.g. destroying CUI -> shredder; working with CUI at home or on travel -> privacy
screen; CAC login at home -> CAC reader). Marker: `{{product:KEY}}`. Allowed keys:

| key | product |
|---|---|
| cac-reader | USB CAC/PIV smart card reader (SCR3310v2) |
| cac-reader-usbc | USB-C CAC reader (ZOWEETEK) |
| cross-cut-shredder | Amazon Basics 8-sheet cross-cut shredder, P-4 security level |
| micro-cut-shredder | Aurora 12-sheet micro-cut shredder (P-4) |
| privacy-screen | laptop privacy screen filter |
| webcam-cover | laptop webcam cover slide |
| fireproof-box | fireproof, lockable document box |

Do not claim a product is "approved", "NSA-listed", "compliant" or "required" for CUI unless an official source
says so for that exact product. Say what the policy requires (for example "unreadable, indecipherable and
irrecoverable" destruction under 32 CFR 2002.14(f)) and that the reader must follow their agency's approved
method; the product is a home/office example, not an authorization.

## Figures (both required)

Graphics tools: `F:\ubersuggest\graphics-tools\` — read README.md first. Brand key: `studydex`
(flat colours already configured; no gradients). Run with `python -I`.

1. `diagram.py` -> 1600x900 data diagram placed after the 2nd H2: put `{{figure:diagram}}` on its own line there.
2. `infographic_pro.py` -> tall 1200 px infographic placed right before the Sources H2: `{{figure:infographic}}`.
   It must tell the page's story and show at least one thing the diagram does not.
Every number and label must come from your sources. Render, then OPEN the PNG with the Read tool (crop tall ones
into parts with Pillow first) and fix clipped/crowded text. Convert the final PNGs to WebP (Pillow, quality 88)
into `public/guides/<slug>/diagram.webp` and `.../infographic.webp`, and put the real pixel sizes in `figures`.

## What to report back

Paths of the .md file and both .webp files, the word count, the list of sources fetched, and anything you could
not verify. Keep the report short.
