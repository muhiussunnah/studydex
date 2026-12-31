---
title: "FERS Retirement Calculator: Pension, Sick Leave and Supplement"
slug: "fers-retirement-calculator"
subject: "government-civics"
volume: 12100
publishAt: "2027-02-21T15:01:00.000Z"
updated: "2027-02-21"
answer: "To calculate a FERS pension, multiply your high-3 average salary by your years of service and by 1 percent. Use 1.1 percent if you leave at 62 or later with at least 20 years. A $90,000 high-3 and 25 years give $22,500 a year, or $1,875 a month before tax. The calculator adds unused sick leave, takes off the MRA+10 cut and the survivor cost, and estimates the supplement to 62."
metaTitle: "FERS Retirement Calculator With Sick Leave Credit"
metaDescription: "Free FERS retirement calculator: enter your high-3, years, age and sick leave. See the monthly pension, age cut, survivor cost and supplement in steps."
products: ["micro-cut-shredder", "highlighters", "fireproof-box", "desk-lamp"]
figures:
  diagram: {"alt": "Diagram of one FERS calculation: high-3 of $90,000 times 25 years and 5 months times 1 percent gives $22,875 a year; 10 percent for a full survivor benefit takes off $2,287.50; the result is $1,715 a month. A table shows which rate applies: 1 percent, 1.1 percent or 1.7 percent", "caption": "One pension, step by step. The order follows chapter 50 of the OPM CSRS and FERS Handbook.", "width": 1600, "height": 900}
  infographic: {"alt": "FERS pension infographic: share of the high-3 by years of service, what sick leave hours are worth, what a full and a partial survivor benefit cost and pay, how the supplement is figured, and how the yearly raise works", "caption": "What moves a FERS pension up or down. Compiled from title 5 of the U.S. Code and the OPM handbook.", "width": 1200, "height": 3510}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "FERS retirement calculator", "prompt": "Enter your high-3 pay, service and age. You get the monthly pension before tax and insurance, with every step.", "inputs": [{"id": "hi3", "label": "High-3 average salary, per year", "min": 10000, "max": 300000, "default": 90000, "unit": "$", "help": "The average of your best three years in a row. Basic pay with locality, no overtime or bonuses."}, {"id": "kind", "label": "How you leave", "options": [{"label": "Regular, including MRA+10 and postponed", "value": "reg"}, {"label": "Early offer (VERA) or layoff", "value": "early"}, {"label": "Special category (law enforcement, fire, ATC)", "value": "spec"}, {"label": "Deferred: left before you qualified", "value": "def"}], "default": "reg"}, {"id": "ys", "label": "Creditable service, years", "min": 5, "max": 50, "whole": true, "default": 25, "help": "Without sick leave. Include military years only if you paid the deposit."}, {"id": "ms", "label": "Plus months", "min": 0, "max": 11, "whole": true, "default": 0}, {"id": "ds", "label": "Plus days", "min": 0, "max": 29, "whole": true, "default": 0}, {"id": "sick", "label": "Unused sick leave, hours", "min": 0, "max": 6000, "whole": true, "default": 1000}, {"id": "ay", "label": "Age when the pension starts, years", "min": 40, "max": 80, "whole": true, "default": 60}, {"id": "am", "label": "Plus full months", "min": 0, "max": 11, "whole": true, "default": 0}, {"id": "surv", "label": "Survivor benefit for a spouse", "options": [{"label": "None", "value": "none"}, {"label": "Partial: 25% of the pension", "value": "half"}, {"label": "Full: 50% of the pension", "value": "full"}], "default": "full"}, {"id": "ss", "label": "Social Security at 62, per month, if you know it", "min": 0, "max": 5000, "default": 0, "emptyAs": 0, "unit": "$", "help": "Estimate from your Social Security statement. Only used for the FERS supplement."}], "checks": [{"when": "ay - ys < 15", "text": "That much service would start before age 15. Check your age and your years."}, {"when": "kind == \"reg\" and (ay < 57 or (ys < 10 and ay < 62))", "text": "A regular pension opens at 57 with 10 years of service, or at 62 with 5 years. If you leave earlier, choose Deferred and enter the age when the pension starts."}, {"when": "kind == \"early\" and ay >= 62", "text": "At 62 or older you qualify for a regular pension. Choose Regular."}, {"when": "(kind == \"early\" or kind == \"spec\") and ys < 25 and (ay < 50 or ys < 20)", "text": "This route needs 20 years of service at age 50, or 25 years at any age. Sick leave does not count toward it."}, {"when": "kind == \"def\" and (ay < 57 or (ys < 10 and ay < 62))", "text": "A deferred pension starts at 62, or from 57 if you had at least 10 years of service."}], "results": [{"id": "age", "label": "age", "hidden": true, "decimals": 0, "formula": "ay * 12 + am"}, {"id": "rem", "label": "rem", "hidden": true, "decimals": 0, "formula": "sick - 2087 * floor(sick / 2087)"}, {"id": "sd", "label": "sd", "hidden": true, "decimals": 0, "formula": "if(kind == \"def\", 0, floor(sick / 2087) * 360 + if(rem == 0, 0, if(rem == 146, 25, ceil((rem - 0.5) * 360 / 2087))))"}, {"id": "tm", "label": "tm", "hidden": true, "decimals": 0, "formula": "ys * 12 + ms + floor((ds + sd) / 30)"}, {"id": "sdd", "label": "sdd", "hidden": true, "decimals": 0, "formula": "sd - 30 * floor(sd / 30)"}, {"id": "sdm", "label": "sdm", "hidden": true, "decimals": 0, "formula": "floor(sd / 30)"}, {"id": "tmm", "label": "tmm", "hidden": true, "decimals": 0, "formula": "tm - 12 * floor(tm / 12)"}, {"id": "cut", "label": "cut", "hidden": true, "decimals": 0, "unit": "full months", "formula": "if((kind == \"early\" or kind == \"spec\" or ys >= 30 or age >= 744 or (ys >= 20 and age >= 720)), 0, max(0, 743 - age))"}, {"id": "cutp", "label": "cutp", "hidden": true, "decimals": 1, "unit": "%", "formula": "cut * 5 / 12"}, {"id": "fac", "label": "fac", "hidden": true, "decimals": 4, "formula": "if(kind == \"spec\", round(0.34 + (tm - 240) / 1200, 6), round(tm * if(kind == \"reg\" and age >= 744 and tm >= 240, 1.1, 1) / 1200, 6))"}, {"id": "a0", "label": "a0", "hidden": true, "decimals": 2, "prefix": "$", "formula": "round(hi3 * fac, 2)"}, {"id": "a1", "label": "a1", "hidden": true, "decimals": 2, "prefix": "$", "formula": "round(a0 * round(1 - cut / 240, 6), 2)"}, {"id": "red", "label": "red", "hidden": true, "decimals": 2, "prefix": "$", "formula": "round(a1 * if(surv == \"full\", 0.1, if(surv == \"half\", 0.05, 0)), 2)"}, {"id": "mon", "label": "Your FERS pension per month", "decimals": 0, "prefix": "$", "formula": "floor((a1 - red) / 12 + 0.000001)", "bands": [{"when": "cut > 0", "badge": "With age cut", "tone": "maybe", "text": "Before tax and insurance. The pension starts {cut} before 62, so it is {cutp} smaller for good."}, {"badge": "No age cut", "tone": "yes", "text": "Before tax and insurance, rounded down to a whole dollar as the law says."}]}, {"id": "syr", "label": "Step 1. Service in the formula", "decimals": 0, "unit": "years", "formula": "floor(tm / 12)", "bands": [{"when": "kind == \"def\"", "badge": "No sick leave", "tone": "maybe", "text": "Extra months: {tmm}. A deferred pension gives no credit for unused sick leave."}, {"when": "sick == 0", "badge": "No sick leave", "tone": "yes", "text": "Extra months: {tmm}. Days that do not fill a month are dropped."}, {"badge": "With sick leave", "tone": "yes", "text": "Extra months: {tmm}. Sick leave alone: {sdm} mo {sdd} d. Days that do not fill a month are dropped."}]}, {"id": "gross", "label": "Step 2. Pension per year before reductions", "decimals": 2, "prefix": "$", "formula": "a0", "bands": [{"when": "kind == \"spec\"", "badge": "1.7% and 1%", "tone": "yes", "text": "1.7 percent of the high-3 for each of the first 20 years, then 1 percent."}, {"when": "kind == \"reg\" and age >= 744 and tm >= 240", "badge": "1.1%", "tone": "yes", "text": "1.1 percent of the high-3 for each year, because you leave at 62 or later with at least 20 years."}, {"badge": "1%", "tone": "yes", "text": "1 percent of the high-3 for each year."}]}, {"id": "aft", "label": "Step 3. After the age cut", "showIf": "cut > 0", "decimals": 2, "prefix": "$", "formula": "a1", "note": "Per year. 5/12 of 1 percent off for each full month under 62."}, {"id": "svc", "label": "Step 4. Cost of the survivor benefit, per year", "showIf": "surv != \"none\"", "decimals": 2, "prefix": "$", "formula": "red", "note": "10 percent for the full benefit, 5 percent for the partial one."}, {"id": "svm", "label": "Your spouse would get, per month", "showIf": "surv != \"none\"", "decimals": 0, "prefix": "$", "formula": "floor(a1 * if(surv == \"full\", 0.5, 0.25) / 12 + 0.000001)", "note": "Half or a quarter of the pension before the survivor cost, plus the yearly raises you had received."}, {"id": "sup", "label": "FERS supplement per month, estimate", "showIf": "ss > 0 and kind != \"def\" and age < 744 and cut == 0", "decimals": 0, "prefix": "$", "formula": "ss * min(40, floor(ys + ms / 12 + 0.5)) / 40", "bands": [{"when": "kind == \"early\" and ay < 57", "badge": "From 57 to 62", "tone": "maybe", "text": "It waits until your minimum retirement age. Only civilian years count, and earnings above the yearly limit reduce it."}, {"badge": "Until 62", "tone": "yes", "text": "Only civilian years count, so take military years out. Earnings above the yearly limit reduce it."}]}, {"id": "tm2", "label": "tm2", "hidden": true, "decimals": 0, "formula": "tm + 12"}, {"id": "cut2", "label": "cut2", "hidden": true, "decimals": 0, "formula": "if((kind == \"spec\" or ys >= 29 or age >= 732 or (ys >= 19 and age >= 708)), 0, max(0, 731 - age))"}, {"id": "more", "label": "Pension per month if you work 12 more months", "showIf": "kind == \"reg\" or kind == \"spec\"", "decimals": 0, "prefix": "$", "formula": "floor(round(hi3 * if(kind == \"spec\", 0.34 + (tm2 - 240) / 1200, tm2 * if(age >= 732 and tm2 >= 240, 1.1, 1) / 1200) * (1 - cut2 / 240), 2) * (1 - if(surv == \"full\", 0.1, if(surv == \"half\", 0.05, 0))) / 12 + 0.000001)", "bands": [{"when": "kind == \"reg\" and age >= 732 and tm2 >= 240 and (age < 744 or tm < 240)", "badge": "Reaches 1.1%", "tone": "yes", "text": "Same high-3 and survivor choice. The extra year moves you to the 1.1 percent formula."}, {"when": "cut > 0", "badge": "Smaller age cut", "tone": "yes", "text": "Same high-3 and survivor choice, one more year of service and a smaller age cut."}, {"badge": "One more year", "tone": "yes", "text": "Same high-3 and survivor choice, one more year of service."}]}], "url": "https://www.opm.gov/retirement-center/fers-information/computation/", "urlLabel": "OPM: FERS computation", "footnote": "Estimate for full-time FERS service, for people who leave in 2027 or later (minimum age 57). It leaves out part-time work, a CSRS part, court orders, tax, health insurance and the TSP. StudyDex is not a government site and this is not financial advice. OPM decides the real amount."}
  caption: "Built from 5 U.S.C. 8415, 8419, 8421 and 8463, chapter 50 of the OPM CSRS and FERS Handbook, and OPM Benefits Administration Letter 18-103."
