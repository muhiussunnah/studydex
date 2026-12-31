---
title: "TDIU: Requirements, Pay, Income Limit and VA's Real Approval Numbers"
slug: "tdiu"
subject: "veterans-benefits"
volume: 5400
publishAt: "2027-02-24T15:29:00.000Z"
updated: "2027-02-24"
answer: "TDIU pays a veteran at the 100 percent rate, $4,080.37 a month alone, when service-connected conditions prevent steady work that supports them. It takes one disability at 60 percent, or one at 40 percent with 70 percent combined. In the last sample VA's Inspector General studied, about 49 percent of decisions granted it."
metaTitle: "TDIU Requirements, Pay, Income Limit and Approval Rate"
metaDescription: "TDIU pays the 100 percent VA rate below a 100 percent rating. Check the 60 or 40 and 70 percent test, the income limit and how many decisions grant it."
products: ["fireproof-box","highlighters","index-cards","micro-cut-shredder"]
figures:
  diagram: {"alt":"Two routes to TDIU. Schedular route under 38 CFR 4.16(a): one disability at 60 percent, or one at 40 percent and 70 percent combined, decided by the regional office. Extra-schedular route under 38 CFR 4.16(b): percentages not met, the file goes to the Director of Compensation Service. Both need proof that service-connected conditions rule out substantially gainful work, and both pay the 100 percent rate","caption":"Both routes to TDIU need the same proof about work. Source: 38 CFR 4.16, as in force on December 29, 2026.","width":1600,"height":900}
  infographic: {"alt":"TDIU infographic: 49 percent of decisions granted in the Inspector General's sample year, 21,104 granted against 21,736 denied; share of decisions with a processing error, 74 percent of grants and 76 percent of denials; the two percentage tests; the 16,330 dollar poverty threshold for marginal work; monthly pay of 4,080 dollars alone and 4,307 dollars with a spouse; and the three forms used","caption":"TDIU in numbers: decisions, errors, thresholds and pay. Built from 38 CFR 4.16, VA OIG report 23-01772-162, Census poverty thresholds and VA's rates effective December 1, 2026.","width":1200,"height":3576}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Follows 38 CFR 4.16 (TDIU), 4.25 and 4.26 (combining), the 2025 Census poverty threshold for one person and VA's rates effective December 1, 2026."
  props: {"title":"TDIU percentage and income check","prompt":"Use the ratings on your latest decision letter. Leave a box empty if you do not need it.","inputs":[{"id":"combined","label":"Combined rating VA pays you now","options":[{"label":"10 percent","value":10},{"label":"20 percent","value":20},{"label":"30 percent","value":30},{"label":"40 percent","value":40},{"label":"50 percent","value":50},{"label":"60 percent","value":60},{"label":"70 percent","value":70},{"label":"80 percent","value":80},{"label":"90 percent","value":90}]},{"id":"single","label":"Your highest single rating","options":[{"label":"10 percent","value":10},{"label":"20 percent","value":20},{"label":"30 percent","value":30},{"label":"40 percent","value":40},{"label":"50 percent","value":50},{"label":"60 percent","value":60},{"label":"70 percent","value":70},{"label":"80 percent","value":80},{"label":"90 percent","value":90}]},{"id":"link","label":"Do several ratings belong together?","options":[{"label":"No, or I have only one rating","value":"none"},{"label":"Yes: both arms, or both legs","value":"both"},{"label":"Yes: one limb, one body system, one accident or one cause","value":"cause"}],"help":"38 CFR 4.16(a) counts these as one disability. If a larger group includes both legs or both arms, combine that pair in the VA math calculator first."},{"id":"g1","label":"First rating in that group","unit":"%","min":0,"max":100,"whole":true,"emptyAs":0,"showIf":"link != \"none\""},{"id":"g2","label":"Second rating in that group","unit":"%","min":0,"max":100,"whole":true,"emptyAs":0,"showIf":"link != \"none\""},{"id":"g3","label":"Third rating in that group","unit":"%","min":0,"max":100,"whole":true,"emptyAs":0,"showIf":"link != \"none\""},{"id":"g4","label":"Fourth rating in that group","unit":"%","min":0,"max":100,"whole":true,"emptyAs":0,"showIf":"link != \"none\""},{"id":"work","label":"Work in the last 12 months","options":[{"label":"None","value":"none"},{"label":"Some, in an ordinary job","value":"job"},{"label":"Some, in a protected job","value":"safe"}],"help":"Protected: a family business, a sheltered workshop or a job kept only through special treatment."},{"id":"pay","label":"Earned income in those 12 months","unit":"$","min":0,"max":300000,"emptyAs":0,"showIf":"work != \"none\""}],"tables":{"now":{"rows":["10 186.92","20 369.5","30 572.36","40 824.49","50 1173.68","60 1486.68","70 1873.55","80 2177.83","90 2447.34"]}},"checks":[{"when":"single > combined","text":"The highest single rating cannot be above the combined rating. Check both figures on the decision letter."},{"when":"link != \"none\" and max(g1, max(g2, max(g3, g4))) > single","text":"One rating in the group is higher than your highest single rating. Check the boxes."},{"when":"link != \"none\" and (g1 > 0) + (g2 > 0) + (g3 > 0) + (g4 > 0) < 2","text":"Enter at least two ratings for the group, or answer No."}],"results":[{"id":"p","label":"p","hidden":true,"formula":"if(link == \"none\", 0, max(g1, g2))"},{"id":"q","label":"q","hidden":true,"formula":"if(link == \"none\", 0, min(g1, g2))"},{"id":"s","label":"s","hidden":true,"formula":"if(link == \"none\", 0, max(g3, g4))"},{"id":"t","label":"t","hidden":true,"formula":"if(link == \"none\", 0, min(g3, g4))"},{"id":"h1","label":"h1","hidden":true,"formula":"max(p, s)"},{"id":"h2","label":"h2","hidden":true,"formula":"max(min(p, s), max(q, t))"},{"id":"h3","label":"h3","hidden":true,"formula":"min(min(p, s), max(q, t))"},{"id":"h4","label":"h4","hidden":true,"formula":"min(q, t)"},{"id":"c2","label":"c2","hidden":true,"formula":"round(h1 + (100 - h1) * h2 / 100)"},{"id":"c3","label":"c3","hidden":true,"formula":"round(c2 + (100 - c2) * h3 / 100)"},{"id":"c4","label":"c4","hidden":true,"formula":"round(c3 + (100 - c3) * h4 / 100)"},{"id":"group","label":"Your group counted as one disability","showIf":"link != \"none\"","formula":"if(link == \"both\", min(100, round(c4 * 1.1)), c4)","decimals":0,"unit":"%","note":"Combined under 38 CFR 4.25. For both arms or both legs, 10 percent of the value is added."},{"id":"one","label":"Highest value that counts as one disability","formula":"if(link == \"none\", single, max(single, group))","decimals":0,"unit":"%","bands":[{"when":"value >= 60","badge":"60 percent test met","tone":"yes","text":"The percentages for the regular route in 38 CFR 4.16(a) are there. VA still has to find that service-connected conditions keep you from substantially gainful work."},{"when":"value >= 40 and combined >= 70","badge":"40 and 70 percent test met","tone":"yes","text":"One disability at 40 percent or more and {combined} combined meet 38 CFR 4.16(a). VA still has to find that service-connected conditions keep you from substantially gainful work."},{"when":"value >= 55","badge":"Borderline","tone":"maybe","text":"The group stands at {one}, and a combined rating is normally rounded to the nearest ten. We found no published decision that settles whether 55 to 59 is enough for a group. Ask an accredited representative."},{"badge":"Percentages not met","tone":"maybe","text":"The regular route needs 60 in one disability, or 40 in one and 70 combined. The extra-schedular route in 38 CFR 4.16(b) stays open when service-connected conditions still prevent work."}]},{"id":"room","label":"Earnings compared with the $16,330 poverty threshold","formula":"if(work == \"none\", 16330, 16330 - pay)","decimals":0,"prefix":"$","note":"The figure shows how far you are below the threshold. A minus means above it.","bands":[{"when":"work == \"none\"","badge":"No earnings","tone":"yes","text":"No earned income stands in the way of a claim. The reason you stopped working is what VA examines."},{"when":"value >= 0","badge":"Marginal work","tone":"yes","text":"Earned income that does not exceed the threshold for one person is generally marginal employment and does not rule out TDIU."},{"when":"work == \"safe\"","badge":"Depends on the facts","tone":"maybe","text":"Above the threshold, work can still be marginal when it is protected. VA decides that case by case."},{"badge":"Above the threshold","tone":"no","text":"VA will normally see ordinary work above the threshold as substantially gainful."}]},{"id":"gain","label":"What TDIU would add a month","formula":"4080.37 - now(combined)","decimals":2,"prefix":"$","note":"For a veteran alone, rates effective December 1, 2026."}],"url":"https://www.ecfr.gov/current/title-38/section-4.16","urlLabel":"38 CFR 4.16, total disability ratings based on unemployability","footnote":"A planning aid, not a VA decision. The threshold is the 2025 Census figure for one person of any age."}
