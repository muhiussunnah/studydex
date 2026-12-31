# StudyDex gem batch brief (pages 1-30: `batch.json`, 31-60: `batch2.json`, 61-90: `batch3.json`, 91-190: `batch4.json`)

You write NEW pages for https://studydex.io, answer-first study guides for US mandatory training (DoD, federal, FEMA, workplace) and, from page 61, for military standards and basic training.
The readers are employees, service members and contractors who have a course question or a rule to follow at work.
Bing sends the traffic today; Google has indexed one page, so every page must be clearly better than what ranks now.

Your page specs (keyword, angle, tool, products, links, publish time) are in your batch file: `tools/gems/batch4.json` for pages 91-190 (`batch3.json` for pages 61-90). "The batch file" below means that file. It is large: read only the entries named in your task, with a short script. For batch 4 read the section "Batch 4" at the end of this brief too.

Read first, in this order:
1. `tools/rewrite/REWRITE-BRIEF.md`: frontmatter, meta rules, body rules, figures, sources. It applies here except where this file differs.
2. `src/content/study-guides/dod-security-training/what-is-opsec.md`: a finished gem page. Match its depth and structure.
3. `F:\ubersuggest\graphics-tools\README.md`: how to make the two figures (brand key `studydex`, flat colours, no gradients).
4. Only if your page has a calculator: `tools/gems/CALCULATORS.md`, the props of `score-calculator`, `formula-calculator` and `time-converter`.

## What differs from the rewrite brief

- These are NEW files: `src/content/study-guides/<subject>/<slug>.md`. Use `slug`, `subject`, `volume` and `publishAt` exactly as given in the batch file.
- `updated` is the date part of `publishAt`. Write "Last checked: January 1, 2027." (or the day you really checked) under Sources.
- Length: 1,200-1,900 words. Fewer is fine when the topic is small. Never pad.
- Write files only in: your .md files, `public/guides/<slug>/`, `tools/graphics/<slug>/`. No other file, no npm install, no git, no build, no deploy, no publishing anywhere.
- The keyword family in the batch file tells you what people type. The H1 and metaTitle carry the main keyword; the variants belong in H2s and FAQs only where they are real, different questions.

## The answer has to be right

- Most pages answer a real course question. Find the option set that is in circulation, then verify the correct option against the official rule, not against the study site. If two versions exist, show both in a table.
- My notes in the batch file are starting points, not verified facts. "Secondary" means a news report or third-party page said it, "remembered" means nobody has read it in a source yet. Check every one. If a note is wrong, follow the source and tell me.
- Rules change. Look for the current version (2025-2026 executive orders, reissued DoD instructions, new forms, renamed offices) and say what is current. If you cannot confirm that something is still in force, say so on the page or leave it out.
- Never invent anything: people, tests, interviews, statistics, form numbers, quotes. No first-person experience.
- These pages help people understand the rule behind their training. Use only public information. Do not reproduce a whole test bank, and never publish or link to classified, CUI or leaked material.
- Quote any source with at most one short phrase; everything else in your own words.

## The non-commodity element (required)

Each page has one interactive tool in `widget`, `placement: "top"`, built from your own reading of the sources. The batch file names the type and the idea. Props go in the frontmatter as flow-style JSON on one line.