faq:
  - q: "How much is a FERS pension after 20 years?"
    a: "About 20 percent of your high-3 salary, or 22 percent if you leave at 62 or later. With a high-3 of $90,000 that is $1,500 a month under the 1 percent formula and $1,650 under the 1.1 percent formula, before tax, insurance and any survivor benefit. A special category employee gets 34 percent, or $2,550 a month."
  - q: "Is there a maximum FERS pension?"
    a: "No. OPM's handbook says there is no maximum annuity under FERS, unlike the older CSRS system with its 80 percent limit. The pension keeps growing by 1 or 1.1 percent of your high-3 for every year you work. In practice, 40 years give 40 to 44 percent, so savings in the TSP and Social Security carry the rest."
  - q: "Is a FERS pension taxed?"
    a: "Yes, most of it is taxed as ordinary federal income. A small part of every payment is tax free, because it returns contributions you already paid tax on. OPM works out the taxable part and shows it on the yearly CSA 1099-R form. State rules differ. The calculator shows the amount before federal tax, state tax and health insurance."
  - q: "Does part-time work lower a FERS pension?"
    a: "Yes. The high-3 is figured with the full-time salary for the job, but the result is then prorated by the hours you worked compared with full time. Part-time years still count in full toward the years you need to qualify. The calculator on this page is for full-time service, so ask your HR office for that estimate."
  - q: "Do I pay for a survivor benefit if I am not married?"
    a: "Not unless a court order gives one to a former spouse, or you choose it for a person with a financial interest in your life, called an insurable interest. That choice costs more: 10 percent, plus 5 percent for each full 5 years the person is younger than you, up to 40 percent. You also have to be in good health."
  - q: "Why is my official estimate different from the calculator?"
    a: "The usual reasons are the service date, a refund or an unpaid military deposit, part-time periods, and a high-3 with raises in the middle of a year. Some transferees also have a CSRS part, which uses higher rates. Compare the service months first. One month changes a $90,000 pension by only $6.25, so a big gap points to missing years."
