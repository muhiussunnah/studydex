---
title: "ASVAB Score Range: What 1 to 99 Means and What Each Branch Asks For"
slug: "asvab-score-range"
subject: "military-standards"
volume: 8100
publishAt: "2027-03-03T15:26:00.000Z"
updated: "2027-03-03"
answer: "The ASVAB score range that counts for enlistment is the AFQT, a percentile from 1 to 99, with 50 as the average. With a high school diploma the Army, Navy, Marine Corps and Air Force ask for 31 and the Coast Guard for 32. With a GED the usual minimum is 50. Separate line scores decide which jobs are open to you."
metaTitle: "ASVAB Score Range: Average, Good and Minimum Scores"
metaDescription: "The ASVAB score range is 1 to 99 (AFQT) and 50 is average. See a good score, each branch's minimum, line scores such as GT, and read your own result."
products: ["index-cards", "cube-timer", "highlighters"]
figures:
  diagram: {"alt": "Scale of AFQT scores from 1 to 99 with six bands: V below 10, IV from 10 to 30, IIIB from 31 to 49, IIIA from 50 to 64, II from 65 to 92 and I from 93. Below: 31 is the diploma minimum of four branches, 50 the average and the GED minimum of three, 65 the Air Force minimum without a diploma", "caption": "The AFQT bands and three scores to remember. Source: official ASVAB site and the branches' own pages, January 1, 2027.", "width": 1600, "height": 900}
  infographic: {"alt": "Infographic on ASVAB scores: minimum AFQT per branch with a diploma and a GED; share of recruits with 50 or more in fiscal year 2025, from 98.9% in the Space Force to 56.5% in the Army; the average standard score needed for an AFQT of 31, 50 and 65; how the GT sum differs by service; and three steps after a low score", "caption": "Minimums as each branch prints them, checked January 1, 2027. Recruit shares from CRS report IF11147; averages per part are our own arithmetic.", "width": 1200, "height": 3670}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the official 1997 score scale report (AFQT table and GT formulas) and the minimums each branch prints, checked January 1, 2027."
  props: {"title": "ASVAB score reader", "prompt": "Enter your AFQT, or the standard scores from your score sheet, and read what they mean.", "inputs": [{"id": "know", "label": "What do you have?", "options": [{"label": "My AFQT score", "value": "afqt"}, {"label": "My standard scores (VE, AR, MK)", "value": "subs"}], "default": "afqt"}, {"id": "cred", "label": "Education", "options": [{"label": "High school diploma", "value": "diploma"}, {"label": "GED or other equivalency", "value": "ged"}, {"label": "Neither yet", "value": "none"}], "default": "diploma"}, {"id": "afqt", "label": "AFQT score", "help": "The percentile from 1 to 99.", "whole": true, "min": 1, "max": 99, "showIf": "know == \"afqt\""}, {"id": "ve", "label": "Verbal Expression (VE)", "help": "Word Knowledge and Paragraph Comprehension together.", "whole": true, "min": 20, "max": 80, "showIf": "know == \"subs\""}, {"id": "ar", "label": "Arithmetic Reasoning (AR)", "help": "Standard score, usually 20 to 80.", "whole": true, "min": 20, "max": 80, "showIf": "know == \"subs\""}, {"id": "mk", "label": "Mathematics Knowledge (MK)", "help": "Standard score.", "whole": true, "min": 20, "max": 80, "showIf": "know == \"subs\""}, {"id": "mc", "label": "Mechanical Comprehension (MC)", "help": "Optional. Needed for the Marine Corps GT and the Navy nuclear sum.", "whole": true, "min": 20, "max": 80, "showIf": "know == \"subs\"", "optional": true}], "checks": [], "tables": {"conv": {"rows": ["80-109 1", "110-118 2", "119-124 3", "125-133 4", "134-137 5", "138-141 6", "142-145 7", "146-147 8", "148-151 9", "152-153 10", "154-156 11", "157 12", "158-159 13", "160 14", "161-162 15", "163-164 16", "165-166 17", "167 18", "168-169 19", "170 20", "171 21", "172-173 22", "174 23", "175 24", "176-177 25", "178 26", "179 27", "180 28", "181 29", "182 30", "183 31", "184 32", "185 33", "186 34", "187-188 35", "189 36", "190 38", "191 39", "192 40", "193 41", "194 42", "195 43", "196 44", "197 45", "198 46", "199 47", "200 48", "201 49", "202 50", "203 51", "204 52", "205 53", "206 54", "207 55", "208 56", "209 57", "210 59", "211 60", "212 61", "213 62", "214 63", "215 64", "216 66", "217 67", "218 68", "219 69", "220-221 70", "222 71", "223 72", "224 73", "225 74", "226 75", "227 76", "228 77", "229 78", "230 79", "231 80", "232 81", "233-234 82", "235 83", "236 84", "237-238 85", "239 86", "240 87", "241-242 88", "243 89", "244-245 90", "246 91", "247-248 92", "249-251 93", "252-253 94", "254-256 95", "257-259 96", "260-263 97", "264-268 98", "269-320 99"]}}, "results": [{"id": "sum", "label": "Hidden sum", "formula": "if(know == \"subs\", 2 * ve + ar + mk, 0)", "hidden": true}, {"id": "score", "label": "AFQT score", "formula": "if(know == \"subs\", conv(2 * ve + ar + mk), afqt)", "decimals": 0, "bands": [{"when": "value >= 93", "badge": "Category I", "tone": "yes", "text": "The top band, 93 to 99."}, {"when": "value >= 65", "badge": "Category II", "tone": "yes", "text": "Well above the middle, 65 to 92."}, {"when": "value >= 50", "badge": "Category IIIA", "tone": "yes", "text": "The upper half, 50 to 64. The Department wants at least 60% of recruits at 50 or above."}, {"when": "value >= 31", "badge": "Category IIIB", "tone": "maybe", "text": "31 to 49. Enough for most branches with a diploma, not with a GED."}, {"when": "value >= 10", "badge": "Category IV", "tone": "no", "text": "10 to 30. The law limits how many recruits may come from this group, and a retest is usually the next step."}, {"badge": "Category V", "tone": "no", "text": "1 to 9. Not eligible to enlist."}]}, {"id": "above", "label": "Share of the 18 to 23 age group that scored higher", "formula": "100 - score", "unit": "%", "decimals": 0, "note": "Compared with the national sample tested in 1997, not with this year's applicants."}, {"id": "open_diploma", "label": "Branches whose published minimum you reach, out of 5", "formula": "if(score >= 31, 4, 0) + if(score >= 32, 1, 0)", "decimals": 0, "showIf": "cred == \"diploma\"", "bands": [{"when": "value == 5", "badge": "All five", "tone": "yes", "text": "Army, Navy, Marine Corps and Air Force ask for 31, the Coast Guard for 32. The Space Force prints no number."}, {"when": "value == 4", "badge": "Four", "tone": "maybe", "text": "Army, Navy, Marine Corps and Air Force ask for 31. The Coast Guard asks for 32."}, {"badge": "None", "tone": "no", "text": "All five start at 31 or 32. From 21, ask about the Army's preparatory course; otherwise plan a retest."}]}, {"id": "open_ged", "label": "Branches whose published GED minimum you reach, out of 3", "formula": "if(score >= 50, 3, 0)", "decimals": 0, "showIf": "cred == \"ged\"", "bands": [{"when": "value == 3", "badge": "All three", "tone": "yes", "text": "Navy, Marine Corps and Air Force print 50 for a GED. We found no GED number from the Army or the Coast Guard, so ask."}, {"badge": "None", "tone": "no", "text": "Navy, Marine Corps and Air Force print 50 for a GED. About 15 college semester hours can change your education status; ask a recruiter."}]}, {"id": "open_none", "label": "Branches whose published no-diploma minimum you reach, out of 2", "formula": "if(score >= 50, 1, 0) + if(score >= 65, 1, 0)", "decimals": 0, "showIf": "cred == \"none\"", "bands": [{"when": "value == 2", "badge": "Both", "tone": "yes", "text": "The Navy asks for 50 and the Air Force for 65 without a diploma or GED."}, {"when": "value == 1", "badge": "One", "tone": "maybe", "text": "The Navy manual allows 50 without a credential. The Air Force asks for 65."}, {"badge": "None", "tone": "no", "text": "The Navy asks for 50 and the Air Force for 65. Finishing the diploma lowers the bar to 31."}]}, {"id": "gap", "label": "Standard-score points still missing for an AFQT of 50", "formula": "max(0, 202 - sum)", "decimals": 0, "showIf": "know == \"subs\" and score < 50", "note": "A point in VE counts twice, a point in AR or MK once."}, {"id": "gta", "label": "Army GT, estimate", "formula": "if(know == \"subs\", round(1.074292 * (ar + ve) - 7.443781), 0)", "decimals": 0, "showIf": "know == \"subs\"", "note": "From AR and VE. 100 is the average of the 1997 sample."}, {"id": "nav", "label": "Navy VE + AR", "formula": "if(know == \"subs\", ve + ar, 0)", "decimals": 0, "showIf": "know == \"subs\"", "note": "The Navy adds the standard scores and changes nothing."}, {"id": "gtm", "label": "Marine Corps GT, estimate", "formula": "round(0.755294 * (ar + mc + ve) - 13.289535)", "decimals": 0, "showIf": "know == \"subs\"", "note": "From AR, MC and VE, so it is not the same as the Army GT."}, {"id": "nuc", "label": "Navy VE + AR + MK + MC", "formula": "ve + ar + mk + mc", "decimals": 0, "showIf": "know == \"subs\"", "bands": [{"when": "value >= 252", "badge": "Nuclear field sum", "tone": "yes", "text": "252 here opens the nuclear field if the electronics sum (AR + MK + EI + GS) is 235 or more."}, {"badge": "Below 252", "tone": "maybe", "text": "The nuclear field asks for 252 here or in the electronics sum. From 235 an extra test, the NAPT, can make up the difference. Other jobs ask for less."}]}], "url": "https://www.officialasvab.com/wp-content/uploads/2019/08/1997score_scale.pdf", "urlLabel": "1997 ASVAB score scale report (PDF)", "footnote": "An estimate from the 1997 score scale. The score sheet from your testing station is the only official result. This tool cannot turn practice-test answers into a score. StudyDex is not a government site."}
