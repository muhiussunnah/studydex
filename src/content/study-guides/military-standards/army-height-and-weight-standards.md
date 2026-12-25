---
title: "Army Height and Weight Standards: The Waist Rule That Replaced the Table"
slug: "army-height-and-weight-standards"
subject: "military-standards"
volume: 14800
publishAt: "2027-01-30T18:12:00.000Z"
updated: "2027-01-30"
answer: "The Army has no height and weight table for serving Soldiers any more. Since July 7, 2026, Army Directive 2026-13 requires a waist-to-height ratio below 0.55: waist at the navel divided by height, cut to three decimals. A Soldier who is 5 ft 10 in tall meets it with a waist of up to 38 inches, at any age, male or female."
metaTitle: "Army Height and Weight Standards: Current Waist Chart"
metaDescription: "Army height and weight standards now mean waist divided by height below 0.55, not a weight table. See the largest waist for each height and check yours."
products: ["fitbit","jump-rope","resistance-bands","index-cards"]
figures:
  diagram: {"alt":"Flow of an Army waist-to-height check in five steps: height in socks to the nearest half inch, waist at the navel three times each rounded down to the half inch, average divided by height and cut to three decimals, a second team the same duty day if the ratio is 0.55 or more, then flag and enrollment in the Army Body Composition Program if it is confirmed. Below, three worked examples for a height of 70 inches: 38.0 passes at 0.542, readings of 38.5, 38.5 and 38.0 pass at 0.547, 38.5 fails at 0.550","caption":"From tape to record. Source: Army Directive 2026-13, EXORD 182-26 Annex A and DA Form 5500 (July 2026). The three examples are our arithmetic.","width":1600,"height":900}
  infographic: {"alt":"Infographic on the Army waist-to-height standard: below 0.55 for every Soldier, at least two checks per calendar year, seven days between a fitness test and the waist check; largest waist by height from 5 ft 0 in to 6 ft 6 in; what ended and what replaced it; what follows a ratio of 0.55 or more; and who is covered or exempt","caption":"The Army standard in force since July 7, 2026, on one page. Sources: Army Directive 2026-13, EXORD 182-26 Annex A, ABCP FAQ.","width":1200,"height":3670}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from Army Directive 2026-13, EXORD 182-26 Annex A and DA Form 5500 (all July 2026)."
  props: {"title":"Army waist-to-height check","prompt":"Enter your height and up to three waist readings, as on DA Form 5500.","inputs":[{"id":"height","label":"Height in socks","unit":"in","feet":true,"min":48,"max":84,"help":"Rounded to the nearest half inch."},{"id":"w1","label":"Waist, first reading (at the navel)","unit":"in","min":20,"max":70,"help":"The tool rounds each reading down to the half inch, as the rule does."},{"id":"w2","label":"Second reading","unit":"in","min":20,"max":70,"emptyAs":0,"help":"Leave empty if you only have one."},{"id":"w3","label":"Third reading","unit":"in","min":20,"max":70,"emptyAs":0,"help":"Leave empty if you only have one."}],"checks":[{"when":"max(w1, if(w2 > 0, w2, w1), if(w3 > 0, w3, w1)) - min(w1, if(w2 > 0, w2, w1), if(w3 > 0, w3, w1)) > 1","text":"One reading is more than an inch away from another. The Army guidance calls for an extra measurement: enter the three that lie closest together."}],"results":[{"id":"h","label":"Height used","formula":"round(height * 2, 0) / 2","hidden":true},{"id":"avg","label":"Average waist, three decimals","formula":"round(if(w2 > 0 and w3 > 0, ((floor(w1 * 2) / 2) + (floor(w2 * 2) / 2) + (floor(w3 * 2) / 2)) / 3, if(w2 > 0, ((floor(w1 * 2) / 2) + (floor(w2 * 2) / 2)) / 2, if(w3 > 0, ((floor(w1 * 2) / 2) + (floor(w3 * 2) / 2)) / 2, (floor(w1 * 2) / 2)))), 3)","decimals":3,"unit":"in"},{"id":"most","label":"Largest waist in the Army table for this height","formula":"ceil(round(h * 1.1, 6), 0) / 2 - 0.5","hidden":true},{"id":"ratio","label":"Waist-to-height ratio","formula":"floor(avg / h, 3)","decimals":3,"bands":[{"when":"value < 0.55","badge":"Meets the standard","tone":"yes","text":"The ratio is below 0.55. It goes on DA Form 5500 and into ATIS, and the next check follows within the calendar-year schedule."},{"badge":"Confirmation needed","tone":"no","text":"0.55 or more. A different team has to measure again the same duty day before the commander acts. If it is confirmed: flag code K and enrollment in the Army Body Composition Program."}]},{"id":"shown","label":"Largest waist in the Army table for this height","formula":"most","decimals":1,"unit":"in","note":"From figure B-1. An average of three readings can fall between two half inches, so the ratio decides."}],"url":"https://www.army.mil/e2/downloads/rv7/tyf/EXORD_182-26_Annex_A.pdf","urlLabel":"EXORD 182-26 Annex A, measuring rules and waist table (PDF)","footnote":"StudyDex is not a government site. This is an estimate for practice, not medical advice: the record is what your unit measures and writes down."}
