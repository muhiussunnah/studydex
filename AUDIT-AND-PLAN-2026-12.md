# StudyDex: technical audit and growth plan (December 2026)

Written 2026-12-15. Data comes from Google Search Console, Bing Webmaster Tools, the StudyDex admin (Indexing Report, GA4 card), Ubersuggest, live curl checks of studydex.io and the source code in this repo. The audit follows the technical-seo playbooks in `F:\ubersuggest\SEO-Skills-Pack By Rashed Hasan Akash` ("Technical SEO Audit in 8 Steps", "Crawled/Discovered - currently not indexed", "Not showing up in Google"). The topical map is in [TOPICAL_MAP.md](TOPICAL_MAP.md).

---

## 1. Where the site stands

| Metric | Value | Source |
|---|---|---|
| Visitors, last 30 days | 1,649, mostly US | Admin GA4 card |
| Bing, last 3 months | 4.2K clicks, 283.7K impressions, CTR 1.49%, 1,274 queries | Bing Webmaster Tools |
| Bing index | 815 of 818 sitemap URLs | Admin Indexing Report |
| Google index | **1 page indexed**, 940 not indexed | GSC Page indexing |
| Google not-indexed breakdown | Discovered, not indexed 510 · Crawled, not indexed 399 · Alternate canonical 29 · Redirect 2 | GSC |
| Google performance since ~Oct 31 | 2 clicks, 119 impressions (brand and "studystack" queries) | GSC |
| Google crawl, 90 days | 430 requests, 97% HTTP 200, host status "no problems", avg response 131 ms, HTML only 22%, purpose 99% refresh / 1% discovery | GSC Crawl stats |
| Manual actions / security issues | None | GSC |
| Authority | DA 1, 0 backlinks, 9 ranking keywords | Ubersuggest |
| Content | 781 markdown guides in 27+ subjects; median 447 words (min 347, max 2,424); 55 under 400 words | repo |
| Sitemap | 818 URLs, every guide with the same lastmod (2026-07-16) | /sitemap.xml |

**Diagnosis in one line:** Google is not blocked. It crawls the site, gets 200s, and then decides the pages are not worth indexing. That is a quality and trust judgment on a new domain, not a technical fault. Bing indexes nearly everything and sends all the traffic.

---

## 2. Why Google indexes 1 page and Bing indexes 815

The technical basics pass (step 3 below), so the playbook points to quality and trust. Google is strict with new, low-authority sites. StudyDex has these signals against it:

1. **780 template pages went live on one day.** Every guide shares the same structure, similar length (most 400-500 words) and the same `updated` date. To Google this looks like scaled, auto-generated content.
2. **No topical focus.** The guides cover 27+ unrelated subjects (math, biology, finance, boating, food safety, DoD security...). Google cannot tell what StudyDex is an authority on. Koray's model calls this a missing source context and central entity.
3. **The homepage says "study app", the content says "quiz answers".** The source context is split between a SaaS product and an answer library.
4. **Thin answer pages.** Many pages answer one quiz question in about 450 words. Several near-duplicate pairs target the same intent, for example `what-coversheet-is-attached-to-a-secret-document` and `what-coversheet-is-attached-to-help-protect-a-secret-document`.
5. **No authority.** DA 1, zero backlinks, no brand mentions. Crawl demand is very low: 99% of Googlebot visits re-check known URLs, and only 1% look for new ones.
6. **Schema misuse.** Every guide used `QAPage` (meant for user Q&A forums with answers from the community) on editorial content. **Fixed in this release:** guides now use `Article` + `FAQPage` + `BreadcrumbList`.

Bing is more lenient with new domains and rewards exact-match answers. It also gets a specific audience: US federal and DoD staff use Edge with Bing as the default search engine on government computers. That is why the top Bing queries are mandatory-training questions (VHA integrity, CUI, SCI transmission, SERE, GTCC, HIPAA, cover sheets).

---

## 3. Technical audit (8-step checklist)

