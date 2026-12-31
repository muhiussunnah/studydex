---
title: "Migraine VA Rating: 0, 10, 30 or 50 Percent and How VA Decides"
slug: "migraine-va-rating"
subject: "veterans-benefits"
volume: 8100
publishAt: "2027-03-09T15:40:00.000Z"
updated: "2027-03-09"
answer: "A migraine VA rating is 0, 10, 30 or 50 percent under diagnostic code 8100, and 50 is the highest. VA counts prostrating attacks: one every two months for 10 percent, one a month for 30. For 50 percent the attacks must come more than once a month, be completely prostrating and prolonged, and seriously hurt your ability to earn."
metaTitle: "Migraine VA Rating: 10, 30 or 50 Percent (DC 8100)"
metaDescription: "Migraine VA rating explained: 10, 30 or 50 percent under code 8100. Turn a headache log into attacks a month and see which level the numbers support."
products: ["index-cards","fireproof-box","highlighters","micro-cut-shredder"]
figures:
  diagram: {"alt":"Migraine VA rating levels under diagnostic code 8100: less than one prostrating attack in two months is 0 percent, one in two months is 10 percent, one a month is 30 percent, and very frequent attacks that are completely prostrating, prolonged and cause severe economic inadaptability are 50 percent, with monthly pay for a veteran alone of 186.92, 572.36 and 1,173.68 dollars","caption":"The four levels of diagnostic code 8100 and what each pays on its own. Source: 38 CFR 4.124a and VA rates effective December 1, 2026.","width":1600,"height":900}
  infographic: {"alt":"Migraine VA rating infographic: 1.3 million migraine ratings on VA's books; the 50 percent level is the highest; the three words that decide 50 percent, very frequent, completely prostrating and prolonged, with the meaning given to each; four Board of Veterans' Appeals decisions side by side, two at 30 and two at 50 percent; and what to write down after each attack","caption":"What separates a 30 from a 50 percent migraine rating. Built from 38 CFR 4.124a, VA's headache questionnaire, Board decisions and the fiscal year 2025 benefits report.","width":1200,"height":3416}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Follows diagnostic code 8100 in 38 CFR 4.124a and the frequency questions in VA's headache questionnaire. Pay is VA's rate effective December 1, 2026."
  props: {"title":"Migraine log to rating level","prompt":"Count the attacks in your headache log. A prostrating attack is one that leaves you unable to do ordinary activities.","inputs":[{"id":"months","label":"Months the log covers","min":1,"max":36,"whole":true,"help":"The rule looks at the last several months, so three or more months say much more than one."},{"id":"attacks","label":"Prostrating attacks in that time","min":0,"max":900,"whole":true},{"id":"severe","label":"How many were completely prostrating and prolonged","min":0,"max":900,"whole":true,"emptyAs":0,"help":"You could do nothing at all, and it lasted for hours or into the next day."},{"id":"econ","label":"Effect on work and income","options":[{"label":"Little or none","value":"low"},{"label":"Some lost hours or days","value":"some"},{"label":"Severe: job lost, hours cut or repeated absence","value":"high"}]}],"checks":[{"when":"severe > attacks","text":"The completely prostrating attacks are part of all prostrating attacks, so the second number cannot be higher than the first."},{"when":"attacks > months * 31","text":"That is more than one attack a day. Check the number of months."}],"results":[{"id":"rate","label":"Prostrating attacks a month","formula":"round(attacks / months, 2)","decimals":2},{"id":"hard","label":"Completely prostrating and prolonged, a month","formula":"round(severe / months, 2)","decimals":2},{"id":"level","label":"Level the numbers point to","formula":"if(severe / months > 1 and econ == \"high\", 50, if(attacks / months >= 1, 30, if(attacks / months >= 0.5, 10, 0)))","decimals":0,"unit":"%","bands":[{"when":"value == 50","badge":"50 percent, the highest level","tone":"yes","text":"More than one completely prostrating and prolonged attack a month with a severe effect on earning can fit the top level. How far above one a month is not fixed: a 2025 Board decision did not accept about two. VA will want records that show the work effect."},{"when":"value == 30 and severe / months > 1","badge":"30 percent, close to 50","tone":"maybe","text":"The attacks are frequent and severe enough for the top level. What is missing is severe economic inadaptability, so the effect on work decides."},{"when":"value == 30","badge":"30 percent","tone":"yes","text":"An average of one prostrating attack a month fits this level. For 50 percent the attacks must also be completely prostrating, prolonged and more frequent than once a month."},{"when":"value == 10","badge":"10 percent","tone":"maybe","text":"One prostrating attack in two months fits this level. {need} more in the same period would average one a month."},{"badge":"0 percent","tone":"no","text":"Less than one prostrating attack in two months is a 0 percent rating. Once service connection is granted, you can file for an increase when attacks become more frequent."}]},{"id":"need","label":"How many attacks the log is below one a month","showIf":"attacks / months < 1","formula":"months - attacks","decimals":0},{"id":"pay","label":"Pay for this rating alone, a month","formula":"if(level == 50, 1173.68, if(level == 30, 572.36, if(level == 10, 186.92, 0)))","decimals":2,"prefix":"$","note":"Veteran without dependents and without other ratings, effective December 1, 2026."}],"url":"https://www.ecfr.gov/current/title-38/section-4.124a","urlLabel":"38 CFR 4.124a, diagnostic code 8100","footnote":"A planning aid, not medical advice and not a VA decision. VA rates the whole record, including the examiner's report."}
