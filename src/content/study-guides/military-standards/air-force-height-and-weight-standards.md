---
title: "Air Force Height and Weight Standards: Points for Your Waist, Not a Weight Table"
slug: "air-force-height-and-weight-standards"
subject: "military-standards"
volume: 2400
publishAt: "2027-02-07T13:25:00.000Z"
updated: "2027-02-07"
answer: "Serving Airmen have no weight table. The Air Force divides the waist by the height and gives 0 to 20 of the 100 fitness points for the result: 20 at 0.49 or less, 15 at 0.54, none from 0.60. Weight limits by height exist only for applicants, for example 122 to 191 pounds at 5 ft 10 in."
metaTitle: "Air Force Height and Weight Standards: Charts and Points"
metaDescription: "Air Force height and weight standards: applicants have a weight chart by height, serving Airmen earn up to 20 points for waist-to-height ratio. See both."
products: ["fitbit","jump-rope","resistance-bands","index-cards"]
figures:
  diagram: {"alt":"Bar chart of Air Force fitness points by waist-to-height ratio: 20 points at 0.49 or less, 19 at 0.50, 18 at 0.51, 17 at 0.52, 16 at 0.53, 15 at 0.54, 12.5 at 0.55, 10 at 0.56, 7.5 at 0.57, 5 at 0.58, 2.5 at 0.59 and 0 from 0.60","caption":"Points for body composition, the same for every age and for men and women. Source: USAF PFRA scoring charts effective March 1, 2026, with AFMAN 36-2905 (March 24, 2026).","width":1600,"height":900}
  infographic: {"alt":"Infographic on Air Force height and weight rules: 20 of 100 points for the waist-to-height ratio; how the waist is measured at the midpoint between the lowest rib and the hip bone; the largest waist for 20 points and for 15 points at seven heights; applicant weight ranges at the same heights; and when the body fat assessment follows with limits below 26 percent for men and below 36 percent for women","caption":"Serving Airmen and applicants side by side. Sources: AFMAN 36-2905 (March 24, 2026), USAF scoring charts, airforce.com. Waist figures are our arithmetic.","width":1200,"height":3756}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from AFMAN 36-2905 (March 24, 2026) and the Air Force PFRA scoring charts effective March 1, 2026."
  props: {"title":"Air Force waist-to-height points","prompt":"Enter your height and up to three waist readings.","inputs":[{"id":"height","label":"Height without shoes","unit":"in","feet":true,"min":48,"max":84,"help":"Rounded to the nearest half inch."},{"id":"w1","label":"Waist, first reading (midpoint between lowest rib and hip bone)","unit":"in","min":20,"max":70,"help":"The tool rounds each reading down to the half inch, as the rule does."},{"id":"w2","label":"Second reading","unit":"in","min":20,"max":70,"emptyAs":0,"help":"Leave empty if you only have one."},{"id":"w3","label":"Third reading","unit":"in","min":20,"max":70,"emptyAs":0,"help":"Leave empty if you only have one."}],"tables":{"points":{"rows":["<50 20","50 19","51 18","52 17","53 16","54 15","55 12.5","56 10","57 7.5","58 5","59 2.5","60+ 0"]}},"checks":[{"when":"max(w1, if(w2 > 0, w2, w1), if(w3 > 0, w3, w1)) - min(w1, if(w2 > 0, w2, w1), if(w3 > 0, w3, w1)) > 1","text":"One reading is more than an inch away from another. The manual calls for an additional measurement: enter the three closest."}],"results":[{"id":"h","label":"Height used","formula":"round(height * 2, 0) / 2","hidden":true},{"id":"waist","label":"Waist on record: average, rounded down to the half inch","formula":"floor(round((if(w2 > 0 and w3 > 0, ((floor(w1 * 2) / 2) + (floor(w2 * 2) / 2) + (floor(w3 * 2) / 2)) / 3, if(w2 > 0, ((floor(w1 * 2) / 2) + (floor(w2 * 2) / 2)) / 2, if(w3 > 0, ((floor(w1 * 2) / 2) + (floor(w3 * 2) / 2)) / 2, (floor(w1 * 2) / 2))))) * 2, 6), 0) / 2","decimals":1,"unit":"in"},{"id":"ratio","label":"Waist-to-height ratio, cut to two decimals","formula":"floor(waist / h, 2)","decimals":2,"bands":[{"when":"value < 0.5","badge":"Low risk","tone":"yes","text":"Full points for body composition."},{"when":"value < 0.55","badge":"Moderate risk","tone":"yes","text":"Below 0.55, so no body fat assessment can follow from this result."},{"badge":"High risk","tone":"no","text":"A body fat assessment follows if the whole fitness assessment is also unsatisfactory. The limit there is below 26% for men and below 36% for women."}]},{"id":"pts","label":"Points out of 20","formula":"points(round(ratio * 100, 0))","decimals":1},{"id":"next","label":"Waist for the next higher score at your height","formula":"ceil(round(min(ratio, 0.6) * h * 2, 6), 0) / 2 - 0.5","decimals":1,"unit":"in","showIf":"ratio >= 0.5"},{"id":"full","label":"Largest waist for all 20 points at your height","formula":"ceil(round(h, 6), 0) / 2 - 0.5","decimals":1,"unit":"in"}],"url":"https://static.e-publishing.af.mil/production/1/af_a1/publication/afman36-2905/dafman36-2905.pdf","urlLabel":"AFMAN 36-2905, Air Force e-Publishing (PDF)","footnote":"StudyDex is not a government site. This is an estimate for practice, not medical advice: the record is what your unit measures and writes down."}
