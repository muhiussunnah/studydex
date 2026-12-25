---
title: "Marine Corps Height and Weight Standards: The 0.52 Rule, Body Fat Limits and Waist Chart"
slug: "marine-corps-height-and-weight-standards"
subject: "military-standards"
volume: 2900
publishAt: "2027-02-09T14:13:00.000Z"
updated: "2027-02-09"
answer: "The Marine Corps no longer uses a height and weight chart. Since January 1, 2026, the waist divided by the height must be 0.52 or less for every Marine, the strictest line of any service. A Marine above it gets a body fat evaluation, with limits from 18% to 21% for men and 26% to 29% for women."
metaTitle: "Marine Corps Height and Weight Standards: 0.52 Waist Rule"
metaDescription: "Marine Corps height and weight standards: waist divided by height must be 0.52 or less. Waist chart, body fat limits and all six services compared."
products: ["fitbit","jump-rope","resistance-bands","index-cards"]
figures:
  diagram: {"alt":"What follows a Marine waist-to-height check in four steps: ratio of 0.52 or less meets the standard; above it comes a body fat evaluation by multi-site tape or bioelectrical impedance; passing one method is enough; failing both leads to the Body Composition Program. A table lists the body fat limits by age: 18, 19, 20 and 21 percent for men and 26, 27, 28 and 29 percent for women, and how scores of 250 or 285 on both fitness tests raise them","caption":"From the first check to the second, with the limits that apply. Sources: HPRC chart (November 2026), Marine Corps press release of February 27, 2026.","width":1600,"height":900}
  infographic: {"alt":"Infographic comparing body composition rules of the six services: Marine Corps 0.52 or less, Army below 0.55, Navy 0.5499 or less, Air Force points for the ratio, Space Force below 0.55, Coast Guard maximum weight by BMI. Also the largest waist at 5 ft 10 in under each rule, how Marines are measured, and the scores that raise a Marine's body fat limit","caption":"Six services, six ways to check. Sources: HPRC (November 2026), Army Directive 2026-13, Guide-4, AFMAN 36-2905, ALCOAST 272/26. Waists at 5 ft 10 in are our arithmetic.","width":1200,"height":3607}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Marine Corps body composition rules of 2026 as summarized by the HPRC (November 2026) and the Marine Corps press release of February 27, 2026."
  props: {"title":"Marine waist-to-height and body fat limit","prompt":"Enter height and waist. Add sex, age and test scores to see the body fat limit for the second step.","inputs":[{"id":"height","label":"Height without shoes","unit":"in","feet":true,"min":53,"max":84,"help":"Rounded down to the half inch."},{"id":"waist","label":"Waist at the navel","unit":"in","min":20,"max":65,"help":"The lower of two readings, rounded down to the half inch."},{"id":"sex","label":"Sex","options":[{"label":"Male","value":"M"},{"label":"Female","value":"F"}]},{"id":"age","label":"Age","min":17,"max":65,"whole":true},{"id":"pft","label":"Current PFT score, if you have one","min":0,"max":300,"whole":true,"emptyAs":0},{"id":"cft","label":"Current CFT score, if you have one","min":0,"max":300,"whole":true,"emptyAs":0}],"tables":{"base":{"columns":["M","F"],"rows":["17-25 18 26","26-35 19 27","36-45 20 28","46+ 21 29"]}},"checks":[{"when":"waist >= height - 8","text":"The waist is too close to the height to be right. Check both numbers."}],"results":[{"id":"h","label":"Height used","formula":"floor(height * 2, 0) / 2","hidden":true},{"id":"w","label":"Waist used","formula":"floor(waist * 2, 0) / 2","hidden":true},{"id":"ratio","label":"Waist-to-height ratio","formula":"w / h","decimals":4,"bands":[{"when":"round(value, 6) <= 0.52","badge":"Meets the standard","tone":"yes","text":"0.52 or less. No body fat evaluation is needed."},{"badge":"Body fat evaluation follows","tone":"maybe","text":"Above 0.52. A tape test or bioelectrical impedance decides, and passing one of the two is enough."}]},{"id":"most","label":"Largest waist at your height","formula":"floor(round(h * 1.04, 6), 0) / 2","decimals":1,"unit":"in"},{"id":"start","label":"Body fat limit for this age and sex","formula":"base(age, sex)","decimals":0,"unit":"%","hidden":true},{"id":"cap","label":"Highest limit","formula":"if(sex == \"M\", 26, 36)","decimals":0,"unit":"%","hidden":true},{"id":"limit","label":"Body fat limit in the second step","formula":"if(min(pft, cft) >= 285, cap, if(min(pft, cft) >= 250, min(start + 1, cap), start))","decimals":0,"unit":"%","bands":[{"when":"min(pft, cft) >= 285","badge":"285 or more on both tests","tone":"yes","text":"The limit rises from {start} to the highest value any service may use, {cap}."},{"when":"min(pft, cft) >= 250","badge":"250 or more on both tests","tone":"yes","text":"One point is added to the {start} limit for this age."},{"badge":"Limit by age and sex","tone":"maybe","text":"Scores of 250 or 285 on both the PFT and the CFT would raise it."}]}],"url":"https://www.hprc-online.org/sites/default/files/document/HPRC_NUT_UPDATE_ART_Body_fat_standards_by_service_508.pdf","urlLabel":"HPRC, Body Fat Standards by Service Branch (PDF)","footnote":"StudyDex is not a government site. This is an estimate for practice, not medical advice: the record is what your unit measures and writes down."}