faq:
  - q: "What is the maximum waist for a 5 ft 10 in Soldier?"
    a: "38 inches in the Army's table. At a height of 70 inches, 38.0 gives a ratio of 0.542, which meets the standard, and 38.5 gives exactly 0.550, which does not. The record uses the average of three readings, so an average of 38.33 (ratio 0.547) also meets it."
  - q: "How often does the Army check body composition?"
    a: "At least twice per calendar year for every Soldier. A commander can also order a check at any time if there is concern that a Soldier does not meet the standard. Units leave at least seven days between a fitness test, AFT or CFT, and the waist measurement, unless urgent operational needs require otherwise."
  - q: "Does the Army still use BMI or a maximum weight?"
    a: "Not for serving Soldiers. The directive discontinued the screening tables, which were based on height, weight, age and sex, and made the waist-to-height ratio the only authorized measure. Body weight is not part of the calculation. The rules for people who want to enlist are separate; ask a recruiter which chart applies."
  - q: "Does a 465 on the AFT get you out of the waist check?"
    a: "No. That exemption came from Army Directive 2025-17 of September 2025 and was rescinded on July 7, 2026. The current directive says no Army Fitness Test score exempts a Soldier from the ratio, so a high scorer is measured, recorded and, at 0.55 or more, enrolled like everyone else."
  - q: "Can you be separated for failing the waist-to-height standard?"
    a: "Not yet, under the rule as checked on December 25, 2026. Units may initiate separation, but no Soldier is separated until Headquarters finishes a 180-day assessment and issues guidance. That period ends around January 3, 2027 by our count, so check army.mil or your unit for a newer message before relying on this."
  - q: "Do ROTC and West Point cadets have to meet it?"
    a: "Yes. The directive names all cadets of the United States Military Academy and Senior ROTC, all retention actions, and all military schools and institutional training courses. Graduation rules for schools are set in AR 350-1, so a course can add its own procedure around the same 0.55 line."
  - q: "Who takes the measurement?"
    a: "A two-person team: one places the tape and reads it, the other checks position and tension and writes the numbers down. Team members are NCOs or higher, or trained Army civilians, of the same sex as the Soldier. If nobody of the same sex is trained, a same-sex Soldier must be present to observe."
---
## What are the Army height and weight standards now?

**There is no weight limit by height for serving Soldiers. The standard is a waist-to-height ratio below 0.55: waist at the navel divided by height, both in inches.** Army Directive 2026-13 put it in force on July 7, 2026, discontinued the height and weight screening tables and made the ratio the only authorized body composition measure. The line is the same for every age and for men and women.

| Topic | Before July 7, 2026 (no longer in force) | Rule in force |
|---|---|---|
| First check | Weight against a table by height, age and sex | Waist divided by height, below 0.55 |
| Second method | Tape test for body fat, limits from 20% to 36% | None. No other method may challenge the ratio |
| Exemption by fitness score | 465 or more on the AFT | None |
| Worksheet | DA Form 5500 (men), DA Form 5501 (women) | DA Form 5500, July 2026, for everyone |
| Program progress | Monthly assessments with minimum progress | Removed as soon as the Soldier meets 0.55 |