faq:
  - q: "Can you work while receiving TDIU?"
    a: "Yes, within limits. Marginal work is allowed, which generally means earned income up to the Census poverty threshold for one person, $16,330 for 2025. A protected job can pay more and still count as marginal. If you take substantially gainful work, 38 CFR 3.343(c) says the rating may not be reduced for that reason alone until you have kept the job for 12 months in a row."
  - q: "Is TDIU permanent?"
    a: "Not automatically. Some veterans receive it with permanent and total status, others can be examined again. To end TDIU, VA must show actual employability by clear and convincing evidence, which is a higher bar than for an ordinary reduction. VA may send you VA Form 21-4140 to ask about work in the past 12 months; answer it by the date in the letter."
  - q: "Does VA look at age for TDIU?"
    a: "No. Under 38 CFR 3.341(a) and 4.19 the decision is made without regard to advancing age, so being 75 or already retired is no reason to refuse. The question is whether the service-connected conditions alone would rule out substantially gainful work. Conditions that are not service-connected are left out as well."
  - q: "Can you get TDIU and Social Security disability together?"
    a: "Yes. VA compensation and Social Security Disability Insurance do not reduce each other. The tests differ: Social Security counts every medical condition and your age, while TDIU counts only service-connected conditions. A Social Security award is useful evidence if the same service-connected conditions caused it, but it does not decide the VA claim."
  - q: "What is the difference between TDIU and a 100 percent rating?"
    a: "The monthly payment is the same, the reason is not. A schedular 100 percent rating comes from the severity of the conditions and has no work limit. TDIU keeps your real rating, for example 70 percent, and pays the 100 percent rate because you cannot keep substantially gainful work. That is why earnings matter only for TDIU."
  - q: "What form do I need for TDIU?"
    a: "VA Form 21-8940, the application for increased compensation based on unemployability. It asks for your employers and highest earnings, your education and the date you became too disabled to work. Former employers complete VA Form 21-4192. If you are also asking for a higher rating, the TDIU question belongs to the same claim."
