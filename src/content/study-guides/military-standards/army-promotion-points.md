---
title: "Army Promotion Points: The 800-Point Worksheet for SGT and SSG"
slug: "army-promotion-points"
subject: "military-standards"
volume: 8100
publishAt: "2027-02-09T17:39:00.000Z"
updated: "2027-02-09"
answer: "Army promotion points decide who is promoted to sergeant and staff sergeant. AR 600-8-19 allows up to 800 points in five areas: weapons, the Army Fitness Test, awards, military education and civilian education. Each area has a cap, and points above it are lost. The calculator below adds your points, applies the caps and shows where room is left."
metaTitle: "Army Promotion Points Calculator for SGT and SSG"
metaDescription: "Army promotion points for sergeant and staff sergeant: the five areas, the cap in each, a calculator for your 800-point total, and what one more step adds."
products: ["index-cards", "highlighters", "nc-headphones", "cube-timer"]
figures:
  diagram: {alt: "Two bar charts of the promotion point caps: for sergeant military education 240, weapons 160, awards and badges 145, civilian education 135 and fitness test 120; for staff sergeant 245, awards 165, civilian education 160, fitness test 120 and weapons 110", caption: "The cap in each of the five areas adds up to 800 for both ranks. Source: AR 600-8-19, March 6, 2026.", width: 1600, height: 900}
  infographic: {alt: "Army promotion points infographic: 800 points in five areas; AFT 500 gives 120 points, 400 gives 60 and 300 gives 1; points for awards and badges; limits of 150, 110 or 115 and 90 inside military education; 36 rifle hits give 130 points for SGT and 98 for SSG; when a change counts", caption: "What fitness, awards, courses and rifle hits are worth, and when a change counts, from AR 600-8-19.", width: 1200, height: 3657}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "Army promotion points calculator", "prompt": "Choose the rank you are competing for and fill in what is in your record. Empty boxes count as zero.", "inputs": [{"id": "grade", "label": "Promotion to", "options": [{"label": "Sergeant (SGT)", "value": "SGT"}, {"label": "Staff sergeant (SSG)", "value": "SSG"}]}, {"id": "card", "label": "Weapon scorecard", "options": [{"label": "Rifle, carbine or M249 (DA Form 7801 or 7822, 40 targets)", "value": "rifle"}, {"label": "Pistol (DA Form 7814, 30 targets)", "value": "pistol"}, {"label": "Pistol validation (DA Form 7821, 40 targets)", "value": "pistolval"}, {"label": "Sniper (DA Form 7811, 200 points)", "value": "sniper"}, {"label": "Law enforcement day pistol (DA Form 7820-1, 50 targets)", "value": "lepistol"}, {"label": "Practical pistol (100 points)", "value": "ippsc"}, {"label": "No qualification in the last 24 months", "value": "none"}]}, {"id": "hits", "label": "Hits or score on that card", "whole": true, "min": 0, "max": 200, "emptyAs": 0, "showIf": "card != \"none\""}, {"id": "aft", "label": "Last record AFT total", "help": "300 to 500. Leave empty if there is no passing record test.", "whole": true, "min": 0, "max": 500, "emptyAs": 0}, {"id": "big", "label": "Points from awards worth 25 to 35", "whole": true, "min": 0, "max": 300, "emptyAs": 0, "help": "MSM 25, Bronze Star or Purple Heart 30, Soldier's Medal or higher 35"}, {"id": "a20", "label": "Awards worth 20 points", "whole": true, "min": 0, "max": 8, "emptyAs": 0, "help": "ARCOM, JSCM, Air Medal"}, {"id": "a10", "label": "Awards worth 10 points", "whole": true, "min": 0, "max": 15, "emptyAs": 0, "help": "AAM, JSAM, Good Conduct Medal, ARCAM, AFRM, MOVSM, Recruiting Ribbon (at most 4)"}, {"id": "badge", "label": "Badge points", "whole": true, "min": 0, "max": 200, "emptyAs": 0, "help": "60 for EIB, EFMB or ESB; 30 for CIB, CMB or CAB; 20, 15 or 10 for the badges in Table 3-6"}, {"id": "coa", "label": "Certificates of Achievement", "whole": true, "min": 0, "max": 20, "emptyAs": 0, "help": "5 points each, at most 20"}, {"id": "abn", "label": "Airborne advantage", "options": [{"label": "None", "value": "no"}, {"label": "Parachutist in a paid position", "value": "para"}, {"label": "Jumpmaster in a paid position", "value": "jm"}]}, {"id": "pme", "label": "BLC (for SGT) or ALC (for SSG)", "options": [{"label": "Not graduated yet", "value": "no"}, {"label": "Graduate", "value": "grad"}, {"label": "Graduate, commandant's list", "value": "list"}, {"label": "Distinguished honor or leadership graduate", "value": "honor"}]}, {"id": "weeks", "label": "Resident course weeks in ATRRS", "whole": true, "min": 0, "max": 40, "emptyAs": 0, "help": "Weeks of 40 training hours. MOS, badge and NCO courses do not count."}, {"id": "tough", "label": "Ranger, Special Forces or Sapper courses finished", "whole": true, "min": 0, "max": 3, "emptyAs": 0}, {"id": "online", "label": "Online course hours, whole courses only", "whole": true, "min": 0, "max": 1000, "emptyAs": 0}, {"id": "sh", "label": "Semester hours of college credit", "whole": true, "min": 0, "max": 200, "emptyAs": 0}, {"id": "degree", "label": "Degree finished in the qualifying window", "help": "For SGT: after enlisting and before SGT. For SSG: while a sergeant.", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}]}, {"id": "cert", "label": "Approved technical certifications", "whole": true, "min": 0, "max": 10, "emptyAs": 0}, {"id": "lang", "label": "Language test at 1/1 or better, within a year", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}]}], "tables": {"rifle": {"columns": ["SGT", "SSG"], "rows": ["40 160 110", "39 153 107", "38 145 104", "37 138 101", "36 130 98", "35 123 91", "34 115 84", "33 108 77", "32 100 70", "31 93 63", "30 85 56", "29 78 52", "28 70 48", "27 63 44", "26 55 40", "25 48 36", "24 40 32", "23 33 28"]}, "pistol": {"columns": ["SGT", "SSG"], "rows": ["30 160 110", "29 146 101", "28 132 92", "27 118 83", "26 104 74", "25 90 65", "24 76 56", "23 62 47", "22 48 38", "21 33 28"]}, "pistolval": {"columns": ["SGT", "SSG"], "rows": ["40 160 110", "39 152 104", "38 144 99", "37 136 93", "36 128 88", "35 120 82", "34 112 77", "33 104 71", "32 96 65", "31 88 60", "30 80 55", "29 72 50", "28 64 46", "27 56 41", "26 48 37", "25 40 32", "24 33 28"]}, "sniper": {"columns": ["SGT", "SSG"], "rows": ["200 160 110", "198-199 153 107", "196-197 146 102", "193-195 139 97", "190-192 132 92", "187-189 125 87", "184-186 119 82", "181-183 112 77", "178-180 105 72", "175-177 98 67", "172-174 91 62", "169-171 85 58", "165-168 78 54", "161-164 71 50", "157-160 64 46", "153-156 57 42", "149-152 50 38", "145-148 44 34", "141-144 38 30", "139-140 33 28"]}, "lepistol": {"columns": ["SGT", "SSG"], "rows": ["50 160 110", "49 152 105", "48 144 100", "47 135 95", "46 127 88", "45 119 83", "44 110 76", "43 102 71", "42 94 64", "41 85 59", "40 77 52", "39 69 48", "38 60 42", "37 52 38", "36 43 32", "35 33 28"]}, "ippsc": {"columns": ["SGT", "SSG"], "rows": ["70-79 40 50", "80-89 100 75", "90-100 160 110"]}, "aftpts": {"rows": ["300-304 1", "305-309 3", "310-314 6", "315-319 9", "320-324 12", "325-329 15", "330-334 18", "335-339 21", "340-344 24", "345-349 27", "350-354 30", "355-359 33", "360-364 36", "365-369 39", "370-374 42", "375-379 45", "380-384 48", "385-389 51", "390-394 54", "395-399 57", "400-404 60", "405-409 63", "410-414 66", "415-419 69", "420-424 72", "425-429 75", "430-434 78", "435-439 81", "440-444 84", "445-449 87", "450-454 90", "455-459 93", "460-464 96", "465-469 99", "470-474 102", "475-479 105", "480-484 108", "485-489 111", "490-494 114", "495-499 117", "500 120"]}}, "checks": [{"when": "(card == \"rifle\" and hits > 40) or (card == \"pistol\" and hits > 30) or (card == \"pistolval\" and hits > 40) or (card == \"sniper\" and hits > 200) or (card == \"lepistol\" and hits > 50) or (card == \"ippsc\" and hits > 100)", "text": "That is more than the scorecard allows. Check the weapon card or the number of hits."}, {"when": "aft > 0 and aft < 300", "text": "A total under 300 is not a passing record test, so it earns no points."}], "results": [{"id": "c1", "label": "cap", "formula": "if(grade == \"SGT\", 160, 110)", "hidden": true}, {"id": "c3", "label": "cap", "formula": "if(grade == \"SGT\", 145, 165)", "hidden": true}, {"id": "c4", "label": "cap", "formula": "if(grade == \"SGT\", 240, 245)", "hidden": true}, {"id": "c5", "label": "cap", "formula": "if(grade == \"SGT\", 135, 160)", "hidden": true}, {"id": "cr", "label": "cap", "formula": "if(grade == \"SGT\", 110, 115)", "hidden": true}, {"id": "w", "label": "w", "formula": "if(card == \"none\", 0, if(card == \"rifle\", if(hits < 23 or hits > 40, 0, rifle(hits, grade)), if(card == \"pistol\", if(hits < 21 or hits > 30, 0, pistol(hits, grade)), if(card == \"pistolval\", if(hits < 24 or hits > 40, 0, pistolval(hits, grade)), if(card == \"sniper\", if(hits < 139 or hits > 200, 0, sniper(hits, grade)), if(card == \"lepistol\", if(hits < 35 or hits > 50, 0, lepistol(hits, grade)), if(card == \"ippsc\", if(hits < 70 or hits > 100, 0, ippsc(hits, grade)), 0)))))))", "hidden": true}, {"id": "f", "label": "f", "formula": "if(aft < 300, 0, aftpts(aft))", "hidden": true}, {"id": "aw", "label": "aw", "formula": "min(big + a20 * 20 + a10 * 10 + badge + min(coa * 5, 20), c3)", "hidden": true}, {"id": "res", "label": "res", "formula": "min(weeks * 4 + tough * 40, cr)", "hidden": true}, {"id": "me", "label": "me", "formula": "min(if(pme == \"no\", 0, if(pme == \"grad\", 150, if(pme == \"list\", 170, 190))) + res + min(floor(online / 5), 90), c4)", "hidden": true}, {"id": "ce", "label": "ce", "formula": "min(sh * 2 + if(degree == \"yes\", 20, 0) + min(cert, 5) * 10 + if(lang == \"yes\", 25, 0), c5)", "hidden": true}, {"id": "r1", "label": "r", "formula": "c1 - w", "hidden": true, "decimals": 0}, {"id": "r2", "label": "r", "formula": "120 - f", "hidden": true, "decimals": 0}, {"id": "r3", "label": "r", "formula": "c3 - aw", "hidden": true, "decimals": 0}, {"id": "r4", "label": "r", "formula": "c4 - me", "hidden": true, "decimals": 0}, {"id": "r5", "label": "r", "formula": "c5 - ce", "hidden": true, "decimals": 0}, {"id": "total", "label": "Your promotion points", "formula": "w + f + aw + me + ce + if(abn == \"jm\", 40, if(abn == \"para\", 20, 0))", "decimals": 0, "note": "The five areas together stop at 800. An airborne advantage is added on top."}, {"id": "room", "label": "room", "formula": "max(r1, r2, r3, r4, r5)", "hidden": true, "decimals": 0}, {"id": "most", "label": "Most room left", "formula": "if(room == 0, \"none, all five areas are full\", if(r4 == room, \"military education\", if(r5 == room, \"civilian education\", if(r3 == room, \"awards and badges\", if(r1 == room, \"weapons\", \"Army Fitness Test\")))))", "note": "{room} points are still open there."}, {"id": "o1", "label": "Weapons (cap 160 for SGT, 110 for SSG)", "formula": "w", "decimals": 0, "bands": [{"when": "value >= c1", "badge": "Full", "tone": "yes", "text": "This area is at its cap. More of the same adds nothing."}, {"badge": "Room left", "tone": "maybe", "text": "{r1} points are still open here."}]}, {"id": "o2", "label": "Army Fitness Test (cap 120)", "formula": "f", "decimals": 0, "bands": [{"when": "value >= 120", "badge": "Full", "tone": "yes", "text": "This area is at its cap. More of the same adds nothing."}, {"badge": "Room left", "tone": "maybe", "text": "{r2} points are still open here."}]}, {"id": "o3", "label": "Awards and badges (cap 145 for SGT, 165 for SSG)", "formula": "aw", "decimals": 0, "bands": [{"when": "value >= c3", "badge": "Full", "tone": "yes", "text": "This area is at its cap. More of the same adds nothing."}, {"badge": "Room left", "tone": "maybe", "text": "{r3} points are still open here."}]}, {"id": "o4", "label": "Military education (cap 240 for SGT, 245 for SSG)", "formula": "me", "decimals": 0, "bands": [{"when": "value >= c4", "badge": "Full", "tone": "yes", "text": "This area is at its cap. More of the same adds nothing."}, {"badge": "Room left", "tone": "maybe", "text": "{r4} points are still open here."}]}, {"id": "o5", "label": "Civilian education (cap 135 for SGT, 160 for SSG)", "formula": "ce", "decimals": 0, "bands": [{"when": "value >= c5", "badge": "Full", "tone": "yes", "text": "This area is at its cap. More of the same adds nothing."}, {"badge": "Room left", "tone": "maybe", "text": "{r5} points are still open here."}]}], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43646-AR_600-8-19-000-WEB-1.pdf", "urlLabel": "AR 600-8-19, paragraphs 3-15 to 3-18 (PDF)", "footnote": "StudyDex is not a government site. This is an estimate for practice; the score that counts is the one in your Army record. The airborne advantage sits outside the caps, so a jumpmaster can pass 800 here. Cutoff scores are not in the tool because they change every month."}
  caption: "Built from AR 600-8-19 of March 6, 2026, effective April 6, 2026, paragraphs 3-15 to 3-18 and Tables 3-2 to 3-7."