| type | props |
|---|---|
| `lookup-finder` | `{title, prompt, placeholder, options:[{label, badge, tone:"yes"\|"no"\|"maybe", summary, fields:[{label,value}], url, urlLabel}], footnote}` |
| `checklist-sorter` | `{title, prompt, groups:[{id,label,description}], items:[{label, group, why, action}], resultLabel, emptyText, footnote}`. Note: `action` is shown after the words "Do instead:" |
| `decision-path` | `{title, prompt, start:"q1", questions:{q1:{question, help, options:[{label, next}]}}, results:{r1:{badge, tone, title, summary, steps:[], url, urlLabel}}, footnote}`. `next` is a question id or a result id |
| `date-planner` | `{title, prompt, caseLabel, dateLabel, cases:[{label, dateLabel, rows:[{label, years, months, days, note}]}], footnote}`. Offsets are whole numbers; negative counts back |
| `fill-builder` | `{title, prompt, fields:[{id, label, help, placeholder, options:[{label,text}]}], output:["Line 1: {id}"], resultLabel, warning, footnote}`. No `options` means a text box. Gives finished text to copy |
| `quiz-set` | `{title, prompt, questions:[{q, options:[], answer:<index>, why, topic}], footnote}`. 8-12 questions, each `why` names the rule. Vary the position of the correct option |
| `score-calculator` | Events with score tables by sex and age, minimums and a total. Props: `tools/gems/CALCULATORS.md` |
| `formula-calculator` | Number inputs, a formula or a table, and result bands. Props: `tools/gems/CALCULATORS.md` |
| `time-converter` | 12-hour and 24-hour time with zone letters. Props: `tools/gems/CALCULATORS.md` |
| `order-sorter` | Tick what you have, get it back in the official order (ribbon rack, order of draw). Props: `tools/gems/CALCULATORS.md` |
| `va-ratings`, `zulu-clock`, `password-check`, `signal-flags` | One page each. Props: `tools/gems/CALCULATORS.md` |

Rules for the tool:
- Every result carries a real source (link or citation) and says something the body does not simply repeat.
- 12-25 options for a finder (more only when the set is complete by nature, such as all 27 Marine ranks), 10-16 items for a sorter, 2-4 questions deep for a decision path.
- The `caption` says what the tool was built from. The page must still answer the question fully for a reader who never touches the tool.
- Calculators: every number in a table or formula comes from the official document or a copy you compared with it. Never interpolate, round or guess a missing row; leave the event or age group out and say so on the page. Name the document and its date in the `caption`. Test at least 10 inputs by hand against the source, including the lowest pass, one step below it and the maximum.
- If the idea in the batch file does not work with the facts you find, use a better one of these types and tell me why.

Also include at least one table in the body that you compiled yourself from several sources (not copied from one page).

## Military standards pages (subject `military-standards`)

- Most of these rules changed in 2026. Put the rule in force and its date in the first paragraph, then say in one sentence what it replaced. Never show an old table without the label "no longer in force" and the date it ended.
- Something may change again between writing and publishing. Mark such sentences in your report, with what to re-check and where.
- Body composition and fitness pages: state the rule neutrally. No diet or weight-loss advice, no tips to beat a measurement (water, wraps, last-minute tricks), no judgment about bodies. Send people to their unit fitness leader or medical staff.
- StudyDex is not a government site. A calculator gives an estimate for practice; the record score is the one the unit writes down. Say this once, in the tool footnote.
- Many .mil hosts, osha.gov, dfas.mil and parts of nyc.gov and bls.gov refuse automated reading (403). Do not work around it: use army.mil, ecfr.gov, law.cornell.edu, uscode.house.gov, content.govdelivery.com (Coast Guard messages), dvidshub.net, everycrsreport.com or a news report, link the official page for the reader, and list in your report what you could not open.
- No emblems, seals or insignia artwork copied from the services in your figures. Describe insignia in words or draw simple shapes of your own.

## Products

3-4 keys from the `products` list in the batch file in frontmatter, 1-3 of them as `{{product:KEY}}` markers in the body where the item really helps. Never say a product is approved, required or compliant, and never that it raises a score.

## Links

- Link once to the hub given in the batch file and to 2-4 of the `links` listed there, with descriptive anchors inside sentences.
- Every page in `links` is live before yours; all of pages 1-60 are live before page 61.
- `links_after` in the batch file lists pages of this same batch that are published before yours. You may link to them even if the file does not exist yet. Never link to a page of this batch that is not in `links_after`: it would be a dead link until it goes live.

## Before you finish