---
## How is a FERS pension calculated?

**FERS pension per year = high-3 average salary x years of service x 1 percent.** The rate is 1.1 percent if you leave at 62 or later with at least 20 years. Law enforcement officers, firefighters and air traffic controllers get 1.7 percent for each of their first 20 years and 1 percent after that.

An example: a high-3 of $90,000 and 25 years give $90,000 x 25 x 1 percent = $22,500 a year, or $1,875 a month. Then come the steps that change it: sick leave adds months, an early start takes off a percentage, and a survivor benefit takes off up to 10 percent. OPM divides the result by 12 and drops the cents.

The calculator does the steps in that order, and also shows what 12 more months of work would add. It does not decide whether you may go yet. For that, look up [the age and years for each FERS route](/study-guides/government-civics/fers-retirement).

## How much FERS pension will I get?

A pension after 20 to 35 years replaces between 20 and 38.5 percent of the high-3 salary. Take your years from the table, and multiply the amount by your high-3 divided by 10,000. With 25 years and a high-3 of $90,000 that is 9 x $208, or about $1,875 a month before any reduction.

{{figure:diagram}}

Monthly pension for each $10,000 of high-3 salary:

| Years, with sick leave | MRA+10, start at 57 | 1% formula | 1.1% formula, at 62+ | Special category |
|---|---|---|---|---|
| 5 | - | $42 | - | - |
| 10 | $63 | $83 | - | - |
| 15 | $94 | $125 | - | - |
| 20 | $126 | $167 | $183 | $283 |
| 25 | $157 | $208 | $229 | $325 |
| 30 | - | $250 | $275 | $367 |
| 35 | - | $292 | $321 | $408 |
| 40 | - | $333 | $367 | $450 |