faq:
  - q: "What is the maximum waist for a 5 ft 10 in Marine?"
    a: "36 inches. Seventy inches times 0.52 is 36.4, and the half-inch rounding brings it to 36.0. The same height allows 38 inches in the Army and the Navy, which use the 0.55 line. A Marine with a waist of 36.5 inches at that height goes on to the body fat evaluation."
  - q: "Do Marines still have to make weight?"
    a: "No. The height and weight chart was the first step until the end of 2025 and no longer decides anything. Weight was still written down during calendar year 2026, for data collection only. Pages that list a maximum weight per height for Marines show the retired chart."
  - q: "Can a high PFT score get you out of the Body Composition Program?"
    a: "It raises the body fat limit; it does not remove the evaluation. With 250 or more on both the PFT and the CFT the limit goes up by one point. With 285 or more on both it goes to 26% for men and 36% for women. Above that, no score helps."
  - q: "Do women Marines have a different ratio?"
    a: "No. The 0.52 line is the same for men and women and for every age. Only the second step differs: body fat limits run from 26% to 29% for women and from 18% to 21% for men, by age group. The women's limits went up by one point in January 2023."
  - q: "How often are Marines measured?"
    a: "Twice a year, once in each semiannual period, for active and reserve Marines. The February 2026 message also had Marines measured again if they were checked between January 1 and its release under the old method, and it removed program assignments from that window for those who met the new line."
  - q: "Which fitness test does the score refer to?"
    a: "Both. The Marine Corps gives the Physical Fitness Test and the Combat Fitness Test, each worth 300 points, and the allowance looks at the pair, so 290 on one and 240 on the other adds nothing. Reports on the rule say the scores must be current, first class and taken without a waiver."
---
## What are the Marine Corps height and weight standards now?

**A Marine's waist, measured at the navel, has to be 0.52 of the height or less. The same line applies to every Marine, whatever the age or sex, and it took effect on January 1, 2026.** MARADMIN 066/26 of February 26, 2026 introduced the ratio, and a second message a day later, MARADMIN 073/26, made it "0.52 or less" instead of "less than 0.52". The old height and weight chart is no longer in force.

| | Until December 31, 2025 (no longer in force) | Now |
|---|---|---|
| First check | Weight against a chart by height and sex | Waist divided by height, 0.52 or less |
| Second check | Tape test, with a bioelectrical impedance or DEXA scan before enrollment in the program | Tape test or bioelectrical impedance; one pass is enough |
| Body fat limits | 18% to 21% men, 26% to 29% women | The same, by age group |
| Weight | Decided the first step | Recorded in 2026 for data only |

The day-old correction changed less than it seems. Waist and height are both recorded in half inches, and between 53 and 84 inches only two heights can land on exactly 0.520: 62.5 inches with a waist of 32.5, and 75 inches with a waist of 39. For everybody else both wordings give the same result.

## What happens if a Marine is over 0.52?

A body fat evaluation follows. The Marine is measured with the multi-site tape test or by bioelectrical impedance analysis (BIA). Failing one method leads to the other, and passing either one meets the standard. Only a Marine who fails both is assigned to the Body Composition Program.

{{figure:diagram}}

| Age | Men, body fat limit | Women, body fat limit | With 250+ on both tests | With 285+ on both tests |
|---|---|---|---|---|
| 17 to 25 | 18% | 26% | 19% / 27% | 26% / 36% |
| 26 to 35 | 19% | 27% | 20% / 28% | 26% / 36% |
| 36 to 45 | 20% | 28% | 21% / 29% | 26% / 36% |
| 46 and older | 21% | 29% | 22% / 30% | 26% / 36% |