faq:
  - q: "Is the ASVAB score a percentage of right answers?"
    a: "No. The computer version adapts to you, so two people with the same number of right answers can get different scores. Harder questions are worth more. The result is turned into standard scores and then into a percentile that compares you with a national sample. That is why no practice test can convert answers into an official score."
  - q: "What does a PiCAT score report show?"
    a: "The same kinds of scores as a normal ASVAB: standard scores and the AFQT. You do not see it yourself right away; the recruiter who registered you does. The scores become official only after a supervised check test of 25 to 30 minutes, taken within 45 days (the Navy manual says 30), and that check gives no score of its own."
  - q: "How long is an ASVAB score valid?"
    a: "Two years from the test date for enlistment. After that you test again. People already in the service keep their scores on file and can take the same test under another name, the Armed Forces Classification Test, to qualify for a different job, a warrant officer program or a commission."
  - q: "Can you use a calculator on the ASVAB?"
    a: "No. The official ASVAB site says you cannot use a calculator when taking the test, and the rule covers the PiCAT you take at home as well. You get scratch paper. Older posts that announce a change are not backed by the official pages we read on January 1, 2027."
  - q: "Is a 31 on the ASVAB bad?"
    a: "It is below average, since about seven in ten people in the sample scored higher, but it is enough to apply to four branches with a diploma. The choice of jobs is small at that level. If you can wait a month, a retest after steady work on words and arithmetic often gives you more options."
  - q: "Does the high school ASVAB count for joining?"
    a: "Yes, when you took it in grade 11 or 12, for two years after the test date. When school staff gave the test instead of military testers, you first take a short verification test. In both cases the result also helps with career choices, and taking the test at school does not commit you to joining anything."