AR 600-9 of July 16, 2019 still covers what the directive does not change, for example counseling. The old weight table in its appendix B does not apply any more, so a chart that lists pounds for your height is history. If you came for the body fat percentage, the [Army body fat calculator](/study-guides/military-standards/army-body-fat-calculator) runs the retired formula and explains when it ended. Other services measure differently; the [military standards hub](/study-guides/military-standards) lists each one.

## How does the Army measure waist-to-height ratio?

A two-person team measures height in socks, to the nearest half inch, and the waist at the navel three times, each reading rounded down to the half inch. The average waist is divided by height, and everything after the third decimal is dropped, so 0.549888 becomes 0.549 and meets the standard.

{{figure:diagram}}

The details come from Annex A of EXORD 182-26 and the form itself:

- **Tape:** fiberglass, not cloth or steel, level with the floor, starting at the Soldier's right side, touching the skin without pressing into it.
- **Clothing:** physical fitness trunks, T-shirt and socks. Taking the shirt off is the Soldier's choice. Garments that bind the abdomen are not allowed.
- **Readings that differ:** if one is more than an inch away from the others, the team measures again and averages the three closest. Annex A writes that average to the nearest half inch, while DA Form 5500 asks for three decimals; the calculator follows the form.
- **No visible navel:** the guidance gives a mark two inches above the hip bone as the substitute.
- **Timing:** at least seven days between an AFT or CFT and the waist check, unless urgent operational needs require otherwise.

One detail helps you read your own form. The waist table moves in half inches, but DA Form 5500 averages three readings to three decimals. At 70 inches tall, readings of 38.5, 38.5 and 38.0 average 38.333, a ratio of 0.547, although 38.5 alone would be 0.550. That is why the calculator asks for all three.

## What is the maximum waist for your height?

Multiply your height by 0.55: the waist has to stay under that number, and in half inches that gives the figures below. We computed each row and compared all 72 heights in the Army's own figure B-1, from 48 to 83.5 inches, with the same formula. Every one matched.

| Height | Inches | Largest waist that meets it | Ratio | Half an inch more |
|---|---|---|---|---|
| 4 ft 10 in | 58 | 31.5 in | 0.543 | 32.0 in = 0.551 |
| 4 ft 11 in | 59 | 32.0 in | 0.542 | 32.5 in = 0.550 |
| 5 ft 0 in | 60 | 32.5 in | 0.541 | 33.0 in = 0.550 |
| 5 ft 1 in | 61 | 33.5 in | 0.549 | 34.0 in = 0.557 |
| 5 ft 2 in | 62 | 34.0 in | 0.548 | 34.5 in = 0.556 |
| 5 ft 3 in | 63 | 34.5 in | 0.547 | 35.0 in = 0.555 |
| 5 ft 4 in | 64 | 35.0 in | 0.546 | 35.5 in = 0.554 |
| 5 ft 5 in | 65 | 35.5 in | 0.546 | 36.0 in = 0.553 |
| 5 ft 6 in | 66 | 36.0 in | 0.545 | 36.5 in = 0.553 |
| 5 ft 7 in | 67 | 36.5 in | 0.544 | 37.0 in = 0.552 |
| 5 ft 8 in | 68 | 37.0 in | 0.544 | 37.5 in = 0.551 |
| 5 ft 9 in | 69 | 37.5 in | 0.543 | 38.0 in = 0.550 |
| 5 ft 10 in | 70 | 38.0 in | 0.542 | 38.5 in = 0.550 |
| 5 ft 11 in | 71 | 39.0 in | 0.549 | 39.5 in = 0.556 |
| 6 ft 0 in | 72 | 39.5 in | 0.548 | 40.0 in = 0.555 |
| 6 ft 1 in | 73 | 40.0 in | 0.547 | 40.5 in = 0.554 |
| 6 ft 2 in | 74 | 40.5 in | 0.547 | 41.0 in = 0.554 |
| 6 ft 3 in | 75 | 41.0 in | 0.546 | 41.5 in = 0.553 |
| 6 ft 4 in | 76 | 41.5 in | 0.546 | 42.0 in = 0.552 |
| 6 ft 5 in | 77 | 42.0 in | 0.545 | 42.5 in = 0.551 |
| 6 ft 6 in | 78 | 42.5 in | 0.544 | 43.0 in = 0.551 |
| 6 ft 7 in | 79 | 43.0 in | 0.544 | 43.5 in = 0.550 |
| 6 ft 8 in | 80 | 43.5 in | 0.543 | 44.0 in = 0.550 |

