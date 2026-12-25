---
title: "Army Body Fat Calculator: The Last Tape Formula and What Counts Now"
slug: "army-body-fat-calculator"
subject: "military-standards"
volume: 18100
publishAt: "2027-01-27T21:21:00.000Z"
updated: "2027-01-27"
answer: "The Army no longer uses body fat percentage. Since July 7, 2026, Army Directive 2026-13 has one standard: waist at the navel divided by height must be below 0.55. This calculator still runs the Army's last tape equation, the one-site method of June 2023, and shows the old age limit beside it for information only."
metaTitle: "Army Body Fat Calculator: Last Formula and Current Rule"
metaDescription: "The Army ended body fat tests on July 7, 2026: the standard is waist divided by height, below 0.55. Run the last tape formula and see the old limits."
products: ["fitbit","jump-rope","resistance-bands","index-cards"]
figures:
  diagram: {"alt":"Worked example of the retired Army one-site body fat equation for a man of 200 lb with a 36 inch waist: 1.99 times 36 is 71.64, minus 0.12 times 200 leaves 47.64, minus 26.97 gives 20.67, which rounds to 21 percent. A table below lists the three Army methods: neck, waist and hip tape until June 2023, one-site tape until July 7, 2026, and waist-to-height ratio below 0.55 since then","caption":"The one-site equation step by step, and what replaced it. Sources: British Journal of Nutrition paper citing DA Forms 5500 and 5501 (2023), AR 600-9 (2019), Army Directive 2026-13 (2026). The example person is ours.","width":1600,"height":900}
  infographic: {"alt":"Infographic on Army body fat rules: the standard is a waist-to-height ratio below 0.55 since July 7, 2026; the retired age limits of 20, 22, 24 and 26 percent for men and 30, 32, 34 and 36 percent for women; old and new rule side by side; the waist that matched each old limit for a 5 ft 10 in man of 200 lb and a 5 ft 4 in woman of 160 lb; and how far a tape estimate can miss","caption":"The retired body fat rule next to the rule in force. Sources: Army Directive 2026-13, AR 600-9 (July 16, 2019), British Journal of Nutrition. Waist comparisons are our arithmetic.","width":1200,"height":3612}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from Army Directive 2026-13 and the ABCP FAQ (July 2026), the 2023 one-site equations as printed in the British Journal of Nutrition, and AR 600-9 table B-2 (July 16, 2019)."
  props: {"title":"Army body fat estimate and current standard","prompt":"Enter your numbers. The first result is the rule in force; the rest shows the retired body fat method.","inputs":[{"id":"sex","label":"Sex","options":[{"label":"Male","value":"M"},{"label":"Female","value":"F"}]},{"id":"age","label":"Age","min":17,"max":70,"whole":true},{"id":"waist","label":"Waist at the navel","unit":"in","min":22,"max":65,"help":"Average of three readings, each rounded down to the half inch."},{"id":"weight","label":"Body weight","unit":"lb","min":80,"max":400},{"id":"height","label":"Height","unit":"in","feet":true,"min":48,"max":84,"optional":true,"help":"Needed for the ratio that counts now."}],"tables":{"old_limit":{"columns":["M","F"],"rows":["17-20 20 30","21-27 22 32","28-39 24 34","40+ 26 36"]}},"checks":[{"when":"if(sex == \"M\", 1.99 * waist - 0.12 * weight - 26.97, 1.27 * waist - 0.015 * weight - 9.15) < 2","text":"These numbers are outside what a tape equation can estimate. Check the waist and the weight."}],"results":[{"id":"ratio","label":"Waist-to-height ratio: the only Army standard now","formula":"floor(waist / height, 3)","decimals":3,"bands":[{"when":"value < 0.55","badge":"Meets the 0.55 standard","tone":"yes","text":"Below 0.55 is the whole requirement. No age group, no weight table, no body fat step."},{"badge":"0.55 or more","tone":"no","text":"A different team has to measure again the same duty day. If it is still 0.55 or more, the Soldier is flagged and enrolled in the Army Body Composition Program."}]},{"id":"old","label":"Old limit","formula":"old_limit(age, sex)","decimals":0,"hidden":true},{"id":"fat","label":"Body fat by the last Army equation (retired July 7, 2026)","formula":"round(if(sex == \"M\", 1.99 * waist - 0.12 * weight - 26.97, 1.27 * waist - 0.015 * weight - 9.15), 1)","decimals":1,"unit":"%","bands":[{"when":"round(value, 0) <= old","badge":"Within the old limit","tone":"maybe","text":"For information only: rounded to a whole percent and compared with the old limit of {old}%. It decides nothing today."},{"badge":"Over the old limit","tone":"maybe","text":"For information only: rounded to a whole percent and compared with the old limit of {old}%. It decides nothing today."}]},{"id":"shown","label":"Old AR 600-9 limit at this age (no longer in force)","formula":"old","decimals":0,"unit":"%"}],"url":"https://www.army.mil/e2/downloads/rv7/tyf/ABCP_FAQ.pdf","urlLabel":"Army Body Composition Program FAQ (PDF)","footnote":"StudyDex is not a government site. This is an estimate for practice, not medical advice: the record is what your unit measures and writes down."}