The first column has the age cut of 24.6 percent built in. Why not 25? OPM counts full months under 62. If you turned 57 a few days before the pension starts, 59 full months are left, not 60.

Five people with the same $90,000 high-3 show how far apart the results are:

| Person | Service counted | Per year, before reductions | Age cut | Paid per month |
|---|---|---|---|---|
| Regular, 60 with 25 years, 1,000 sick hours, full survivor | 25 y 5 m | $22,875 | None | $1,715 |
| Same person, two years later at 62 | 27 y 5 m | $27,142 | None | $2,035 |
| MRA+10 at 57 with 12 years, no survivor | 12 y 0 m | $10,800 | 24.6% | $678 |
| Firefighter, 50 with 22 years, full survivor | 22 y 0 m | $32,400 | None | $2,430 |
| Deferred at 62 with 8 years, no survivor | 8 y 0 m | $7,200 | None | $600 |

The first two rows are the same worker. Two more years bring $320 a month more, because the 1.1 percent rate applies to all the years, not only to the last two.

## What counts in the high-3 average?

The high-3 is your highest average basic pay over any three years in a row. It includes locality pay, and other pay that retirement deductions are taken from, such as shift rates. Overtime, bonuses and allowances stay out. For most people it is the last three years, but it can be an earlier period.

It is an average, not your final salary. Three years at $85,000, $88,000 and $91,000 give $88,000. If a raise came in the middle of a year, OPM weighs each rate by the time you earned it. Use the adjusted basic pay (box 20C) on each [SF-50](/study-guides/government-civics/sf-50) from those years, not the total salary, because the total can hold pay that does not count.

A print of your pay history, estimate and Social Security statement carries everything a thief needs. A small shredder deals with the old drafts.