---

## What is the ASVAB score range?

**The ASVAB has no single score. The number people quote is the AFQT, a percentile from 1 to 99. The other parts are reported as standard scores, where 50 is the average and most people land between 30 and 70.** An AFQT of 62 means you did as well as or better than 62% of a national sample of people aged 18 to 23. It does not mean 62% of the answers were right.

The sample was tested in 1997 and is still the reference in January 2027, according to the official ASVAB site. Only four parts count toward the AFQT: Word Knowledge, Paragraph Comprehension, Arithmetic Reasoning and Mathematics Knowledge. The two verbal parts are first joined into one score called VE, and VE counts twice. The highest possible AFQT is 99, never 100.

## What do the AFQT categories mean?

The services sort AFQT scores into bands. The bands decide how many recruits a branch may take from each group, so they matter to a recruiter more than a single point does. Below 10 nobody can enlist. From 10 to 30 a legal cap applies: 4% of a year's recruits, or up to 20% with special approval.

{{figure:diagram}}

| AFQT | Category | Standard scores needed (2 x VE + AR + MK) | Average per part |
|---|---|---|---|
| 93 to 99 | I | 249 or more | 62.3 |
| 65 to 92 | II | 216 or more | 54.0 |
| 50 to 64 | IIIA | 202 or more | 50.5 |
| 31 to 49 | IIIB | 183 or more | 45.8 |
| 21 to 30 | IVA | 171 or more | 42.8 |
| 10 to 20 | IVB and IVC | 152 or more | 38.0 |
| 1 to 9 | V | Below 152 | |