faq:
  - q: "Is the Army tape test gone for good?"
    a: "It is gone under the rule in force. Army Directive 2026-13 rescinded AD 2023-11, the one-site tape directive, and bars any other body fat method for challenging a ratio. The Army ordered a 180-day assessment of the new standard, so its details can still change; no return of the tape had been announced when this page was checked."
  - q: "Can a Soldier ask for a DEXA scan or Bod Pod instead?"
    a: "No. The directive says no secondary or supplemental body composition method may be used to challenge the waist-to-height result. Between June 2023 and July 2026 a Soldier who failed the tape could ask for a supplemental assessment, which is why older pages still mention those machines. The only second look now is a confirmation measurement by a different team."
  - q: "Does a high AFT score still exempt you from body fat rules?"
    a: "No. Two exemptions existed: 540 points on the old ACFT (AD 2023-08, March 2023) and 465 on the Army Fitness Test (AD 2025-17, September 2025). Army Directive 2026-13 rescinded both on July 7, 2026, and states that no AFT score exempts a Soldier from the waist-to-height standard."
  - q: "Which form records body composition now?"
    a: "DA Form 5500, in the July 2026 edition, for men and women. It has room for the three waist readings, their average, the ratio and a confirmation measurement. DA Form 5501, the old worksheet for women, was rescinded. Leaders also enter the ratio in the Army Training Information System (ATIS)."
  - q: "Do the Guard and Reserve follow the same rule?"
    a: "Yes. The directive covers the Regular Army, the Army National Guard and the Army Reserve, plus West Point and Senior ROTC cadets. One difference is the medical exam after enrollment: commanders request it for active and Active Guard Reserve Soldiers, while other Guard and Reserve Soldiers may request one at their own expense."
  - q: "Were pregnant Soldiers taped under the old rule?"
    a: "No. AR 600-9 exempted pregnant and postpartum Soldiers from the body fat standard, and the July 2026 FAQ says the existing medical exemptions stay in effect under the new one. The length of the postpartum exemption is set outside the directive, so confirm the current date with your unit or medical provider."
---
## Does the Army still use a body fat standard?

**No. Since July 7, 2026, the Army measures one thing: waist at the navel divided by height, which has to be below 0.55.** Army Directive 2026-13 discontinued the height and weight tables, the tape test and every other body fat method. A ratio of .549 passes and .550 does not, for every age and for both sexes.

The calculator above therefore gives two answers. The ratio is the rule in force. The body fat percentage comes from the Army's last tape equation and is there because people still look for it, in old counseling statements, in unit spreadsheets and on calculator sites that were never updated.

| Period | What the Army measured | Document |
|---|---|---|
| Until June 2023 | Men: neck and abdomen. Women: neck, waist and hip. Both with height | AR 600-9 (July 16, 2019) |
| From June 9, 2023 | One site: abdomen at the navel, plus body weight. It became the only tape method after a 12-month transition | AD 2023-11 |
| From March 15, 2023 | No body fat check for 540 or more points on the ACFT | AD 2023-08 |
| From September 4, 2025 | No body fat check for 465 or more points on the AFT | AD 2025-17 |
| Since July 7, 2026 | Waist divided by height, below 0.55, no exemption by score | AD 2026-13, which rescinded the three above |

The rest of the [military standards guides](/study-guides/military-standards) follow the same approach: the rule in force first, the old one clearly labelled.

## How did the Army's last body fat formula work?

The one-site equation needed two numbers, the abdomen at the navel in inches and body weight in pounds. For men, body fat % = (1.99 x abdomen) - (0.12 x weight) - 26.97. For women, body fat % = (1.27 x abdomen) - (0.015 x weight) - 9.15. It was in use from June 2023 to July 7, 2026.

{{figure:diagram}}

Body weight has a minus sign, which surprises people: at the same waist, a heavier Soldier got a lower estimate, because the equation in effect counts the extra weight as lean mass. Two examples show the arithmetic:

- **Man, 200 lb, 36 in:** 71.64 - 24.00 - 26.97 = 20.67, so 21%.
- **Woman, 160 lb, 34 in:** 43.18 - 2.40 - 9.15 = 31.63, so 32%.

The equations are printed in a peer-reviewed test of the method, which cites the 2023 editions of DA Forms 5500 and 5501. In that study of 96 adults the one-site method came out 1.3 percentage points above a four-compartment laboratory model on average, but for a single person the gap could be roughly 9 points in either direction. A tape percentage was always an estimate, and two decimals never made it exact.

## What were the old Army body fat limits by age?

