---
title: "GERD VA Rating: What Diagnostic Code 7206 Pays and What the Old Rules Still Do"
slug: "gerd-va-rating"
subject: "veterans-benefits"
volume: 5400
publishAt: "2027-03-19T12:33:00.000Z"
updated: "2027-03-19"
answer: "A GERD VA rating is 0, 10, 30, 50 or 80 percent under diagnostic code 7206, in force since May 19, 2024. The level depends on a documented narrowing of the esophagus, called a stricture, and its treatment, no longer on heartburn or regurgitation. Claims pending on that day can still use the older rules when they give more."
metaTitle: "GERD VA Rating: Code 7206, Old vs New Criteria"
metaDescription: "GERD VA rating under code 7206: 0 to 80 percent, based on a documented stricture. Compare old and new rules for GERD, hiatal hernia and IBS by claim date."
products: ["highlighters","index-cards","fireproof-box","micro-cut-shredder"]
figures:
  diagram: {"alt":"Old and new VA criteria for GERD side by side. Until May 18, 2024 reflux was rated like a hiatal hernia under code 7346 by symptoms at 10, 30 and 60 percent. Since May 19, 2024 code 7206 rates the narrowing of the esophagus at 0, 10, 30, 50 and 80 percent and needs a barium swallow, CT or endoscopy. Pending claims get whichever version gives more","caption":"What changed for GERD on May 19, 2024. Source: 89 FR 19735 and 38 CFR 4.114.","width":1600,"height":900}
  infographic: {"alt":"GERD and IBS VA rating infographic: 518,630 ratings under the hiatal hernia code, the most common digestive code; the five levels of code 7206 for GERD from 0 to 80 percent; the three levels of code 7319 for IBS by days of pain; which rule applies by claim date; and which digestive ratings can stand side by side","caption":"GERD, hiatal hernia and IBS ratings since May 19, 2024. Built from 38 CFR 4.112 to 4.114, 89 FR 19735 and the fiscal year 2025 benefits report.","width":1200,"height":3249}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Compares 38 CFR 4.114 as in force since May 19, 2024 (codes 7203, 7206, 7319, 7346) with the version that applied until then. Pay is VA's rate effective December 1, 2026."
  props: {"title":"GERD, hiatal hernia and IBS rating check","prompt":"Pick your condition and claim date. The tool shows the level under the new rules, the old rules, or both.","inputs":[{"id":"cond","label":"Condition","options":[{"label":"GERD or acid reflux","value":"gerd"},{"label":"Hiatal hernia","value":"hernia"},{"label":"Irritable bowel syndrome (IBS)","value":"ibs"}]},{"id":"time","label":"Your claim","options":[{"label":"Filed on or after May 19, 2024","value":"new"},{"label":"Filed earlier and still pending that day","value":"pending"},{"label":"Rated before that day","value":"rated"}]},{"id":"eso","label":"What the tests and records show","showIf":"cond != \"ibs\"","options":[{"label":"No stricture and no daily medicine","value":0},{"label":"No stricture found, but daily medicine","value":1},{"label":"Stricture, daily medicine controls trouble swallowing","value":10},{"label":"Stricture that comes back, dilated once or twice a year","value":30},{"label":"Dilated 3 or more times a year, or with steroids, or a stent","value":50},{"label":"Aspiration, undernutrition or major weight loss, plus surgery or a feeding tube","value":80}],"help":"A stricture is a narrowing of the esophagus. It must show on a barium swallow, CT or endoscopy."},{"id":"days","label":"Belly pain linked to bowel movements, last 3 months","showIf":"cond == \"ibs\"","options":[{"label":"At least one day a week","value":30},{"label":"At least three days a month","value":20},{"label":"At least once","value":10},{"label":"None","value":0}]},{"id":"signs","label":"How many of the six other signs you have","showIf":"cond == \"ibs\"","min":0,"max":6,"whole":true,"help":"Change in frequency, change in form, straining or urgency, mucus, bloating, a swollen feeling."},{"id":"olde","label":"Old rule: how the reflux affected you","showIf":"cond != \"ibs\" and time != \"new\"","options":[{"label":"Pain, vomiting, weight loss and bleeding with anemia, or severe harm to health","value":60},{"label":"Constant upper belly distress with trouble swallowing, heartburn and regurgitation, plus chest, arm or shoulder pain","value":30},{"label":"Two or more of those symptoms, less severe","value":10},{"label":"Fewer than two","value":0}]},{"id":"oldi","label":"Old rule: how severe the IBS was","showIf":"cond == \"ibs\" and time != \"new\"","options":[{"label":"Severe: diarrhea or alternating constipation, almost constant distress","value":30},{"label":"Moderate: frequent disturbance with distress","value":10},{"label":"Mild: occasional episodes","value":0}]}],"results":[{"id":"newr","label":"Under the rules since May 19, 2024","formula":"if(cond == \"ibs\", if(signs >= 2, days, 0), if(eso == 1, 0, eso))","decimals":0,"unit":"%","bands":[{"when":"cond != \"ibs\" and eso == 1","badge":"Disputed point","tone":"maybe","text":"The text of the rule asks for a stricture. VA's own explanation of the rule says daily medication is paid at 10 percent. The Board decisions we read followed the text, so raise this with a representative."},{"when":"cond == \"ibs\" and signs < 2","badge":"Needs two signs","tone":"no","text":"Every IBS level needs the pain and at least two of the six signs."},{"when":"cond == \"ibs\" and value > 0","badge":"Code 7319","tone":"yes","text":"The IBS level follows the number of days with pain, with at least two other signs."},{"when":"value > 0","badge":"Based on the stricture","tone":"yes","text":"The findings must be documented by a barium swallow, CT or endoscopy."},{"badge":"0 percent","tone":"no","text":"A documented condition that does not meet a paid level is rated 0 percent."}]},{"id":"oldr","label":"Under the rules until then","showIf":"time != \"new\"","formula":"if(cond == \"ibs\", oldi, olde)","decimals":0,"unit":"%","note":"Reflux and hiatal hernia: old code 7346. IBS: old code 7319."},{"id":"use","label":"Level your answers point to","formula":"if(time == \"new\", newr, max(newr, oldr))","decimals":0,"unit":"%","bands":[{"when":"time == \"new\"","badge":"Only the new rules apply","tone":"maybe","text":"The older criteria cannot be used for a claim filed on or after May 19, 2024."},{"when":"time == \"pending\" and oldr > newr","badge":"The old rules give more","tone":"yes","text":"A claim that was pending on May 19, 2024 is measured against both versions, and the better one is used."},{"when":"time == \"pending\"","badge":"Both versions are checked","tone":"yes","text":"The new rules can only count from May 19, 2024. Before that day the old ones apply."},{"when":"newr > oldr","badge":"An increase is possible","tone":"yes","text":"Your rating was set under the old rules. The new ones would give more, so a claim for an increase may be worth it."},{"badge":"The existing rating stays","tone":"yes","text":"A change in the rules is no reason to cut a rating. VA needs to show that the condition itself improved."}]},{"id":"pay","label":"Pay for this rating alone, a month","formula":"money(use)","decimals":2,"prefix":"$","note":"Veteran without dependents and without other ratings, effective December 1, 2026."}],"tables":{"money":{"rows":["0 0","10 186.92","20 369.50","30 572.36","50 1173.68","60 1486.68","80 2177.83"]}},"url":"https://www.ecfr.gov/current/title-38/section-4.114","urlLabel":"38 CFR 4.114, digestive system","footnote":"A planning aid, not medical advice and not a VA decision."}