---
## What is TDIU?

**TDIU, total disability based on individual unemployability, is a VA rating that pays the 100 percent rate to a veteran whose service-connected conditions prevent substantially gainful work.** The percentage on the decision does not change. A veteran rated 70 percent stays rated 70 percent and is paid $4,080.37 a month instead of $1,873.55, at the rates effective December 1, 2026.

The rule is 38 CFR 4.16. It was last amended in January 2014, so older explanations of the percentages are mostly still right. What changes every year is the money: the monthly rate, and the poverty threshold that VA uses to judge part-time work. About 377,000 veterans receive TDIU, according to a July 2024 report by VA's Office of Inspector General that uses VA statistics from April 2023.

## What are the requirements for TDIU?

You need two things: a high enough rating, and proof that service-connected conditions alone rule out steady work that supports you. The rating test is met with one disability at 60 percent or more, or with two or more disabilities when one is at least 40 percent and the combined rating is at least 70 percent.

{{figure:diagram}}

Several ratings can count as one disability for this test. Many letters never mention it. 38 CFR 4.16(a) lists five kinds of groups, and the group is combined with the same table as every other VA rating:

| Counts as one disability | Example ratings | Value of the group | Test |
|---|---|---|---|
| Both legs or both arms, with the bilateral factor | Right knee 40, left knee 30 | 58, plus 10 percent of 58 = 64 | 60 percent met |
| One body system, such as orthopedic | Back 40, shoulder 20, knee 20 | 62 | 60 percent met |
| One cause or one accident | Back 40, nerve pain in both legs 20 and 20 | Legs 40 with the bilateral factor, then 40 and 40 = 64 | 60 percent met |
| One leg or one arm | Knee 30, ankle 20 | 44 | 40 percent met, needs 70 combined |
| Nothing in common | Migraine 50, knee 10 | 50 | 40 percent met, needs 70 combined |