These limits are **no longer in force. They ended on July 7, 2026.** They come from table B-2 of AR 600-9 and applied mainly to Soldiers who were over the screening weight for their height.

| Age group (retired) | Men, maximum | Women, maximum |
|---|---|---|
| 17 to 20 | 20% | 30% |
| 21 to 27 | 22% | 32% |
| 28 to 39 | 24% | 34% |
| 40 and older | 26% | 36% |

AR 600-9 told units to round the result to the nearest whole percent, so the calculator compares the rounded figure with the limit. The regulation itself still governs whatever the directive does not change, such as counseling and flagging, until the Army publishes a new version.

## Is the new Army rule stricter than the old one?

It depends on age and sex, because the old limit rose with age and the new one does not. We turned each old limit into the waist it stood for, with the one-site equation, for one man and one woman who were both above the old screening weight.

| Old limit by age | Man, 5 ft 10 in, 200 lb: old waist line | Woman, 5 ft 4 in, 160 lb: old waist line |
|---|---|---|
| 17 to 20 | 35.7 in | 32.7 in |
| 21 to 27 | 36.7 in | 34.3 in |
| 28 to 39 | 37.7 in | 35.9 in |
| 40 and older | 38.7 in | 37.4 in |
| **Rule now, all ages** | **38.0 in** | **35.0 in** |

For this man the new line is looser until age 40 and tighter after that. For this woman it is looser below 28 and tighter from 28 on. Other heights and weights give other figures, so treat the table as an illustration and use the calculator for your own numbers. The old column is our arithmetic; the last row is from the Army's waist table.

## Why do Army body fat calculators give different results?

Many online calculators still run the neck-based equation that the one-site method replaced in 2023, and some add the one-site equation without saying that it ended. The same person gets a different percentage from each.

| Same man: 5 ft 10 in, 200 lb, neck 16 in, waist 36 in | Result | Status |
|---|---|---|
| Neck and waist equation from AR 600-9 (2019) | 19% | Replaced from June 2023 |
| One-site equation (2023) | 21% | Retired July 7, 2026 |
| Waist-to-height ratio | 0.514 | In force: below 0.55 |

If a site asks for your neck or hips and calls the answer the Army standard, it is showing a rule that ended. A page that still offers a pass at 465 AFT points is out of date too.

## What should you do with the number?

Use it to read old paperwork, not to predict a result. For the record, your unit measures the waist three times, averages the readings and writes the ratio on DA Form 5500. You can write the 0.55 rule and the rounding on a flashcard while the change is still new to your team.

{{product:index-cards}}

Commanders can direct a check at any time, and the directive asks for at least seven days between a fitness test and a waist measurement. Units may start separation action for a failed program, but no Soldier is separated until the Army finishes a 180-day assessment and issues guidance. By our count that period ends around January 3, 2027. No result had been published on the day this page was checked.

Talk to your unit fitness leader or medical staff before you change your training. A job on your feet is not a training plan, as our page on why [a physically active job does not guarantee better fitness](/study-guides/fitness-pe/why-does-a-physically-active-job-not-guarantee-better-physical) explains, and a [consistent training schedule](/study-guides/fitness-pe/why-is-it-important-to-create-a-consistent-schedule) is easier to keep when you can see it. A basic tracker logs the sessions and heart rate that you and your fitness leader agree on.

{{product:fitbit}}

Leaders handle these results with respect, one of the seven [Army values](/study-guides/dod-security-training/army-values): the number describes a measurement, not a person.

{{figure:infographic}}

## Sources

- [Army Directive 2026-13, Army Body Composition Program and Standards (July 2026)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN47030-ARMY_DIR_2026-13-000-WEB-1.pdf)
- [U.S. Army, ABCP and Standards FAQ (effective July 7, 2026)](https://www.army.mil/e2/downloads/rv7/tyf/ABCP_FAQ.pdf)
- [U.S. Army, EXORD 182-26 Annex A, measurement guidance and waist table (July 7, 2026)](https://www.army.mil/e2/downloads/rv7/tyf/EXORD_182-26_Annex_A.pdf)
- [DA Form 5500 (July 2026)](https://www.army.mil/e2/downloads/rv7/tyf/DA_FORM_5500.pdf)
- [AR 600-9, The Army Body Composition Program (July 16, 2019), tables B-1, B-2 and B-5](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43120-AR_600-9-001-WEB-3.pdf)
- [U.S. Army, announcement of the one-site tape test (June 12, 2023)](https://www.army.mil/article/267486)
- [British Journal of Nutrition, evaluation of the US Army one-site method (equations and error)](https://www.cambridge.org/core/journals/british-journal-of-nutrition/article/body-composition-estimation-from-mobile-phone-threedimensional-imaging-evaluation-of-the-usa-army-onesite-method/D11960D247E6FEFD544C0893BD990FD1)

Last checked: December 25, 2026.