faq:
  - q: "How many promotion points do you need for SGT?"
    a: "There is no fixed number. The cutoff differs by MOS and component and changes every month. A specialty with open positions can have a low cutoff, while 798 means the Army has no requirement in that MOS for the month. Your own total is what you can influence; the cutoff is not."
  - q: "Do college credits still give promotion points?"
    a: "Yes, 2 points for each semester hour from an accredited school, with quarter hours converted first. A degree completed in the right window adds 20 once. All civilian education together, including certifications and language tests, stops at 135 points for sergeant and 160 for staff sergeant."
  - q: "How many points is an ARCOM or AAM worth?"
    a: "An Army Commendation Medal is worth 20 points and an Army Achievement Medal 10, for each award. A Meritorious Service Medal gives 25 and a Good Conduct Medal 10. The awards area with badges and certificates stops at 145 points for sergeant and 165 for staff sergeant."
  - q: "Do promotion points work the same in the National Guard?"
    a: "Partly. The Guard uses the same 800 administrative points and the same tables, but states fill their own vacancies from yearly lists instead of a national monthly cutoff. For staff sergeant boards a state may add up to 250 leadership points, which makes 1,050 the highest total."
  - q: "Do you get promotion points for SFC?"
    a: "No. The point system ends with promotion to staff sergeant. For sergeant first class and above, a yearly evaluation board reviews the record and places Soldiers on an order of merit list. The same things still matter there, such as evaluations, schools and assignments, but nobody adds them up to 800."
  - q: "Does the airborne advantage count above the cap?"
    a: "Yes. A parachutist in a paid parachute position gets 20 extra points and a jumpmaster 40, and the regulation grants them without regard to the maximum rules. They come on top of the points for the parachute badge itself, which sit inside the awards cap."