{{product:micro-cut-shredder}}

## How much does sick leave add to a FERS pension?

All unused sick leave counts when an immediate pension is figured. OPM's chart treats 2,087 hours as one year and 174 hours as one month, and rounds up to the next number on the chart. The leave adds to your service, but it never helps you qualify to retire.

| Unused hours | Work days | Service added | Extra per month, high-3 of $90,000 |
|---|---|---|---|
| 174 | 22 | 1 month | $6.25 |
| 522 | 65 | 3 months | $18.75 |
| 1,044 | 130.5 | 6 months | $37.50 |
| 1,565 | 196 | 9 months | $56.25 |
| 2,087 | 261 | 1 year | $75.00 |
| 3,131 | 391 | 1 year 6 months | $112.50 |
| 4,174 | 522 | 2 years | $150.00 |

Two details decide whether the last hours pay:

- **Only full months count.** Days from your service and from your sick leave are added together, and what is left under 30 days is dropped. A few more hours can complete a month, or be worth nothing.
- **Sick leave can bring the 1.1 percent rate.** If you are 62 with 19 years and 8 months, 696 hours of sick leave lift you to 20 years. OPM confirmed in 2018 that the higher rate then applies.

A deferred pension gets no sick leave credit at all. Your balance is on your [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement).

{{product:highlighters}}

## What does a survivor benefit cost under FERS?

A full survivor benefit costs 10 percent of your pension and pays your spouse 50 percent of it after your death. A partial one costs 5 percent and pays 25 percent. Both are figured after the age cut. If you are married, the full benefit is automatic unless your spouse agrees to less in a notarized form.

On a pension of $22,500 a year the full choice costs $2,250. You get $1,687 a month, and your spouse would get $937 a month. The cost stops the month after the marriage ends, unless a court order gives the benefit to a former spouse.

## How is the FERS supplement calculated?

The short formula is your Social Security benefit at 62 x years of civilian FERS service / 40. With an estimate of $1,600 a month and 25 years, that is about $1,000 a month until you turn 62. Years are rounded to the nearest whole number. Military years and sick leave do not count here.

OPM's own number will differ a little. It builds the Social Security part from your federal basic pay alone and fills in the years before you were hired. Work outside the government does not raise it. The supplement gets no yearly raises, and it shrinks if you earn more than the Social Security limit ($25,560 for 2027).

## Does a FERS pension go up every year?

For most retirees only from 62. The raise follows inflation, with a brake: up to 2 percent it is paid in full, between 2 and 3 percent it is 2 percent, and above 3 percent it is one point less. For January 2027 that gives 2.6 percent, while the older CSRS system pays 3.6 percent. Special category retirees, disability retirees and survivors get raises before 62. In the first year the raise is prorated.

Other guides on federal jobs and records are in the [government and civics section](/study-guides/government-civics).

{{figure:infographic}}

## Sources

- [OPM: FERS computation](https://www.opm.gov/retirement-center/fers-information/computation/) and [Types of retirement](https://www.opm.gov/retirement-center/fers-information/types-of-retirement/)
- [OPM CSRS and FERS Handbook, chapter 50](https://www.opm.gov/retirement-center/publications-forms/csrsfers-handbook/c050.pdf), formula, sick leave chart and worked examples, and [chapter 51](https://www.opm.gov/retirement-center/publications-forms/csrsfers-handbook/c051.pdf), the supplement
- [OPM Benefits Administration Letter 18-103](https://www.opm.gov/retirement-center/publications-forms/benefits-administration-letters/2018/18-103.pdf), sick leave and the 1.1 percent formula
- [5 U.S.C. 8415, computation](https://www.law.cornell.edu/uscode/text/5/8415), [8419, survivor reduction](https://www.law.cornell.edu/uscode/text/5/8419), [8421, supplement](https://www.law.cornell.edu/uscode/text/5/8421), [8442, widows and widowers](https://www.law.cornell.edu/uscode/text/5/8442), [8462, cost-of-living](https://www.law.cornell.edu/uscode/text/5/8462) and [8463, monthly rate](https://www.law.cornell.edu/uscode/text/5/8463)
- [5 CFR part 842](https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-842), subparts D, E and F
- [OPM: Cost-of-living adjustments](https://www.opm.gov/support/retirement/faq/cost-of-living-adjustments/), the 2027 rates
- [IRS Publication 721](https://www.irs.gov/publications/p721), how the tax-free part of a federal pension is figured

Last checked: January 1, 2027.
