---
title: "Navy Body Fat Calculator: The Two-Step BCA With the Current Tables"
slug: "navy-body-fat-calculator"
subject: "military-standards"
volume: 6600
publishAt: "2027-02-01T16:26:00.000Z"
updated: "2027-02-01"
answer: "The Navy checks body composition in two steps. Step 1 divides the waist by the height: 0.5499 or less is within standards and ends the check. Only a Sailor at 0.55 or more goes to step 2, a body fat estimate from height, waist and weight, with limits of 26% for men and 36% for women at every age."
metaTitle: "Navy Body Fat Calculator: Two-Step BCA, Current Tables"
metaDescription: "The Navy body fat limit is 26% for men and 36% for women, and it only applies above a 0.5499 waist-to-height ratio. Run both steps and the classic formula."
products: ["fitbit","resistance-bands","jump-rope","index-cards"]
figures:
  diagram: {"alt":"The Navy body composition assessment in two steps. Step 1: waist divided by height, 0.5499 or less is within standards. Step 2, only at 0.5500 or more: height minus waist and body weight are read in Table-2 for men or Table-3 for women, with limits of 26 and 36 percent. A table shows the smallest height minus waist that stays within the limit at 140, 160, 180, 200, 220 and 240 pounds for men and women","caption":"Both steps and the step 2 cut-off at six body weights. Source: Physical Readiness Program Guide-4, June 2026, Table-1 to Table-3. We read the cut-offs from every printed cell.","width":1600,"height":900}
  infographic: {"alt":"Infographic on Navy body fat rules: limits of 26 percent for men and 36 percent for women; one example man measured by the current Navy tables, the Army one-site equation and the classic neck and waist equation with three different results; how height, waist, weight and ratio are rounded, with the change for height on January 1, 2027; the dates around the fitness test; what the performance exemption asks for; and the methods that are not accepted","caption":"The current Navy method next to the older formulas, with the rounding rules. Sources: Guide-1 (August 2026), Guide-4 (June 2026), DoDI 1308.3 (2002). Example values are our arithmetic.","width":1200,"height":3424}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Navy's Physical Readiness Program Guide-4 (June 2026), Table-1 to Table-3. Height rounding from January 1, 2027 follows the Navy notice of December 16, 2026."
  props: {"title":"Navy body composition assessment, step 1 and step 2","prompt":"Enter height, waist and weight. Add the neck (and hip) only if you also want the classic tape formula.","inputs":[{"id":"sex","label":"Sex","options":[{"label":"Male","value":"M"},{"label":"Female","value":"F"}]},{"id":"height","label":"Height without shoes","unit":"in","feet":true,"min":54,"max":84,"help":"Rounded to a half inch: up under the June 2026 guide, down from January 1, 2027."},{"id":"waist","label":"Waist at the navel","unit":"in","min":20,"max":65,"help":"Average of the two closest readings. Rounded down to the half inch."},{"id":"weight","label":"Body weight","unit":"lb","min":80,"max":380,"help":"To the nearest pound. The printed tables cover men from 101 to 380 lb and women from 61 to 300 lb."},{"id":"rule","label":"Date of the assessment","options":[{"label":"From January 1, 2027 (height rounded down)","value":"new"},{"label":"Until December 31, 2026 (height rounded up)","value":"old"}],"default":"new"},{"id":"neck","label":"Neck, for the classic formula","unit":"in","min":10,"max":24,"optional":true},{"id":"hip","label":"Hip, for the classic formula","unit":"in","min":25,"max":70,"optional":true,"showIf":"sex == \"F\""}],"tables":{"need_men":{"rows":["101-109 22","110-119 22.5","120-129 23","130-139 23.5","140-149 24","150-159 24.5","160-170 25","171-180 25.5","181-190 26","191-200 26.5","201-210 27","211-220 27.5","221-230 28","231-240 28.5","241-250 29","251-260 29.5","261-271 30","272-281 30.5","282-291 31","292-301 31.5","302-311 32","312-321 32.5","322-331 33","332-341 33.5","342-351 34","352-361 34.5","362-372 35","373-380 35.5"]},"need_women":{"rows":["61-64 11","65-68 11.5","69-71 12","72-75 12.5","76-78 13","79-82 13.5","83-86 14","87-89 14.5","90-93 15","94-97 15.5","98-100 16","101-104 16.5","105-108 17","109-111 17.5","112-115 18","116-119 18.5","120-122 19","123-126 19.5","127-130 20","131-133 20.5","134-137 21","138-140 21.5","141-144 22","145-148 22.5","149-151 23","152-155 23.5","156-159 24","160-162 24.5","163-166 25","167-170 25.5","171-173 26","174-177 26.5","178-181 27","182-184 27.5","185-188 28","189-191 28.5","192-195 29","196-199 29.5","200-202 30","203-206 30.5","207-210 31","211-213 31.5","214-217 32","218-221 32.5","222-224 33","225-228 33.5","229-232 34","233-235 34.5","236-239 35","240-243 35.5","244-246 36","247-250 36.5","251-253 37","254-257 37.5","258-261 38","262-264 38.5","265-268 39","269-272 39.5","273-275 40","276-279 40.5","280-283 41","284-286 41.5","287-290 42","291-294 42.5","295-297 43","298-300 43.5"]}},"checks":[{"when":"waist >= height - 8","text":"The waist is too close to the height to be right. Check both numbers."}],"results":[{"id":"h","label":"Height used","formula":"if(rule == \"new\", floor(height * 2, 0) / 2, ceil(height * 2, 0) / 2)","hidden":true},{"id":"w","label":"Waist used","formula":"floor(waist * 2, 0) / 2","hidden":true},{"id":"lb","label":"Weight used","formula":"round(weight, 0)","decimals":0,"hidden":true},{"id":"ratio","label":"Step 1: waist-to-height ratio","formula":"floor(w / h, 4)","decimals":4,"bands":[{"when":"value <= 0.5499","badge":"Within standards","tone":"yes","text":"The assessment ends here. No body fat percentage is needed at 0.5499 or less."},{"badge":"Go to step 2","tone":"maybe","text":"0.5500 or more. The body fat estimate decides."}]},{"id":"most","label":"Largest waist that passes step 1 at your height","formula":"ceil(round(h * 1.1, 6), 0) / 2 - 0.5","decimals":1,"unit":"in"},{"id":"diff","label":"Step 2: height minus waist","formula":"h - w","decimals":1,"unit":"in","showIf":"ratio > 0.5499 and ((sex == \"M\" and lb > 100) or (sex == \"F\" and lb <= 300))"},{"id":"needed","label":"Smallest difference within the limit at your weight","formula":"if(sex == \"M\", need_men(lb), need_women(lb))","decimals":1,"unit":"in","hidden":true,"showIf":"ratio > 0.5499 and ((sex == \"M\" and lb > 100) or (sex == \"F\" and lb <= 300))"},{"id":"fat","label":"Step 2: body fat estimate","formula":"if(sex == \"M\", min(max(round(38.699 + 0.03644 * lb - 0.73585 * diff, 0), 16), 28), min(max(round(37.845 + 0.08496 * lb - 0.6195 * diff, 0), 24), 38))","decimals":0,"unit":"%","showIf":"ratio > 0.5499 and ((sex == \"M\" and lb > 100) or (sex == \"F\" and lb <= 300))","note":"The printed tables run from 16% to 28% for men and from 24% to 38% for women, so a result at either end can also mean lower or higher.","bands":[{"when":"diff >= needed","badge":"Within the limit","tone":"yes","text":"At this weight the table needs a height minus waist of at least {needed}."},{"badge":"Over the limit","tone":"no","text":"At this weight the table needs a height minus waist of at least {needed}. The Sailor is recorded as not within standards."}]},{"id":"beyond","label":"Step 2: this weight is outside the printed table","formula":"lb","decimals":0,"unit":"lb","showIf":"ratio > 0.5499 and ((sex == \"M\" and lb <= 100) or (sex == \"F\" and lb > 300))","note":"Guide-4 leaves values outside the tables to PRIMS, the Navy's own system, so there is no estimate here."},{"id":"classic","label":"Classic tape formula (not used by the Navy now)","formula":"if(sex == \"M\", 86.010 * log10(waist - neck) - 70.041 * log10(height) + 36.76, 163.205 * log10(waist + hip - neck) - 97.684 * log10(height) - 78.387)","decimals":1,"unit":"%","note":"The old formula measured a woman's waist at its narrowest point, not at the navel."}],"url":"https://www.mynavyhr.navy.mil/Portals/55/Support/Culture%20Resilience/Physical/Guide-4%20Body%20Composition%20Assessment.pdf","urlLabel":"Guide-4, Body Composition Assessment (MyNavyHR, PDF)","footnote":"StudyDex is not a government site. This is an estimate for practice, not medical advice: the record is what your unit measures and writes down. The percentage is a StudyDex fit that reproduces every printed cell of Table-2 and Table-3; the pass line comes from the cells themselves."}