faq:
  - q: "Can you get more than 50 percent for migraines?"
    a: "Not from code 8100, where 50 percent is the top. More is possible in two ways: other service-connected conditions are combined with the migraine rating, or VA grants individual unemployability because service-connected conditions keep you from working. A migraine rating of 50 percent alone does not meet the regular 60 percent test for that benefit."
  - q: "What is the VA rating for tension headaches?"
    a: "VA has no separate code for them. Its examiners use one headache questionnaire that asks the same question for migraine and non-migraine pain: how often prostrating attacks happen. In practice other headaches are usually rated by comparison with code 8100 under 38 CFR 4.20, so the same 0, 10, 30 and 50 percent levels apply."
  - q: "Can migraines be secondary to another condition?"
    a: "Yes. Under 38 CFR 3.310 a condition caused or made worse by a service-connected disability can be service connected too. A doctor's opinion has to explain the link in your case. After a traumatic brain injury, the rating schedule itself says migraine is rated separately under its own code when it has been diagnosed."
  - q: "Do I need a doctor's note for every attack?"
    a: "No. Few people see a doctor during an attack, and lay statements count as evidence for what you and others can observe. What helps is agreement: a dated log, prescriptions, messages to your clinic, leave records and a statement from someone who saw the attacks should describe the same pattern."
  - q: "What happens at a VA migraine exam?"
    a: "The examiner fills in the headache questionnaire: symptoms, how long pain lasts, how often prostrating attacks happen, how often completely prostrating and prolonged ones happen, and how the condition affects work. No scan is required. Say how often attacks came on average in recent months, not only what the last one was like."
  - q: "Does a 0 percent migraine rating mean VA denied me?"
    a: "No. It means VA accepts the migraine as service connected but counts fewer than one prostrating attack in two months. Nothing is paid for it, yet you do not have to prove the service connection again. If the attacks become more frequent, you file for an increase and bring a new log."
---
## What is the VA rating for migraines?

**VA rates migraines at 0, 10, 30 or 50 percent under diagnostic code 8100 in 38 CFR 4.124a, based on how often you have prostrating attacks.** There is no 20 or 40 percent level, and pain by itself is not measured. The wording has been the same for decades: the schedule's own history table dates this evaluation to June 9, 1953.

| Rating | What the rule asks for | Paid alone, per month |
|---|---|---|
| 50 percent | Very frequent attacks, completely prostrating and prolonged, with severe economic inadaptability | $1,173.68 |
| 30 percent | Prostrating attacks about once a month over the last several months | $572.36 |
| 10 percent | Prostrating attacks about once in two months over the last several months | $186.92 |
| 0 percent | Less frequent attacks | $0 |