faq:
  - q: "Can you get 30 percent for GERD now?"
    a: "Yes, but only with a stricture that keeps coming back, causes trouble swallowing and is dilated once or twice a year. The older 30 percent level, based on lasting heartburn, regurgitation and chest pain, applies only to claims that were pending on May 19, 2024. A 30 percent rating you already hold is not cut because the rule changed."
  - q: "Can GERD be secondary to another VA condition?"
    a: "Yes. Under 38 CFR 3.310, reflux caused or worsened by a service-connected condition, or by the medicine taken for it, can be service connected. A medical opinion has to explain the connection in your case. The rating level is then set in the same way as for any other GERD claim."
  - q: "Can I be rated for GERD and IBS at the same time?"
    a: "It is possible. The rule that forbids combining digestive ratings lists IBS, code 7319, but not GERD, code 7206. VA said when it adopted the change that conditions from the two groups can be rated separately when their symptoms do not overlap. A hiatal hernia, code 7346, is on the list and is not combined with IBS."
  - q: "Is Barrett's esophagus rated separately from GERD?"
    a: "It has its own code, 7207. With a stricture it is rated by the stricture criteria. Without one, high-grade dysplasia is 30 percent and low-grade dysplasia is 10 percent. The biopsy report is therefore the document to have. The same symptom still cannot be paid twice under two codes."
  - q: "Does surgery for reflux raise the rating?"
    a: "Not by itself. The 80 percent level needs a stricture with aspiration, undernutrition or substantial weight loss, treated with surgical correction of the stricture or a feeding tube. VA explained in the rule that a fundoplication, the common anti-reflux operation, treats the reflux and is not that kind of correction."
  - q: "Will VA reduce my old GERD rating?"
    a: "Not because of the new criteria. VA stated that no current rating changes solely because of the update, and 38 CFR 3.951(a) requires medical evidence of actual improvement. A claim for an increase leads VA to look at the condition again, often with a new exam, and today's criteria apply to it, so compare your records with them before you file."