Injuries from combat and disabilities from time as a prisoner of war form groups too. The examples are ours. The Board of Veterans' Appeals applies the combined ratings table to such groups, following *Moody v. Wilkie* (2018). If your group lands between 55 and 59, get advice before you rely on it: we found no published decision that settles whether the rounded or the exact value counts.

Work out the group first with the [VA math calculator](/study-guides/veterans-benefits/va-math-calculator), then type the ratings into the check above.

### When the percentages are not met

The claim is not over. Under 38 CFR 4.16(b), a rating office that finds you unemployable because of service-connected conditions should send the case to the Director of Compensation Service, who can approve TDIU at any percentage. Say plainly in the claim that you ask for extra-schedular consideration, and list your work history and education.

## What is the TDIU approval rate?

VA does not publish one. The closest official figure is about 49 percent: VA's Office of Inspector General estimated 21,104 decisions that granted TDIU and 21,736 that denied it between May 1, 2022 and April 30, 2023. The percentage is our arithmetic from those two numbers.

The more useful part of that report is what went wrong:

| Finding in the sample year | Granted claims | Denied claims |
|---|---|---|
| Estimated decisions | 21,104 | 21,736 |
| At least one processing error | 74 percent | 76 percent |
| Error that changed the money | 26 percent | 10 percent |
| Error that could have changed the money | 29 percent | 30 percent |

The Inspector General also found that a third of the grants, 34 percent, had a wrong effective date, and that half of the denials left out relevant facts of the case. So read both kinds of letters closely. In a grant, compare the effective date with the day you first claimed or became unable to work. In a denial, check that your education, your job history and each service-connected condition are actually discussed.

Go through the decision with one color for facts VA used and another for facts it left out. The second color is the outline of your answer.

{{product:highlighters}}

## How much can you earn on TDIU?

The usual line is the Census poverty threshold for one person. For 2025 that is $16,330, and earned income that does not exceed it is generally marginal employment, which does not block TDIU. The Census Bureau updates the table every year, so check the newest one before you apply.

Only earnings from work count. VA compensation, Social Security, a pension from an old employer and a spouse's wages do not.

Income above the line is not always the end. Work can still be marginal when it is protected, for example in a family business or a sheltered workshop. In *LaBruzza v. McDonough* (2024), the veterans court described a protected job as a lower-income position above the threshold in which the veteran is shielded from competition because of a service-connected disability. Ordinary workplace accommodations are not enough by themselves.