faq:
  - q: "What is the Navy body fat limit?"
    a: "26% for men and 36% for women, with no age groups. The limit only matters for a Sailor whose waist-to-height ratio is 0.55 or more, because a ratio of 0.5499 or less already counts as within standards. Pages with limits that rise from 22% or 33% by age describe an earlier scale, announced in 2015 with NAVADMIN 178/15."
  - q: "Does the Navy still measure the neck and hips?"
    a: "No. The June 2026 edition of Guide-4 uses height, waist at the navel and body weight. Neck and hip belong to the older tape formula, which DoD printed in its 2002 instruction and which fitness sites still call the Navy method. It can be useful for tracking yourself, but it does not predict an official result."
  - q: "Can a Sailor retake a failed BCA?"
    a: "No. Guide-1 says the first official assessment of a cycle is the only one, and retests are not authorized once it is done. A command may offer unofficial spot checks before that. The body composition result comes first in the cycle, at least 24 hours before the fitness test and no more than 45 days before it."
  - q: "Does a good PRT score cancel a failed BCA?"
    a: "It can save the cycle, not the measurement. With an overall Outstanding-Low or higher and no event below Excellent-Medium, the assessment counts as an overall pass. The body composition result is still recorded as not within standards, and the Sailor still joins the Fitness Enhancement Program. A medical waiver for any event rules the exemption out."
  - q: "Is BMI used in the Navy fitness assessment?"
    a: "No. Guide-4 does not accept BMI, calipers, bioelectrical impedance or underwater weighing in place of the two steps. Weight is recorded for every Sailor, because step 2 needs it and because one of the alternate cardio events uses it in the score, but there is no weight limit by height."
  - q: "What if the weight is not in the table?"
    a: "Table-2 for men covers 101 to 380 pounds and Table-3 for women 61 to 300. Guide-4 leaves combinations outside the printed tables to PRIMS, the Navy's Physical Readiness Information Management System. The calculator stops at the printed range instead of guessing, so ask your Command Fitness Leader to enter the measurements."