---
## What is the VA rating for GERD?

**VA rates GERD at 0, 10, 30, 50 or 80 percent under diagnostic code 7206, and every paid level is written around a narrowing of the esophagus.** The code has existed only since May 19, 2024. Before that, reflux had no code of its own and was usually rated like a hiatal hernia.

| Rating | What must be documented | Paid alone, per month |
|---|---|---|
| 80 percent | Stricture with aspiration, undernutrition or substantial weight loss, treated by surgical correction or a feeding tube | $2,177.83 |
| 50 percent | Stricture dilated three or more times a year, or dilated with steroids, or a stent | $1,173.68 |
| 30 percent | Recurrent stricture dilated no more than twice a year | $572.36 |
| 10 percent | Stricture that needs daily medication to control trouble swallowing | $186.92 |
| 0 percent | History on record, no daily symptoms or daily medication | $0 |

A stricture is scar tissue that narrows the esophagus. VA accepts it only when a barium swallow, a CT scan or an endoscopy shows it. "Recurrent" means the opening cannot be held at its target size for more than four weeks. The amounts are for a veteran without dependents, effective December 1, 2026; the [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) shows what the level adds to your other ratings.

## What changed in the GERD criteria on May 19, 2024?

VA replaced symptoms with findings. Until May 18, 2024, heartburn, regurgitation, trouble swallowing and chest pain could reach 30 percent. Since May 19, 2024, the same complaints without a stricture do not match any paid level in the text of the rule.

{{figure:diagram}}

GERD was not the only code in that final rule, published on March 20, 2024 as 89 FR 19735. These are the changes people ask about most:

| Condition and code | Before | Since May 19, 2024 |
|---|---|---|
| GERD, 7206 | No own code, rated like 7346: 10, 30 or 60 by symptoms | 0, 10, 30, 50 or 80 by stricture |
| Hiatal hernia, 7346 | 10, 30 or 60 by symptoms | Same levels as a stricture, code 7203 |
| IBS, 7319 | 0 mild, 10 moderate, 30 severe | 10, 20 or 30 by days with pain |
| Barrett's esophagus, 7207 | No own code | By stricture, or 10 and 30 by grade of dysplasia |
| Esophageal stricture, 7203 | 30, 50 or 80 | 0, 10, 30, 50 or 80 |

This hits a large group. The hiatal hernia code, which VA also used for reflux before the change, is the most common digestive rating VA pays: 518,630 of them in the fiscal year 2025 report, or 29 percent of all digestive ratings.

## Can you get a GERD rating without a stricture?

Under the text of the new rule, no paid level fits. The five Board of Veterans' Appeals decisions from 2025 in this table show the pattern. Every rating above 0 in them rested on the old criteria, and none was granted on code 7206. Five decisions are examples, not a statistic:

| Decision in 2025 | Rule that decided it | Outcome |
|---|---|---|
| A25036769, April 22 | Both checked, no stricture on record | No paid rating |
| A25037369, April 23 | Old criteria | 30 percent from April 17, 2023 |
| A25025225, March 19 | Old criteria | 30 percent |
| A25020094, March 5 | Old criteria | 60 percent |
| A25062834, July 23 | Old criteria | 30 percent from March 26, 2020 |

There is one argument worth knowing. The 10 percent level mentions a stricture that needs daily medication. In the explanation printed with the rule, at 89 FR 19738, VA answered a commenter that acid reflux is already considered in the 10 percent level and that it pays daily medication use at 10 percent. The rule text and the explanation do not sit well together. The Board followed the text in A25036769. If you take medicine every day and have no stricture, ask your representative to cite that page.

Mark the endoscopy report in two colors: one for anything about narrowing, rings, dilation or trouble swallowing, one for everything else. The first color is what code 7206 reads.

{{product:highlighters}}

## What is the VA rating for IBS and hiatal hernia?

IBS is rated 10, 20 or 30 percent by how often belly pain comes with bowel movements. A hiatal hernia now uses the stricture levels, exactly like GERD. For many people with both reflux and bowel trouble, IBS is the part that still pays without a scope finding.