faq:
  - q: "What is the maximum weight for the Air Force at 6 feet?"
    a: "For an applicant of 72 inches the recruiting chart shows 129 to 202 pounds. An applicant outside the range is not turned away on weight alone: the site describes a body fat measurement with a maximum of 26% for men and 36% for women. For a serving Airman of the same height there is no weight limit, only the waist ratio."
  - q: "Is 0.55 a fail in the Air Force?"
    a: "Not by itself. The scoring chart gives 12.5 points at 0.55 and there is no minimum for this component. It becomes a problem together with an unsatisfactory total: then a body fat assessment follows. The manual writes the trigger as above .55, while the chart and the HPRC summary start the high-risk group at 0.55, so ask your fitness cell how it treats exactly 0.55."
  - q: "Can the waist be measured on another day than the run?"
    a: "Yes. Members may choose to have body composition measured at least one and at most five duty days before the other components. It is the member's choice and cannot be ordered. If the rest is not finished within that window, the assessment is recorded as Did Not Finish. Guard and Reserve members use the prior drill period."
  - q: "Are Airmen measured at the navel like Soldiers?"
    a: "No. The Air Force measures at the midpoint between the lowest rib and the top of the hip bone, on bare skin, while the Army, the Navy and the Marine Corps use the navel. The two places can give different numbers on the same person, so do not carry an Army reading over to an Air Force chart."
  - q: "Does the Air Force adjust the ratio for age or sex?"
    a: "No. The manual calls the ratio an age agnostic assessment, and the chart lists the same values in every age and sex column. Push-ups, core exercises and cardio are different: their tables change with age and sex. The body fat assessment has separate limits for men and women but none for age."
  - q: "Do pregnant Airmen take this measurement?"
    a: "No. Members are prohibited from taking the fitness assessment while pregnant. After a pregnancy of 20 weeks or more, the next one is due in the 13th month after delivery. For shorter pregnancies a medical provider decides. Talk to your unit fitness program manager and provider about dates."
  - q: "Does the Space Force use the same standard?"
    a: "Partly. Guardians have the same line, below 0.55, and a second step with body fat of 26.0% or less for men and 36.0% or less for women. The difference is the scoring: the Space Force handles body composition apart from its fitness test, while the Air Force makes it 20 of the 100 points."
---
## What are the Air Force height and weight standards now?

**For serving Airmen there is no weight limit. AFMAN 36-2905 of March 24, 2026 scores body composition as a waist-to-height ratio, worth up to 20 of the 100 points on the Physical Fitness Readiness Assessment (PFRA).** For people who want to join, the recruiting site still publishes a minimum and maximum weight for each height. Both sets of numbers are in one table further down.