Status: ✅ fine · ⚠️ fix · 🔧 fixed in this release

| # | Check | Status | Finding / action |
|---|---|---|---|
| 1 | Crawlability: robots.txt | ✅ | Allows all public paths; admin and API blocked. |
| 2 | Bot access | ✅ / ⚠️ | Real Googlebot and Bingbot get 200 (GSC 97% OK). Hostinger's CDN returns **403 to spoofed bot user agents**, so third-party crawlers (Ahrefs Site Audit, Screaming Frog) must use their own user agent, not "Googlebot". |
| 3 | Indexability: meta robots and canonical | ✅ | Guides are `index, follow` with self-referencing canonicals. `/app` ("Your Study Space") is correctly `noindex, nofollow`. |
| 4 | Sitemap | ⚠️ | 818 URLs, all with the same lastmod. The code already uses each guide's `updated` date, so the fix is editorial: change `updated` only when a page really changes, never in bulk. New pages carry their real dates. |
| 5 | Structured data | 🔧 | QAPage replaced with Article (publisher = StudyDex Organization, author = "StudyDex editorial team" linked to /about), plus FAQPage and BreadcrumbList. |
| 6 | Duplicate content / cannibalization | ⚠️ | Near-duplicate question pairs exist (the cover sheet pair above). Merge each pair into the stronger URL with a 301 redirect, as the cannibalization playbook says, never noindex or canonical tricks. |
| 7 | Thin content | ⚠️ | 55 pages under 400 words; most others 400-500 words with one answer and generic filler. Upgrade the pages with Bing impressions first (section 5). |
| 8 | Internal linking | ⚠️ | Guides only link to siblings in the same subject. There is no hub-to-pillar-to-cluster structure. The new `dod-security-training` hub starts this (see TOPICAL_MAP.md). |
| 9 | Speed / Core Web Vitals | ✅ | Average server response 131 ms. Header scripts (ads, analytics) load after first interaction or 8 s, which protects LCP and INP. Product images are 300x300 webp. |
| 10 | Mobile | ✅ / 🔧 | Responsive. The new layout adds a sticky Amazon bar on mobile and hides the app bar on guide pages so they don't stack. |
| 11 | HTTPS, redirects | ✅ | HTTPS everywhere; 2 redirects in GSC are expected. |
| 12 | E-E-A-T signals | ⚠️ | No sources on legacy pages, no "last checked" date, thin About page. New pages carry a Sources section and "Last checked" date. Do **not** invent authors or credentials; use the editorial team byline and a real editorial policy page. |
| 13 | Ads / page experience | ⚠️ | The sitewide "Social Bar" ad unit (bauval.org, in the admin's Ads list since Nov 1) changes the tab title to "(1) New Message!" and shows message-style pop-ins. Deceptive ad formats like this hurt trust signals and user experience on a site Google already rates low. Recommend turning it off, at least on guide pages, and keeping only the banner units. Owner decision. |
| 14 | Analytics | 🔧 | Ahrefs Web Analytics (project 10887600) added as a head script through the admin. Ahrefs' installation checker says "not found" because site scripts load deferred and never for logged-in admins. Check for visitor data in Ahrefs after 24 h instead. |

---

## 4. What shipped in this release (2026-12-15)

1. **Amazon-first inner page layout** (modelled on seniorlearningnetwork.com's roundup format, inner pages only):
   - Left column: sticky table of contents plus the Amazon earnings disclosure.
   - Centre: H1, update line, quick-answer box, tool widget, article, FAQ.
   - Right column: sticky "Products in this guide" and "Top-rated {subject} gear" rails, then the sidebar ad.
   - Product boxes inside the article via `{{product:key}}` markers. Every page gets at least one box automatically, before the 2nd H2.
   - Sticky "Check it" Amazon bar on mobile.
   - All Amazon links are `rel="nofollow sponsored noopener"`.
   - No invented scores, prices or star ratings (Amazon Associates rules).
2. **63 real Amazon products** with ASINs, local webp images and a subject → product map for all 31 subjects (`src/content/products.json`, `subject-products.json`; rebuild with `tools/build_products.py`).
3. **Amazon tracking tag** read at runtime from env `AMAZON_TAG` or the admin site setting `amazon_tag`, so it can change without a redeploy. **Still needed: the StudyDex Associates tracking ID.**
4. **New subject hub** `/study-guides/dod-security-training` (first in the exam-prep family).
5. **3 new gem pages**, each with a custom diagram and a custom infographic:
   - `cui-basic-vs-cui-specified`, with the **CUI Marking Builder** tool (non-commodity: interactive tool built from NARA Registry data)
   - `what-dod-instruction-implements-the-dod-cui-program`, with the **CUI rulebook map** (non-commodity: original dataset of 9 governing documents) and a practice quiz
   - `steps-in-derivative-classification`, with a practice quiz and a synthesis of EO 13526, 32 CFR 2001 and CDSE (it corrects a common study-set error about the DD Form 254)
6. Article schema instead of QAPage on all 780+ guides.

---

## 5. Bing growth plan (the traffic we have today)

Bing gives about 1.4K clicks a month at a CTR of 1.49%. Most of the gain sits in impressions we already have.

**A. CTR fixes on high-impression, low-click queries (week 1).** Rewrite title and meta description so the title repeats the exact question and the description gives the answer in the first 100 characters. Examples from Bing:

| Query | Impressions | Clicks | Position | Action |
|---|---|---|---|---|
| what coversheet is attached to help protect a secret document | 864 | 0 | 5.2 | Merge the duplicate pair, answer "SF 704" in title and description |
| who is responsible for applying cui markings and dissemination instructions | 864 | 1 | n/a | Title with the answer ("authorized holders"), link to the new CUI pages |
| SCI transmission question | n/a | 252 | n/a | 21% CTR: use it as the template for the others |

Export the full Bing Queries and Pages tables (Bing Webmaster Tools → Search Performance → Export) and fix every query above 300 impressions with CTR under 2%.

**B. New dedicated pages for impression queries.** When Bing shows a page for a query it only partly answers, write the dedicated page (section 7 list) and link it from the old page.

**C. IndexNow on every publish.** The admin already pings IndexNow. After each deploy, also submit the new URLs in Bing Webmaster Tools → URL Submission and resubmit the sitemap.

**D. Answer-first formatting.** Bing and Copilot lift a 40-70 word answer, tables and numbered steps. Every new page opens with that answer (the `answer` frontmatter feeds the Quick answer box).

**E. Bing feeds ChatGPT search and Copilot.** Pages ranking on Bing are the pool those assistants cite from, so Bing growth is also the AI-visibility lever.

---

## 6. Google recovery plan

Google needs proof that StudyDex owns one topic, plus some outside trust. In order:

1. **Pick the core topic.** Make US federal and DoD mandatory training the core (see TOPICAL_MAP.md). That is where demand, Bing traffic and our new non-commodity assets already are.
2. **Build the core cluster first, 2-3 pages a day, irregular times.** Every page gets a non-commodity element (tool, dataset, synthesis or quiz built from official sources), a diagram, an infographic, Sources and "Last checked".
3. **Consolidate duplicates** with 301s (cannibalization playbook).
4. **Decide on the off-topic outer pages** (math, biology, finance and so on). Options for the owner:
   - (a) Leave as is. Lowest risk for Bing, but Google keeps judging the site by them.
   - (b) **Recommended to test:** add `<meta name="googlebot" content="noindex">` to outer-section pages with zero Bing clicks in 90 days. Bing keeps them, and Google stops judging the core by them. The content is the same for every visitor, so this is not cloaking.
   - (c) Delete or merge the weakest outer pages.
5. **Upgrade legacy core pages** (the DoD, VA, FEMA and HIPAA answers that already get Bing clicks): add sources, a table, a tool or quiz, and internal links to the pillar.
6. **Earn links and mentions.** Linkable assets: the CUI Marking Builder, the CUI rulebook map and the DoD IG audit stats infographic (CC BY share box). Targets: security-manager resource pages, unit and base training pages, defense-contractor compliance blogs (CMMC/NIST consultants link to CUI explainers), and Reddit/Quora answers where the tool genuinely solves the question. No paid links.
7. **Request indexing** for new and upgraded core pages in GSC URL Inspection, about 10-15 a day.

Expect Google to respond in 6-12 weeks after the core cluster reaches roughly 40-60 strong pages, not days.

---

## 7. Next gem pages (core cluster)

Ubersuggest US data, checked 2026-12-15. The user's goldmine bar is 12K+ SV at SD around 8, and only one keyword family in this niche meets it fully (DoDI 5200.48, now written). The others are the best available here: high volume, SD 13-24, and SERPs full of quizlet, brainly and coursehero rather than strong editorial sites.

| Priority | Keyword | SV | SD | Page plan | Non-commodity element |
|---|---|---|---|---|---|
| ✅ done | what is cui basic / what is cui specified | 18,100 / 14,800 | 19 / 15 | cui-basic-vs-cui-specified | CUI Marking Builder |
| ✅ done | what dod instruction implements the dod cui program | 14,800 | 9 | what-dod-instruction-implements-the-dod-cui-program | CUI rulebook map |
| ✅ done | all of the following are steps in derivative classification except | 8,100 | 7 | steps-in-derivative-classification | Exam-version answer table + quiz |
| 1 | who is responsible for protection of cui | 6,600 | 13 | dedicated page + upgrade the existing "applying markings" page | Responsibility matrix (role × duty × CFR cite) |
| 2 | how do insider threat programs defend against insider threats | 6,600 | 21 | insider threat pillar | Indicator checklist tool |
| 3 | how can you prevent spillage | 5,400 | 22 | spillage page (upgrade existing) | Spillage response flowchart |
| 4 | which of the following is a potential insider threat indicator | 5,400 | 24 | insider threat cluster | Indicator sorter quiz |
| 5 | what is the goal of destroying cui | 6,600 | 19 | CUI destruction page | Destruction-method table (NIST 800-88, 32 CFR 2001.47) |
| 6 | how does an insider threat harm national security | 3,600 | 24 | insider threat cluster | Case-pattern synthesis from public DoJ cases |
| 7 | the correct banner marking for unclassified documents with cui | 3,600 | 6 | answer section exists; dedicated short page | Marking Builder deep link |
| 8 | antiterrorism level 1 (pretest, themes, answers) | 880 + long tail | 23-26 | AT Level 1 pillar | Themes and FPCON table |
| 9 | sere 100.2 (pre-test, fire, water) | many 30-880 | 13-31 | SERE pillar (Bing already sends clicks) | Code of Conduct and survival-steps tables |

---

## 8. Honest traffic forecast

The goal was 10K visitors a month within December. From 1.6K a month, that is not reachable in 2 weeks by any legitimate method, and I won't promise it. What is realistic:

| By | Expected monthly visitors | What drives it |
|---|---|---|
| End of December | 1.8K-2.2K | CTR fixes and the first new pages on Bing |
| End of January | 3K-5K | 40-60 new core pages on Bing, Copilot citations, first Google indexing |
| March-April | 8K-12K possible | Only if Google starts indexing the core cluster and the site earns its first real links |

The famies.app result (20K+ in 46 days) came from a domain that Google indexed normally. StudyDex first has to get out of Google's quality filter. That is the main difference.

---

## 9. Owner to-do

1. **Send the Amazon Associates tracking ID** for StudyDex (for example create `studydex-20` in Associates Central). I set it in the admin; no redeploy needed.
2. Pick option (a), (b) or (c) for the off-topic pages (section 6.4).
3. Export the Bing Queries and Pages tables for the CTR pass, or let me read them in the browser.
4. Keep publishing pace irregular (0-3 a day), core topic only.