The last two columns are ours, worked out from the official conversion table. They show how close the bands are. **From 31 to 50 you need 19 standard-score points in total**, less than five per part.

## What is a good score on the ASVAB?

**50 is the average by design, and 50 is also the first score most recruiters call good.** It puts you in the upper half, it is the published GED minimum of three branches, and the Department wants at least 60% of new recruits to reach it. In fiscal year 2025 this is how many did:

| Branch | Recruits with an AFQT of 50 or more, FY 2025 |
|---|---|
| Space Force | 98.9% |
| Air Force | 79.5% |
| Marine Corps | 64.2% |
| Navy | 60.5% |
| Army | 56.5% |

So "good" depends on the branch. A 45 is below the middle even in the Army, and almost unknown in the Space Force. From 65 you are in Category II, and few jobs are closed because of the AFQT itself. The line scores decide then.

## What ASVAB score do you need for each branch?

With a high school diploma: 31 for the Army, Navy, Marine Corps and Air Force, and 32 for the Coast Guard. With a GED the usual number is 50. Websites disagree on this, so the table holds only what a branch itself prints, as we found it on January 1, 2027.

| Branch | Diploma | GED | Where it is printed |
|---|---|---|---|
| Army | 31 | No number found | goarmy.com, ASVAB page |
| Navy | 31 | 50 | Recruiting Manual 1130.8S, August 5, 2026 |
| Marine Corps | 31 | 50 | marines.com, requirements |
| Air Force | 31 | 50 | airforce.com, ASVAB page |
| Coast Guard | 32 | No number found | gocoastguard.com, Get Started |
| Space Force | Not printed | Not printed | spaceforce.com asks for a qualifying score |

Without a diploma or a GED the Navy manual asks for 50 and the Air Force for 65. Federal law sets a floor of 31 for people who did not finish high school. The Army runs a preparatory course for recruits who score 21 to 30, and the Navy started a similar one in 2023.

A minimum opens the door and promises nothing. Branches raise the bar when they have enough applicants. What follows is described in our guides to [Marine boot camp](/study-guides/military-standards/marine-boot-camp-schedule) and [Coast Guard basic training](/study-guides/military-standards/coast-guard-basic-training); the rest is in the [military standards guides](/study-guides/military-standards).

## How do line scores decide your job?