---
## How does the Navy calculate body fat now?

**The Navy estimates body fat from three numbers, height, waist at the navel and body weight, and only for Sailors whose waist-to-height ratio is 0.55 or more. The limits are 26% for men and 36% for women, whatever the age.** The rules are in Guide-4 of the Physical Readiness Program, June 2026 edition, under OPNAVINST 6110.1L. The two-step check replaced the older weight-for-height screen and neck, waist and hip tape in January 2026. A new set of 12 program guides takes effect on January 1, 2027, and one change in it touches this calculation: how the height is rounded.

That makes the well-known "Navy body fat formula" on fitness sites a retired one. The calculator offers it as an extra line for people who track themselves with it, but no command uses it for the record. The [Army body fat calculator](/study-guides/military-standards/army-body-fat-calculator) covers the opposite case: the Army dropped the percentage altogether, while the Navy keeps it as a second chance.

## What are the two steps of the Navy BCA?

Step 1 is the waist-to-height ratio. The waist is rounded down to the half inch, the height is rounded to a half inch as well, the result is cut to four decimals, and 0.5499 or less is within standards. Step 2 follows only at 0.5500 or more: the height minus the waist, together with the weight, points to a body fat percentage in a printed table.

{{figure:diagram}}

| | Step 1 | Step 2 |
|---|---|---|
| Question | Is the waist less than 55% of the height? | Is the estimate within 26% (men) or 36% (women)? |
| Needs | Waist, height | Waist, height, weight |
| Table in Guide-4 | Table-1, maximum waist for height | Table-2 for men, Table-3 for women |
| Same for men and women | Yes | No |
| Changes with age | No | No |
| Within the line | Assessment over | Within standards |
| Over the line | Go to step 2 | Not within standards |