---
## How do Army promotion points work?

**You collect up to 800 points in five areas, and you are promoted when your total meets the monthly cutoff for your MOS.** The rule in force is AR 600-8-19 of March 6, 2026, effective April 6, 2026, which replaced the edition of June 21, 2024. It applies the points only to promotion to sergeant (SGT) and staff sergeant (SSG), the semi-centralized system.

| Area | Cap for SGT | Cap for SSG | Paragraph |
|---|---|---|---|
| Weapons qualification | 160 | 110 | 3-15a |
| Army Fitness Test | 120 | 120 | 3-15c |
| Awards, decorations and badges | 145 | 165 | 3-16 |
| Military education | 240 | 245 | 3-17 |
| Civilian education | 135 | 160 | 3-18 |
| Total | 800 | 800 | |

The board does not add points in the Regular Army and the Army Reserve. It decides whether you go on the list, and the points decide when you are picked from it. Promotion to sergeant first class and above works differently: an evaluation board ranks the records, so there is no 800-point total to calculate.

## What earns points in each area?

**Your last rifle or pistol score, your last record AFT, your permanent awards, your courses and your college credits, each at a fixed rate.** The table puts the rates from the regulation side by side.

{{figure:diagram}}

| Area | What it is worth |
|---|---|
| Rifle, 40 targets, valid for 24 months | SGT: 40 hits 160, 36 hits 130, 30 hits 85, 23 hits 33. SSG: 110, 98, 56, 28 |
| AFT total | 500 = 120, 450 = 90, 400 = 60, 350 = 30, 300 = 1 |
| Awards | Bronze Star or Purple Heart 30, MSM 25, ARCOM 20, AAM or Good Conduct Medal 10 |
| Badges | EIB, EFMB or ESB 60; CIB, CMB or CAB 30; skill badges 10, 15 or 20 |
| Certificates of Achievement | 5 each, at most 20 |
| Leader course | 150 for BLC (to SGT) or ALC (to SSG); 20 more on the commandant's list, 40 more for the distinguished graduate |
| Resident courses | 4 per 40-hour week; 40 for Ranger, Special Forces or Sapper. Cap 110 for SGT, 115 for SSG |
| Online courses | 1 per 5 hours, only for whole courses. Cap 90 |
| College | 2 per semester hour, plus 20 for a degree finished in the right window |
| Certifications and language | 10 per approved certification, at most five; 25 for a language test at 1/1 |