"Both tests" means the Physical Fitness Test and the Combat Fitness Test, each scored out of 300. The 26% and 36% ceilings are the highest values the Department allows any service to use. To see what your run and repetitions add up to, use the [Marine PFT calculator](/study-guides/military-standards/marine-pft-calculator).

The Corps told reporters that BIA is meant to replace the tape once enough machines are in the field. No date had been given when this page was checked.

## What is the largest waist for your height in the Marine Corps?

Multiply your height by 0.52 and round down to the half inch. The chart does it for whole-inch heights and shows the 0.55 line that the Army and Navy use, so you can see how much stricter the Marine line is.

| Height | Inches | Marine Corps, largest waist | Ratio | At the 0.55 line | Difference |
|---|---|---|---|---|---|
| 4 ft 10 in | 58 | 30.0 in | 0.517 | 31.5 in | 1.5 in |
| 4 ft 11 in | 59 | 30.5 in | 0.517 | 32.0 in | 1.5 in |
| 5 ft 0 in | 60 | 31.0 in | 0.517 | 32.5 in | 1.5 in |
| 5 ft 1 in | 61 | 31.5 in | 0.516 | 33.5 in | 2.0 in |
| 5 ft 2 in | 62 | 32.0 in | 0.516 | 34.0 in | 2.0 in |
| 5 ft 3 in | 63 | 32.5 in | 0.516 | 34.5 in | 2.0 in |
| 5 ft 4 in | 64 | 33.0 in | 0.516 | 35.0 in | 2.0 in |
| 5 ft 5 in | 65 | 33.5 in | 0.515 | 35.5 in | 2.0 in |
| 5 ft 6 in | 66 | 34.0 in | 0.515 | 36.0 in | 2.0 in |
| 5 ft 7 in | 67 | 34.5 in | 0.515 | 36.5 in | 2.0 in |
| 5 ft 8 in | 68 | 35.0 in | 0.515 | 37.0 in | 2.0 in |
| 5 ft 9 in | 69 | 35.5 in | 0.514 | 37.5 in | 2.0 in |
| 5 ft 10 in | 70 | 36.0 in | 0.514 | 38.0 in | 2.0 in |
| 5 ft 11 in | 71 | 36.5 in | 0.514 | 39.0 in | 2.5 in |
| 6 ft 0 in | 72 | 37.0 in | 0.514 | 39.5 in | 2.5 in |
| 6 ft 1 in | 73 | 37.5 in | 0.514 | 40.0 in | 2.5 in |
| 6 ft 2 in | 74 | 38.0 in | 0.514 | 40.5 in | 2.5 in |
| 6 ft 3 in | 75 | 39.0 in | 0.520 | 41.0 in | 2.0 in |
| 6 ft 4 in | 76 | 39.5 in | 0.520 | 41.5 in | 2.0 in |
| 6 ft 5 in | 77 | 40.0 in | 0.519 | 42.0 in | 2.0 in |
| 6 ft 6 in | 78 | 40.5 in | 0.519 | 42.5 in | 2.0 in |
| 6 ft 7 in | 79 | 41.0 in | 0.519 | 43.0 in | 2.0 in |
| 6 ft 8 in | 80 | 41.5 in | 0.519 | 43.5 in | 2.0 in |

The waist columns are our arithmetic; the published examples of 36 inches at 70 and 37 inches at 72 agree with them. The gap is one and a half to two and a half inches, depending on how the half inches fall. If you are preparing for a check, write down your height, your waist line and your body fat limit on one card.

{{product:index-cards}}

## How are Marines measured?

An evaluator of the same sex places a self-tensioning tape around the waist at the navel, parallel to the deck. Two readings are taken and the lower one counts, rounded down to the half inch. Height is rounded down to the half inch as well. The ratio is the lower waist reading divided by the height. These steps come from public summaries, because the message itself did not open for us; the unit works from MARADMIN 066/26.

- **When:** every semiannual period, for the active and reserve components.
- **Who was measured again:** Marines checked under the old method between January 1 and the February 2026 message.
- **Where it is recorded:** in the Marine Corps training system, MCTIMS, under a later message (MARADMIN 358/26). Its published summary says the system works out the ratio and flags any value above 0.52000.
- **What else applies:** MCO 6110.3A, with administrative change 4, remains the order for the program itself.