| IBS level | Belly pain related to bowel movements | And |
|---|---|---|
| 30 percent | At least one day a week in the previous three months | Two or more of six signs |
| 20 percent | At least three days a month in the previous three months | Two or more of six signs |
| 10 percent | At least once in the previous three months | Two or more of six signs |

The six signs are a change in how often you go, a change in form, straining or urgency, mucus, bloating, and a swollen feeling.

Two digestive ratings do not always add up. 38 CFR 4.114 lists codes that may not be combined with each other, and VA then gives one rating for the main problem, which it can raise by one level when the whole picture is worse than that rating. IBS and hiatal hernia are both on that list. GERD under code 7206 is not, so GERD and IBS can stand side by side when their symptoms differ. The code on your decision letter therefore matters: "7346" and "7206" lead to different results next to IBS.

## What if you filed before May 19, 2024?

Then both versions count, and VA must use the one that gives you more. That applies to a claim or appeal that was open on May 19, 2024. The new criteria can only take effect from that day, while the old ones can continue after it.

- **Pending claim or appeal:** ask for a comparison of old code 7346 and new code 7206, in writing.
- **Rating already granted:** it stays. A new version of the schedule is no ground for a reduction under 38 CFR 3.951(a) unless the condition has actually improved.
- **New claim today:** only the new criteria apply, however long you have had the symptoms.
- **Claim for an increase:** also judged by the new criteria, so check first whether you have a stricture on record.

The same question of old and new wording can come up for other conditions. It does not for headaches: the [migraine VA rating](/study-guides/veterans-benefits/migraine-va-rating) has kept its criteria for decades.

## What evidence helps a GERD or IBS claim?

For GERD, the test results decide. For IBS, dates do. VA's esophageal questionnaire, updated July 28, 2026, asks the examiner about strictures, dilations a year, steroids, stents, weight loss and daily medication, one item after the other.

1. **Endoscopy, barium swallow or CT report**, with the pictures described in words.
2. **Procedure dates** for each dilation. Three in a year instead of two is the difference between 30 and 50 percent.
3. **Medication list** showing what you take daily and since when.
4. **Weight record.** Substantial loss means more than 20 percent of your baseline for three months.
5. **For IBS, a three-month record** of days with pain and which of the six signs came with it.

One card a week is enough for the IBS record: seven days across the top, the six signs down the side, a tick for each.

{{product:index-cards}}

The page you are reading is general information, not legal or medical advice. A [VA-accredited representative](https://www.va.gov/get-help-from-accredited-representative/) from a veterans service organization can compare both versions of the criteria with your file for free. If digestive trouble and other service-connected conditions keep you from working, read about [TDIU](/study-guides/veterans-benefits/tdiu), or browse all [veterans benefits guides](/study-guides/veterans-benefits).

{{figure:infographic}}

## Sources

- [38 CFR 4.114, Schedule of ratings, digestive system (eCFR, read as of December 29, 2026)](https://www.ecfr.gov/current/title-38/section-4.114) and [38 CFR 4.112, weight loss](https://www.ecfr.gov/current/title-38/section-4.112)
- [VA final rule, Schedule for Rating Disabilities: The Digestive System, 89 FR 19735 (March 20, 2024)](https://www.federalregister.gov/citation/89-FR-19735)
- [VA News, VA updates Disability Rating Schedule for digestive system (March 2024)](https://news.va.gov/129622/)
- [VA, Esophageal Conditions Disability Benefits Questionnaire, July 28, 2026 (PDF)](https://www.benefits.va.gov/compensation/docs/esophageal-disorders.pdf)
- Board of Veterans' Appeals decisions [A25036769](https://www.va.gov/vetapp25/Files4/A25036769.txt), [A25037369](https://www.va.gov/vetapp25/Files4/A25037369.txt), [A25025225](https://www.va.gov/vetapp25/Files3/A25025225.txt), [A25020094](https://www.va.gov/vetapp25/Files3/A25020094.txt) and [A25062834](https://www.va.gov/vetapp25/Files7/A25062834.txt)
- [38 CFR 3.951, Preservation of disability ratings](https://www.ecfr.gov/current/title-38/section-3.951)
- [VA, Current Veterans disability compensation rates (effective December 1, 2026)](https://www.va.gov/disability/compensation-rates/veteran-rates/)
- [VBA Annual Benefits Report, fiscal year 2025, Compensation (PDF)](https://benefits.va.gov/REPORTS/abr/docs/2025-compensation.pdf)

Last checked: January 1, 2027.