The amounts are for a veteran without dependents, effective December 1, 2026. Most people have other ratings as well, and those are combined rather than added. The [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) shows what a 30 or 50 percent migraine rating does to your total.

Migraine is one of the most common ratings VA pays. The fiscal year 2025 benefits report counts 1,300,172 of them.

## What does prostrating mean for a VA migraine rating?

A prostrating attack is one that takes you out of ordinary life while it lasts. VA's headache questionnaire describes it as extreme exhaustion or incapacitation with "substantial inability to engage in ordinary activities". A headache you work through does not count, however unpleasant it is.

{{figure:diagram}}

Each word in the 50 percent level has been argued over in court. These are the meanings that decide cases today:

| Words in the rule | Meaning | Where it comes from |
|---|---|---|
| Prostrating | Substantially unable to do ordinary activities | VA headache questionnaire, section 4 |
| Completely prostrating | Entirely without power to function | *Johnson v. Wilkie* (2018) |
| Prolonged | Extended in time | *Johnson v. Wilkie* (2018) |
| Very frequent | At the least, more than once a month on average | *Johnson v. Wilkie* (2018) |
| Productive of economic inadaptability | Causing it, or capable of causing it | *Pierce v. Principi* (2004) |

We read these rulings as the Board of Veterans' Appeals quotes them in its published decisions. There is no fixed number for "very frequent", and one 2025 decision in the table below found that about two attacks a month was not enough. *Johnson* made another point that surprises many people: the levels build on each other. You cannot reach 50 percent with frequent attacks alone if they are not completely prostrating and prolonged, and the usual benefit of landing "between two ratings" does not fill the gap.

## How do you get a 50 percent migraine VA rating?

You show three things at once: more than one attack a month, attacks that leave you unable to do anything for hours or longer, and a severe effect on your ability to earn. The third part is where many claims stop at 30 percent.

It does not mean you must be unemployed. The veterans court said in *Pierce* that severe economic inadaptability is not the same as being completely unable to work. Lost shifts, a cut in hours, a demotion, used-up leave or a job you had to give up all speak to it.

We compared four Board decisions to see what tipped the balance:

| Board decision | What the record showed | Result |
|---|---|---|
| A25035673 (April 17, 2025) | About two prostrating attacks a month, which the judge did not consider very frequent | 30 percent, 50 refused |
| A25035282 (April 16, 2025) | Incapacitated a couple of times a month for over 12 hours, at least a week of work missed in a year | 30 percent, 50 refused |
| 24026529 (July 16, 2024) | One to three a month, some lasting into the next day, unable to work during them | 50 percent granted |
| 1808307 (February 8, 2018) | Three to four a week, and a vocational expert said she could not hold a job | 50 percent granted |

Board decisions do not bind later cases, and four are not a statistic. They do show the pattern. The attack counts overlap. What differs is what the judge accepted as very frequent, how clearly someone described the hours of an attack, and the damage to work.

If the attacks have ended your working life, look at [TDIU](/study-guides/veterans-benefits/tdiu), which pays the 100 percent rate. A rating of 50 percent alone falls short of its regular 60 percent test, but other ratings can bring you to 70 percent combined.

## What should a migraine log for VA include?

Record the same facts the examiner has to tick: how often, how bad, how long, and what you could not do. VA's questionnaire offers four answers for frequency, from less than once in two months to more than once a month, and asks separately about completely prostrating and prolonged attacks.

Write these points down within a day of each attack:

1. **Start and end**, with the date and the hour.
2. **What you did**: dark room, bed, could not read, drive, cook or talk.
3. **Other symptoms**: nausea, vomiting, light or sound sensitivity, changes in vision.
4. **Medication** taken, whether it worked and how you felt afterward.
5. **Cost**: hours or shifts missed, tasks handed over, a child someone else had to collect.
6. **Who saw it.**