{{product:highlighters}}

Print or save that table next to your own record and mark the lines that are missing. The gaps are easier to see on one sheet than in the system.

## How does your AFT score turn into promotion points?

**Every 5 points on the AFT are worth 3 promotion points, from 1 point at 300 to 120 points at 500.** Table 3-4 works in bands, so 450 to 454 all give 90, and 455 gives 93.

The last record test counts, even if an earlier one was better. That makes a rushed retest a risk as well as a chance. You must pass every event to get any points, and a failed record test can take you off the promotion list. Work out the test itself with the [Army fitness test calculator](/study-guides/military-standards/army-fitness-test-calculator), then bring the total back here.

Soldiers with a permanent profile get 60 points for each waived event or passed alternate, according to the regulation. Army Directive 2025-06 names 70 for combat specialties, so ask your S-1 which figure your record shows.

## What is one more course, award or class worth?

**Nothing, if that area is already at its cap; so look at the caps before you plan the next step.** Compare what a common step adds while there is still room:

| Step | Points | Time or limit to check |
|---|---|---|
| One more rifle hit, 30 to 31 (SGT) | 8 | Next record qualification |
| 25 more AFT points, 425 to 450 | 15 | Next record test |
| One 3-hour college class | 6 | Transcript has to be in the record |
| One approved certification | 10 | Five at most |
| One 80-hour resident course | 8 | 110 or 115 resident cap |
| 50 hours of online courses | 10 | 90-point online cap |
| BLC or ALC finished | 150 | On record by the 26th of the month |