At 70 inches tall, step 1 allows a waist of 38 inches; at 65 inches it allows 35.5. The Navy's Table-1 lists the same 72 heights and maximum waists as the Army's chart, because both services use the 0.55 line and the navel.

## What changes for the Navy BCA on January 1, 2027?

**Height is rounded down to the nearest half inch instead of up, so a few Sailors land in step 2 who passed step 1 before.** The Navy's notice of December 16, 2026 names this change among the topics of its 12 updated guides.

| Same Sailor: 69.2 in tall, 38 in waist | Height used | Ratio | Step 1 |
|---|---|---|---|
| Until December 31, 2026, rounded up | 69.5 in | 0.5467 | Within standards |
| From January 1, 2027, rounded down | 69.0 in | 0.5507 | Go to step 2 |

A height that is measured on an exact half inch is not affected. We have not been able to read the notice itself or the new Guide-4 yet, so the tables here are those of June 2026. Before an official assessment, compare them with the "2027 PRP Guide Summary of Changes" on the [MyNavyHR guides page](https://www.mynavyhr.navy.mil/Support-Services/Readiness-and-Resilience/Physical-Readiness/Guides/). The calculator has a field for the date and applies the matching rounding.

## How large can the waist be in step 2?

Step 2 turns on one number: height minus waist, in inches. We read every cell of the two printed tables, 18,700 in total, and noted the smallest difference that still gives 26% for men or 36% for women. The heavier the Sailor, the larger the difference has to be.

| Body weight | Men: height minus waist, at least | Women: height minus waist, at least |
|---|---|---|
| 120 lb | 23.0 in | 19.0 in |
| 140 lb | 24.0 in | 21.5 in |
| 160 lb | 25.0 in | 24.5 in |
| 180 lb | 25.5 in | 27.0 in |
| 200 lb | 26.5 in | 30.0 in |
| 220 lb | 27.5 in | 32.5 in |
| 240 lb | 28.5 in | 35.5 in |
| 260 lb | 29.5 in | 38.0 in |

**Example:** a man of 70 inches and 200 pounds has a waist of 39 inches. The ratio is 0.5571, so step 1 sends him on. His difference is 31 inches, well above 26.5, and Table-2 gives 23%, which is within standards. A woman of 64 inches and 165 pounds with a 36-inch waist has a ratio of 0.5625 and a difference of 28 inches; Table-3 gives 35%, also within standards.

The guide prints tables, not an equation. The percentage in our calculator comes from a straight-line fit of our own that reproduces all 18,700 cells after rounding. It is not a Navy formula, and for weights outside the tables the calculator gives no estimate.

## Why does the classic Navy formula give another number?

The classic formula uses other measurements. Researchers at the Naval Health Research Center built it in 1984 from the neck, the waist and, for women, the hip. The Defense Department printed it in its 2002 fitness instruction, and that version spread to calculator sites.

- **Men:** 86.010 x log10(waist - neck) - 70.041 x log10(height) + 36.76
- **Women:** 163.205 x log10(waist + hip - neck) - 97.684 x log10(height) - 78.387

| Same man: 70 in, 200 lb, waist 39 in, neck 16 in | Result | Who uses it |
|---|---|---|
| Guide-4, Table-2 | 23% | Navy, now |
| Classic neck and waist formula | 25% | Civilian calculators |
| One-site formula of 2023 | 27% | Army until July 7, 2026 |

Three methods, three answers, one body. None of them measures fat directly. Weight even works in opposite directions: more pounds raise the estimate in the Navy tables and lower it in the Army's retired equation. Compare results over time only within one method.

## What happens if a Sailor is over the limit?

A Sailor over the limit in step 2 is recorded as not within standards, and the fitness assessment counts as failed for that cycle. The fitness test still takes place, after medical clearance, and the Sailor joins the Fitness Enhancement Program.

One exemption exists. Guide-1 (August 2026) gives an overall pass to a Sailor who scores Outstanding-Low or higher overall with push-ups, plank and cardio each at Excellent-Medium or better, without a medical waiver for any event. The body composition entry stays not within standards, and the program still applies. The [Navy PRT calculator](/study-guides/military-standards/navy-prt-calculator) shows which times and repetitions reach those levels.

The Command Fitness Leader and medical staff are the people to plan with. Sessions are easier to keep with [a consistent schedule](/study-guides/fitness-pe/why-is-it-important-to-create-a-consistent-schedule), and a rating with heavy work does not replace them: see why [a physically active job is not enough](/study-guides/fitness-pe/why-does-a-physically-active-job-not-guarantee-better-physical). Bands take little room in a berthing or a hotel, so strength work can go on during travel.

{{product:resistance-bands}}

A tracker keeps a record of sessions and heart rate that you can show to your fitness leader.

{{product:fitbit}}

## How is the official measurement taken?

At least two certified fitness leaders take it, in the official PT uniform, on bare skin at the navel, at the end of a normal breath. Each of two waist readings is rounded down to the half inch. If they differ by more than an inch, a third is taken and the two closest are averaged and rounded down again: Guide-4 turns 34, 32.5 and 32 into 32.

- Height is taken in socks. The June 2026 guide rounds it up to the next half inch; from January 1, 2027 it is rounded down.
- Weight is recorded for everyone, to the nearest pound, with nothing taken off for clothing.
- The assessment is done no more than 45 days and at least 24 hours before the fitness test.
- The first official result of the cycle is final. A later medical waiver does not reverse it.

Fitness results also reach the record that promotion boards see. How ranking and advancement work is explained in our page on the [Navy Enlisted Advancement System](/study-guides/government-civics/the-navy-enlisted-advancement-system-has-what-primary-objective), and the other services' rules are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [Navy Physical Readiness Program Guide-4, Body Composition Assessment (June 2026), official page](https://www.mynavyhr.navy.mil/Portals/55/Support/Culture%20Resilience/Physical/Guide-4%20Body%20Composition%20Assessment.pdf)
- [MyNavyHR, Physical Readiness page](https://www.mynavyhr.navy.mil/Support-Services/Readiness-and-Resilience/Physical-Readiness/), notice of December 16, 2026 on the guides for 2027 (summary seen, full text not read)
- [Guide-4, June 2026, public copy that we read](https://www.navyevalwriter.com/static/pdfs/opnav-prp-guide-4-body-composition-assessment.pdf)
- [HPRC, Body Fat Standards by Service Branch (November 2026)](https://www.hprc-online.org/sites/default/files/document/HPRC_NUT_UPDATE_ART_Body_fat_standards_by_service_508.pdf)
- [DoDI 1308.3 (November 5, 2002, replaced), classic equations in enclosure 3, public copy](https://det027inspectorgeneral.weebly.com/uploads/1/7/0/2/17029076/dodi1308.3_fitnessprogram_2002.pdf)
- [Frontiers in Physiology (2022), on the circumference equations and their origin](https://doi.org/10.3389/fphys.2022.868627)
- [British Journal of Nutrition, the Army one-site equation](https://www.cambridge.org/core/journals/british-journal-of-nutrition/article/body-composition-estimation-from-mobile-phone-threedimensional-imaging-evaluation-of-the-usa-army-onesite-method/D11960D247E6FEFD544C0893BD990FD1)

Last checked: December 25, 2026.