| Question | Applicant | Serving Airman |
|---|---|---|
| What is checked | Weight for height, BMI up to 27.5 | Waist divided by height |
| Published by | airforce.com, checked at recruiting | AFMAN 36-2905 and the PFRA charts |
| Depends on age or sex | No | No |
| If outside | Body fat measurement: up to 26% men, 36% women | Fewer points; a body fat assessment only if the PFRA is also unsatisfactory |
| How often | Before joining | Every six months; Guard and Reserve every 12 |

The 2026 manual replaced the April 2022 edition, and official scoring under it began on July 1, 2026, after a trial period. It covers the Regular Air Force, the Reserve and the Air National Guard, not the Space Force.

## How many points is each waist-to-height ratio worth?

A ratio of 0.49 or less earns all 20 points. Each hundredth from 0.50 to 0.54 costs one point, and each hundredth from 0.55 to 0.59 costs two and a half. At 0.60 the component is worth nothing. The chart is identical for every age group and for men and women.

{{figure:diagram}}

The ratio is cut, not rounded: the manual's own example is 39.5 inches divided by 72 inches, which is 0.5486 and counts as 0.54. That single rule moves people one whole point, because 0.5486 rounded would have been 0.55 and 12.5 points instead of 15.

There is no minimum for this component, unlike push-ups, core and cardio. It still matters for the total: 75 points pass and 90 or more are Excellent, so an Airman with 0 for body composition needs 75 of the remaining 80. The [Air Force PFT calculator](/study-guides/military-standards/air-force-pft-calculator) adds the other three components to your result.

## What waist and weight go with your height?

The table puts the applicant chart next to the waist limits that follow from the scoring chart. We calculated the waist columns from the cut-off ratios, in the half inches the manual uses.

| Height | Applicant weight, lowest to highest | Largest waist for 20 points | Largest waist below 0.55 (15 points) | Largest waist that still scores (2.5 points) |
|---|---|---|---|---|
| 4 ft 10 in | 84 to 131 lb | 28.5 in | 31.5 in | 34.5 in |
| 4 ft 11 in | 87 to 136 lb | 29.0 in | 32.0 in | 35.0 in |
| 5 ft 0 in | 90 to 141 lb | 29.5 in | 32.5 in | 35.5 in |
| 5 ft 1 in | 93 to 145 lb | 30.0 in | 33.5 in | 36.5 in |
| 5 ft 2 in | 96 to 150 lb | 30.5 in | 34.0 in | 37.0 in |
| 5 ft 3 in | 99 to 155 lb | 31.0 in | 34.5 in | 37.5 in |
| 5 ft 4 in | 102 to 160 lb | 31.5 in | 35.0 in | 38.0 in |
| 5 ft 5 in | 105 to 165 lb | 32.0 in | 35.5 in | 38.5 in |
| 5 ft 6 in | 109 to 170 lb | 32.5 in | 36.0 in | 39.5 in |
| 5 ft 7 in | 112 to 175 lb | 33.0 in | 36.5 in | 40.0 in |
| 5 ft 8 in | 115 to 180 lb | 33.5 in | 37.0 in | 40.5 in |
| 5 ft 9 in | 119 to 186 lb | 34.0 in | 37.5 in | 41.0 in |
| 5 ft 10 in | 122 to 191 lb | 34.5 in | 38.0 in | 41.5 in |
| 5 ft 11 in | 125 to 197 lb | 35.0 in | 39.0 in | 42.5 in |
| 6 ft 0 in | 129 to 202 lb | 35.5 in | 39.5 in | 43.0 in |
| 6 ft 1 in | 133 to 208 lb | 36.0 in | 40.0 in | 43.5 in |
| 6 ft 2 in | 136 to 214 lb | 36.5 in | 40.5 in | 44.0 in |
| 6 ft 3 in | 140 to 220 lb | 37.0 in | 41.0 in | 44.5 in |
| 6 ft 4 in | 144 to 225 lb | 37.5 in | 41.5 in | 45.5 in |
| 6 ft 5 in | 148 to 231 lb | 38.0 in | 42.0 in | 46.0 in |
| 6 ft 6 in | 151 to 237 lb | 38.5 in | 42.5 in | 46.5 in |
| 6 ft 7 in | 155 to 244 lb | 39.0 in | 43.0 in | 47.0 in |
| 6 ft 8 in | 159 to 250 lb | 39.5 in | 43.5 in | 47.5 in |