VA must also look at more than pay. *Ray v. Wilkie* (2019) says the test has an economic part and a noneconomic part: your education, skills and work history, and whether you can do the physical and mental tasks a job asks for. A former mechanic and a former bookkeeper with the same back rating can therefore get different answers.

## How much does TDIU pay?

TDIU pays exactly what a 100 percent rating pays: $4,080.37 a month for a veteran alone and $4,307.87 with a spouse, effective December 1, 2026. The gain depends on where you start.

| Your combined rating | Paid now, veteran alone | Added by TDIU each month |
|---|---|---|
| 40 percent | $824.49 | $3,255.88 |
| 60 percent | $1,486.68 | $2,593.69 |
| 70 percent | $1,873.55 | $2,206.82 |
| 80 percent | $2,177.83 | $1,902.54 |
| 90 percent | $2,447.34 | $1,633.03 |

There can be one step more. When TDIU rests on a single disability and the other conditions combine to at least 60 percent, the Inspector General's report confirms that this counts as a single 100 percent disability for special monthly compensation at the housebound level, $4,567.24 for a veteran alone. Ask about it if that describes your ratings.

## How do you apply for TDIU?

File VA Form 21-8940 and give VA a clear picture of work: what you did, when you stopped and which condition stopped you. The form can go in on VA.gov, by mail or with help from a representative.

1. **List the last five years you worked**, with employers, dates, hours, highest monthly earnings and time lost to illness. The form asks for all of it.
2. **Name the conditions that end the work**, and only service-connected ones.
3. **Ask your last employers for VA Form 21-4192.** It confirms dates, duties and any concessions they made for you.
4. **Describe tasks, not labels.** "I can sit for 20 minutes, then have to lie down" tells a rater more than "severe pain".
5. **Keep a copy of everything** and note the date of filing, which can decide the effective date.

If you served in uniform until recently, your last [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement) shows your final pay and helps with the earnings boxes.

Job letters, pay records and medical statements are hard to replace years later, when VA may ask again. Store the originals together in one protected place.

{{product:fireproof-box}}

This is general information, not legal or medical advice. A [VA-accredited representative](https://www.va.gov/get-help-from-accredited-representative/) from a veterans service organization can prepare the claim with you for free, and other [veterans benefits guides](/study-guides/veterans-benefits) explain how single conditions are rated.

{{figure:infographic}}

## Sources

- [38 CFR 4.16, Total disability ratings for compensation based on unemployability (eCFR, read as of December 29, 2026)](https://www.ecfr.gov/current/title-38/section-4.16)
- [38 CFR 3.341, Total disability ratings for compensation purposes](https://www.ecfr.gov/current/title-38/section-3.341) and [38 CFR 3.343, Continuance of total disability ratings](https://www.ecfr.gov/current/title-38/section-3.343)
- [VA, Individual Unemployability if you can't work](https://www.va.gov/disability/eligibility/special-claims/unemployability/)
- [VA Office of Inspector General, report 23-01772-162, July 17, 2024 (PDF)](https://www.oversight.gov/sites/default/files/documents/reports/2024-07/VAOIG-23-01772-162.pdf)
- [US Census Bureau, Poverty thresholds, 2025 table](https://www.census.gov/data/tables/time-series/demo/income-poverty/historical-poverty-thresholds.html)
- [VA, Current Veterans disability compensation rates (effective December 1, 2026)](https://www.va.gov/disability/compensation-rates/veteran-rates/)
- [VA, Special monthly compensation rates (effective December 1, 2026)](https://www.va.gov/disability/compensation-rates/special-monthly-compensation-rates/)
- [Social Security Administration, Information for Military and Veterans](https://www.ssa.gov/people/veterans/)
- [Board of Veterans' Appeals, decision 25009285, July 16, 2025, citing Moody and Ray](https://www.va.gov/vetapp25/Files7/25009285.txt) and [decision 25005686, April 25, 2025, citing LaBruzza](https://www.va.gov/vetapp25/Files4/25005686.txt)

Last checked: January 1, 2027.