The unit's fitness leader is the right contact for a plan, together with medical staff. Work in the motor pool or on the ramp does not count as one, as our page on [physically active jobs and fitness](/study-guides/fitness-pe/why-does-a-physically-active-job-not-guarantee-better-physical) explains; [fixed training days](/study-guides/fitness-pe/why-is-it-important-to-create-a-consistent-schedule) do. A jump rope is one simple piece of gear for conditioning in a small space.

{{product:jump-rope}}

## How do Marine standards compare with the other services?

All six armed services check body composition, and no two do it the same way. The Defense Department's instruction 1308.03, reissued on August 31, 2026, sets a ratio below 0.55 for the military departments and lets each service be stricter. The Coast Guard, which belongs to Homeland Security, still starts with weight.

| Service | First check | If over the line | Body fat limit | Line at 5 ft 10 in |
|---|---|---|---|---|
| Marine Corps | 0.52 or less | Tape or BIA, then the program | 18% to 21% men, 26% to 29% women | 36.0 in waist |
| Army | Below 0.55 | Second measurement the same day, then the program | None | 38.0 in waist |
| Navy | 0.5499 or less | Estimate from height, waist and weight | 26% men, 36% women | 38.0 in waist |
| Air Force | Points: 20 at 0.49 or less, 0 from 0.60 | Body fat check only if the fitness test is unsatisfactory too | Below 26% men, below 36% women | 38.0 in waist for 15 points |
| Space Force | Below 0.55, apart from the fitness test | Body fat check | 26.0% men, 36.0% women | 38.0 in waist |
| Coast Guard | Weight by height, BMI 19.0 to 27.5 | Body fat, then abdomen of 39 in men or 35.5 in women, then the fitness test | 22% to 26% men, 32% to 36% women | About 191 lb |

The place of the tape matters too: the navel in the Marine Corps, Army and Navy, the midpoint between the ribs and the hip bone in the Air Force. The Coast Guard said in ALCOAST 272/26 that it would not use the ratio in October 2026, and ALCOAST 319/26 set up a working group to study it. Each rule has its own page: [Army](/study-guides/military-standards/army-height-and-weight-standards), [Navy](/study-guides/military-standards/navy-body-fat-calculator) and [Air Force](/study-guides/military-standards/air-force-height-and-weight-standards).

## Do the same standards apply to people who want to join?

We found no public Marine Corps document that says how applicants are measured in place of the old chart, so this page does not guess. Recruiting stations and the entrance processing station work with their own accession rules, and a recruiter can tell you which chart is used that day.

What you can prepare is knowledge. Recruits learn the [11 General Orders](/study-guides/dod-security-training/11-general-orders) by heart, and the [military standards guides](/study-guides/military-standards) cover ranks, time and the fitness tests.

{{figure:infographic}}

## Sources

- [HPRC, Body Fat Standards by Service Branch, all services (November 2026)](https://www.hprc-online.org/sites/default/files/document/HPRC_NUT_UPDATE_ART_Body_fat_standards_by_service_508.pdf)
- [Marine Corps press release on the revised standards (DVIDS, February 27, 2026)](https://www.dvidshub.net/news/558944/marine-corps-revises-body-composition-standards)
- [MARADMIN 066/26, Change 1 to the 2026 fitness and body composition changes (official message page)](https://www.marines.mil/News/Messages/Messages-Display/Article/4414762/change-1-to-the-advance-notification-of-changes-to-the-marine-corps-physical-fi/)
- [Military Times on the Marine 0.52 line and the score allowances (February 27, 2026)](https://www.militarytimes.com/news/your-military/2026/02/27/devil-dogs-to-follow-slimmer-waist-to-height-standard-than-other-branches/)
- [Task & Purpose on the reasons for 0.52 and the move to BIA](https://taskandpurpose.com/news/marines-height-weight-ratio/)
- [Army Directive 2026-13 (July 2026)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN47030-ARMY_DIR_2026-13-000-WEB-1.pdf)
- [Navy Guide-4, June 2026, public copy](https://www.navyevalwriter.com/static/pdfs/opnav-prp-guide-4-body-composition-assessment.pdf)
- [AFMAN 36-2905 (March 24, 2026), public copy](https://5thforcesupport.com/wp-content/uploads/2026/04/AFMAN-36-2905.pdf)
- [ALCOAST 272/26 (September 1, 2026)](https://content.govdelivery.com/accounts/USDHSCG/bulletins/427ee4d) and [ALCOAST 319/26 (October 1, 2026)](https://content.govdelivery.com/accounts/USDHSCG/bulletins/42d6471)

Last checked: December 25, 2026.