Paper works better than an app when a screen makes the pain worse. A stack of cards by the bed, one card per attack, is quick to fill in and easy to sort by month before the exam.

{{product:index-cards}}

After three or more months, put the totals into the calculator above. Then add one page from someone who has seen the attacks, and your leave record from work.

## Do medication or other conditions change the rating?

Code 8100 does not mention medication. The rule on that point moved twice in early 2026: VA published an interim rule on February 17, 2026 telling examiners to rate conditions as they are with medication, and rescinded it ten days later, on February 27. The question had come up in *Ingram v. Collins* (2025), a case about a different condition. Until VA writes something new, log both the attacks and what the medicine does.

Three more situations come up often:

- **Traumatic brain injury.** 38 CFR 4.124a tells VA to rate a distinct diagnosis such as migraine separately from the brain injury table.
- **Migraine caused by another condition.** Secondary service connection under 38 CFR 3.310 is possible when a doctor explains the link.
- **Same symptom, two ratings.** The rule against pyramiding, 38 CFR 4.14, stops VA from paying twice for one symptom, for example light sensitivity counted under an eye condition as well.

A rating that entitles you to VA compensation also counts outside VA. It makes you a disabled veteran for hiring rules, one of the four groups of [protected veterans](/study-guides/government-civics/protected-veteran) that federal contractors have to recruit.

## Is the migraine VA rating changing?

Not at the time of writing. VA proposed a rewrite of the neurological part of the rating schedule on November 12, 2024. That proposal kept the wording of code 8100 as it is. We found no final rule in the Federal Register through the end of December 2026, so the levels above are the ones in force.

If VA ever changes them, claims already decided are protected: under 38 CFR 3.951(a), a new version of the schedule is not a reason to reduce a rating unless the condition itself has improved.

Before the exam, gather the decision letters, your log and the employer statements in one place. Originals are worth protecting, since a claim for an increase may come years later.

{{product:fireproof-box}}

This page is general information, not legal or medical advice. A [VA-accredited representative](https://www.va.gov/get-help-from-accredited-representative/) from a veterans service organization can go through your log and the last decision with you for free. More [veterans benefits guides](/study-guides/veterans-benefits) cover other ratings.

{{figure:infographic}}

## Sources

- [38 CFR 4.124a, Schedule of ratings, neurological conditions, diagnostic code 8100 (eCFR, read as of December 29, 2026)](https://www.ecfr.gov/current/title-38/section-4.124a)
- [VA, Headaches (Including Migraine Headaches) Disability Benefits Questionnaire, July 9, 2024 (PDF)](https://www.benefits.va.gov/compensation/docs/Headaches_Including_Migraines.pdf)
- [VA proposed rule, Schedule for Rating Disabilities: Neurological Conditions, 89 FR 88917 (November 12, 2024)](https://www.federalregister.gov/citation/89-FR-88917)
- [VA, rescission of the interim rule on medication, 91 FR 9712 (February 27, 2026)](https://www.federalregister.gov/citation/91-FR-9712)
- Board of Veterans' Appeals decisions [A25035673](https://www.va.gov/vetapp25/Files4/A25035673.txt), [A25035282](https://www.va.gov/vetapp25/Files4/A25035282.txt), [24026529](https://www.va.gov/vetapp24/Files7/24026529.txt) and [1808307](https://www.va.gov/vetapp18/Files2/1808307.txt)
- [38 CFR 3.310, secondary conditions](https://www.ecfr.gov/current/title-38/section-3.310) and [38 CFR 3.951, preservation of ratings](https://www.ecfr.gov/current/title-38/section-3.951)
- [VA, Current Veterans disability compensation rates (effective December 1, 2026)](https://www.va.gov/disability/compensation-rates/veteran-rates/)
- [VBA Annual Benefits Report, fiscal year 2025, Compensation (PDF)](https://benefits.va.gov/REPORTS/abr/docs/2025-compensation.pdf)

Last checked: January 1, 2027.