Each service adds up different parts to test you for different jobs. The sums are called line scores or composites. The same name can hide a different sum, and GT is the best example.

| Service | GT or General score | Scale |
|---|---|---|
| Army | AR + VE | Average 100 |
| Marine Corps | AR + VE + MC | Average 100 |
| Navy | AR + VE | Plain sum, average about 100 |
| Air Force | AR + VE | Percentile, 1 to 99 |
| Coast Guard | AR + VE | Plain sum, in a 2016 Coast Guard guide |

The Navy prints its job minimums in the recruiting manual of August 2026. A few of them, as sums:

- **Culinary specialist:** VE + AR of 76
- **Boatswain's mate:** VE + AR + MK + AS of 163
- **Electrician's mate:** VE + AR + MK + MC of 210
- **Intelligence specialist:** VE + AR + MK + GS of 219
- **Nuclear field:** 252 in one of two sums (VE + AR + MK + MC or AR + MK + EI + GS) and 235 in the other; below 252, an extra test called the NAPT can decide

Some jobs accept a second sum as an alternative, so ask for the full list.

The Air Force uses four percentiles, M, A, G and E. Its career pages ask for G 50 for aerospace medical service, G 72 for public affairs, and M 47 with E 46 for ground equipment. Scores can matter again years later: soldiers may retake the test for a new job or a warrant officer program. For rank itself, other numbers count, as our guide to [Army promotion points](/study-guides/military-standards/army-promotion-points) shows.

## How can you raise your score?

Start with words and reading, because VE counts twice. Five more points in VE add ten to the AFQT sum; five more in arithmetic add five. Then work on arithmetic word problems and high school math without a calculator. The official site says it plainly: you cannot use one on the ASVAB.

A small stack of word roots and formulas, reviewed daily, fits this better than long evenings.

{{product:index-cards}}

The computer version gives you 15 scored arithmetic questions in 55 minutes and 15 math questions in 31. Practice at that pace so the clock does not surprise you.

{{product:cube-timer}}

You may retest one calendar month after the first test, one month after the second, and six months after that. The newest valid result counts, even if it is lower. A jump of 20 points or more within six months brings an extra confirmation test.

{{figure:infographic}}

## Sources

- [Official ASVAB site, understanding scores](https://www.officialasvab.com/applicants/scores/), [what to expect](https://www.officialasvab.com/applicants/what-to-expect/), [composites](https://www.officialasvab.com/applicants/military-jobs/), [retest policy](https://www.officialasvab.com/recruiters/asvab-retest-policy/) and [PiCAT](https://www.officialasvab.com/recruiters/picat/)
- [Development and Evaluation of the 1997 ASVAB Score Scale](https://www.officialasvab.com/wp-content/uploads/2019/08/1997score_scale.pdf) (2004), table 2.5 and section 2.5
- [Navy Recruiting Manual, COMNAVCRUITCOMINST 1130.8S](https://etoolbox.cnrc.navy.mil/assets/N7B/instructions/Enlisted%20-%20Navy%20Recruiting%20Manual.pdf), August 5, 2026
- [Air Force ASVAB page](https://www.airforce.com/asvab), [Marine Corps requirements](https://www.marines.com/become-a-marine/requirements/general.html), [Coast Guard, get started](https://www.gocoastguard.com/get-started), [Army ASVAB page](https://www.goarmy.com/how-to-join/steps/asvab)
- Congressional Research Service: [IF11147](https://www.congress.gov/crs_external_products/IF/PDF/IF11147/IF11147.15.pdf) (recruit quality, fiscal years 2023 to 2025) and [R48793](https://www.everycrsreport.com/reports/R48793.html) (preparatory courses, January 13, 2026)
- [ASVAB Career Exploration Program, overview for schools](https://prod-media.asvabprogram.com/CEP_PDF_Contents/ASVAB_CEP_Admin_Overview_web.pdf) (which school scores count for enlistment)
- [10 U.S.C. 520](https://www.law.cornell.edu/uscode/text/10/520)

Last checked: January 1, 2027.