Run this and fix every problem it reports for your pages:
`node tools/validate_guides.mjs --only <subject/slug>,<subject/slug>`
(A "broken internal link" to a page in your `links_after` list is fine: another writer is making it.)
Open each finished figure with the Read tool and look for clipped, overlapping or tiny text.

## Report back (short, this is for the editor)

Per page: file path, word count, the exact answer given, sources that could not be opened (facts resting on search snippets), any note of mine that was wrong, anything you were unsure about. No summary of the content.

## Batch 4 (pages 91-190, February 10 to March 31, 2027)

**The specs.** `angle`, `tool.idea` and `notes_to_verify` were written by keyword researchers from results pages and quick searches. Nobody has opened the regulations yet: treat every rule, number and date in them as unverified. `tool.type` is a suggestion; "writer's choice" means you pick the type that helps the reader most. `second_research` is a second researcher's view of the same page. `products` replaces the list a page would get by default; use 3-4 of these keys.

**Links.** There is no fixed link list. `tools/gems/guide-index.txt` lists every guide with its opening date. Link once to `hub` and to 2-4 guides that open BEFORE your page and that the reader would really want next, inside sentences with descriptive anchors. Pages marked "(batch 4)" may not be written yet: you may link to one that opens before yours (`cluster_siblings_live_before` lists the likely ones). Never link to a page that opens later.

**One intent per page.** `nearest_existing` and the topical map say where the neighbours stop. Read the neighbour before you write, link to it, and do not repeat its table or tool.

**Dates.** These pages open two to three months after you write them. Prefer the rule to the news. Put amounts that change every year (pay, VA rates, per diem, penalties) in one place with the year and the source, so an editor can replace them. If the 2027 table is official on the day you check, use it; if not, use 2026, say so on the page and list it in your report. Never print a proposed rule as law.

**Topics this site never touches**: pork, alcohol, tobacco, adult content, gambling. Leave out examples, table rows, quiz questions and products about them (a food temperature table simply has no pork row; a CDL quiz has no question on drinking). If a rule cannot be explained honestly without one of them, name it in half a sentence with a link to the official page.

**Quizzes** (CDL, hazmat, food handler, GCP): your own questions, written from the public manual or regulation, each with the citation behind the answer. Never copy a real test, a commercial question bank or a paid standard. Say on the page that these are practice questions and not the official test.

**First aid, EMS, nursing pages**: training content only. Follow the current AHA, Red Cross, NHTSA, CDC or CMS source, say "call 911" where the course says so, no diagnosis, dosing or treatment plans. Score tools are for learning; the record is made by trained staff on the facility's form. Some scales are copyrighted (check the owner's terms): explain the scale in your own words, credit the owner and link to it; do not reproduce a protected form.

**Veterans pages**: read 38 CFR on ecfr.gov or law.cornell.edu, quote no more than a phrase, state the effective date of the diagnostic code. General information, not legal or medical advice; say once that an accredited representative helps for free. No firm or paid service is recommended.

**Legal pages** (court-martial, Article 15, AWOL, Good Samaritan law): the statute and the Manual for Courts-Martial in force, neutral tone, and one line on where to get counsel (Trial Defense Service or the service's equivalent). A 50-state table is only as good as its weakest row: open each state's statute or an official or university copy, and leave out a state you could not confirm, saying so.

**Awards and uniform pages**: the service regulation in force (AR 600-8-22, DA PAM 670-1, SECNAV M-1650.1, MCO 1020.34, DAFMAN 36-2806 and later messages). Ribbon colours in `swatches` are simple stripes, not artwork. No commercial ribbon seller as a source for a rule.

**Pay calculators**: every cell from the official table. Load tables with a script, never by hand, and test at least ten people against the source.

**Batch 4 validation.** `node tools/validate_guides.mjs --only <your pages>` reports a "broken internal link" for a batch 4 page that is not written yet: that is fine if it opens before yours. Everything else must be fixed.