The caps inside military education surprise many Soldiers. BLC with 150 points and a full 90 points of online training already reach the 240 cap for sergeant, so a further resident course adds nothing there. For staff sergeant, ALC and online training stop at 240 of 245.

Two rules catch people out. FEMA independent study courses earn no points at all, and an online course counts only when the whole course is finished, not a module of it.

{{product:index-cards}}

Cards are useful for board study, which the points do not measure: regulations, leadership questions and the [Army values](/study-guides/dod-security-training/army-values) you will be asked to explain. The [NCO creed](/study-guides/military-standards/nco-creed) belongs in the same stack.

## When do the points update, and where do you see them?

**The system calculates them from your record, and changes entered by the 26th of a month count for the cutoff on the first of the second month after.** A change dated March 3 therefore counts toward the May 1 cutoff. You read the result on the automated promotion point worksheet in the Army's personnel system.

The points follow the record, so a missing entry is a missing score. Weapons cards and AFT results have to be in the training system, courses in ATRRS, awards and transcripts in the personnel file. A primary weapon must also be assigned to you in the training system, or the weapons area counts zero. Bring mistakes to your S-1 before the 26th. The same habit of checking the paperwork pays off with your [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement).

## Where are the cutoff scores?

**The Human Resources Command publishes them every month by MOS, rank and component, and this page does not repeat them because they change.** A cutoff of 798 means that there are no openings: the regulation uses that figure when a specialty has no requirement. Look for the current list on the [HRC website](https://www.hrc.army.mil/) or ask your S-1.

The Army National Guard does not use a national cutoff. States and territories fill vacancies from their own promotion lists. The same 800 administrative points apply there, and for staff sergeant boards a state may add up to 250 leadership points, for a maximum of 1,050. Ask your state's enlisted promotion office for its yearly instructions. In Army Reserve units (TPU), the points decide the order in which Soldiers are matched to open positions, and no national cutoff applies.

More pages on tests, ranks and standards are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [AR 600-8-19, Enlisted Promotions and Demotions, March 6, 2026](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43646-AR_600-8-19-000-WEB-1.pdf): caps, Tables 3-2 to 3-7 and paragraphs 3-15 to 3-18; timing in 3-3; cutoff of 798; National Guard points in 6-51 to 6-55.
- [Army Directive 2025-06, Army Fitness Test](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43586-ARMY_DIR_2025-06-000-WEB-1.pdf): AFT scores in promotions and permanent profiles.
- [Human Resources Command](https://www.hrc.army.mil/): monthly cutoff scores.

Last checked: December 25, 2026.