Read one row as an example. At 5 ft 10 in, an applicant may weigh 122 to 191 pounds. Once in uniform, the same person earns 20 points with a waist of 34.5 inches or less and 15 points at 38 inches, whatever the scale says.

A card with your height and the first two waist figures covers what most Airmen need between assessments.

{{product:index-cards}}

## How does the Air Force measure your waist?

The tape goes around the midpoint between the lowest rib and the top of the hip bone, on bare skin, starting at the right side. It is read at the end of a normal breath out, with the arms relaxed at the sides. The administrator is of the same sex, or brings a chaperone who is.

1. Height is taken without shoes and recorded to the nearest half inch.
2. The waist is taken three times, each reading rounded down to the half inch.
3. If any reading differs by more than one inch, another is taken.
4. The three closest are averaged, and the average is rounded down to the half inch.
5. Waist divided by height, cut to two decimals, gives the ratio.

Body composition is always the first component. Members may choose to have it done one to five duty days before the rest; the manual says separating them reduces unsafe practices.

The place matters when you compare services. Soldiers are measured at the navel and must stay below 0.55 with no points and no second step, as our page on [Army height and weight standards](/study-guides/military-standards/army-height-and-weight-standards) explains. A waist figure from one service does not carry over to the other.

## When does a body fat assessment follow?

Only when two things happen together: a high-risk ratio and an unsatisfactory PFRA. The Airman then takes a body fat assessment on an InBody 770 scale, or by a tape method with two or three sites if no scale is available. The limits are below 26% for men and below 36% for women, with no age groups.

- **Within the limit:** body composition is scored as exempt and the total is worked out from the other components.
- **Over the limit:** the PFRA is unsatisfactory, and the Airman enters the Fitness Reconditioning Program within 10 duty days.

The manual describes the trigger as a ratio above .55, while the scoring chart and the health center HPRC put 0.55 itself in the high-risk group. If your result is exactly 0.55, ask your fitness assessment cell which reading it applies.

The program pairs an Airman with the unit fitness staff, and they and your medical provider are the right people for a personal plan. A job on the flight line is not a substitute, for the reasons in our page on why [an active job does not guarantee better fitness](/study-guides/fitness-pe/why-does-a-physically-active-job-not-guarantee-better-physical). Fixed training days are, and [a consistent schedule](/study-guides/fitness-pe/why-is-it-important-to-create-a-consistent-schedule) is easier to follow with a log of sessions and heart rate.

{{product:fitbit}}

## What do applicants need to know about weight?

The recruiting site says the Air Force uses BMI to compare height and weight, with 27.5 as the upper end. It gives the lower end as 17.5 in one section and 19 in another; the weight chart itself matches 17.5. Somebody outside the range is not ruled out by that alone: recruiters use a body fat measurement, with a maximum of 26% for men and 36% for women. The site adds that requirements vary slightly by position, so a career field can ask for more.

A recruiter confirms the numbers on the day. Other knowledge for the first weeks, such as the [11 General Orders](/study-guides/dod-security-training/11-general-orders) that sentries in several services learn, can be studied before you leave, and the [military standards guides](/study-guides/military-standards) collect the rest.

{{figure:infographic}}

## Sources

- [AFMAN 36-2905, Air Force Physical Fitness Readiness Program (March 24, 2026), official publication page](https://static.e-publishing.af.mil/production/1/af_a1/publication/afman36-2905/dafman36-2905.pdf)
- [AFMAN 36-2905, public copy that we read](https://5thforcesupport.com/wp-content/uploads/2026/04/AFMAN-36-2905.pdf)
- [USAF PFRA scoring charts, effective March 1, 2026 (Air & Space Forces Magazine copy)](https://www.airandspaceforces.com/app/uploads/2026/03/PFRA-Scoring-Charts-4.pdf)
- [USAF PFRA scoring charts, AFROTC copy at Southern Illinois University](https://afrotc.siu.edu/_common/documents/orientation/pfra-scorecharts.pdf)
- [airforce.com, How to join: height and weight chart for applicants](https://www.airforce.com/how-to-join/join-the-air-force)
- [HPRC, Body Fat Standards by Service Branch (November 2026)](https://www.hprc-online.org/sites/default/files/document/HPRC_NUT_UPDATE_ART_Body_fat_standards_by_service_508.pdf)

Last checked: December 25, 2026.