Heights with a half inch have their own row in the Army table: 70.5 inches allows 38.5, for example, and 72.5 allows 39.5. To see your line at home, a card with your height and your waist figure is enough, since the number does not change with age.

{{product:index-cards}}

## What happens if a Soldier measures 0.55 or more?

Nothing is final after the first measurement. A different team has to repeat it the same duty day, before the commander takes any action. If the second result is also 0.55 or more, the Soldier is flagged with code K, which does not transfer to a new unit, and enrolled in the Army Body Composition Program.

After that, the directive changed several steps:

1. For Regular Army and Active Guard Reserve Soldiers the commander requests a medical exam, to rule out a condition behind the result. Other Guard and Reserve Soldiers may request one at their own expense.
2. Monthly assessments and minimum progress are gone. The commander decides when to measure again.
3. The Soldier leaves the program as soon as the ratio is below 0.55.
4. Units may initiate separation, but no Soldier is separated until Headquarters completes a 180-day assessment and issues guidance.

We count the 180 days to around January 3, 2027. The Army had not published a result on December 25, 2026, the day this page was checked, so confirm that point with your unit.

A Soldier in the program works with the unit fitness leader and medical staff, not with a web page. What helps any plan is regularity: see why [a consistent training schedule matters](/study-guides/fitness-pe/why-is-it-important-to-create-a-consistent-schedule) and why [a physically active job is not enough by itself](/study-guides/fitness-pe/why-does-a-physically-active-job-not-guarantee-better-physical). A tracker is one way to log agreed sessions and heart-rate minutes.

{{product:fitbit}}

## Who has to meet the standard, and who is exempt?

The directive covers the Regular Army, the Army National Guard, the Army Reserve, all West Point and Senior ROTC cadets, all retention actions and all military schools. Everyone had to have a ratio on record within 90 days of the directive.

Exemptions are medical, not based on fitness scores. The July 2026 FAQ says the existing exemptions for pregnant and postpartum Soldiers remain. AR 600-9 also lists Soldiers with major limb loss, those hospitalized for 30 days or more, and those continued on active duty or in the Reserve after a disability decision. A commander confirms which one applies.

Leaders are directly responsible for quality control now; the separate program NCO is no longer required. Measuring people correctly and privately is also a matter of respect, one of the [seven Army values](/study-guides/dod-security-training/army-values).

## What are the height and weight requirements to join the Army?

This page cannot settle that, because the public sources did not agree when we checked. Search results for the Army's recruiting site, which did not load for us, describe a waist-to-height ratio below 0.55 for applicants, with a fitness course for some who miss it. Military.com reported that applicants are still screened at the entrance processing station against accession tables under DoD Instruction 6130.03.

Ask a recruiter which chart is used on the day you are measured. AR 600-9 also gave new Soldiers six months from entry before the retention standard applied, and we found no update of that point.

{{figure:infographic}}

## Sources

- [Army Directive 2026-13, Army Body Composition Program and Standards (July 2026)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN47030-ARMY_DIR_2026-13-000-WEB-1.pdf)
- [EXORD 182-26 Annex A, measuring procedure and maximum waist table (July 7, 2026)](https://www.army.mil/e2/downloads/rv7/tyf/EXORD_182-26_Annex_A.pdf)
- [ABCP and Standards FAQ (effective July 7, 2026)](https://www.army.mil/e2/downloads/rv7/tyf/ABCP_FAQ.pdf)
- [DA Form 5500 (July 2026)](https://www.army.mil/e2/downloads/rv7/tyf/DA_FORM_5500.pdf)
- [U.S. Army news on the new standard (July 7, 2026)](https://www.army.mil/article/293753)
- [AR 600-9, The Army Body Composition Program (July 16, 2019)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43120-AR_600-9-001-WEB-3.pdf)
- [HPRC, Body Fat Standards by Service Branch (November 2026)](https://www.hprc-online.org/sites/default/files/document/HPRC_NUT_UPDATE_ART_Body_fat_standards_by_service_508.pdf)
- [goarmy.com, requirements to join (page to check with your recruiter)](https://www.goarmy.com/how-to-join/requirements)

Last checked: December 25, 2026.
