---
title: "Yellow Ribbon Program: Who Qualifies and How Much of the Tuition Gap It Covers"
slug: "yellow-ribbon-program"
subject: "veterans-benefits"
volume: 5400
publishAt: "2027-03-25T15:14:00.000Z"
updated: "2027-03-25"
answer: "The Yellow Ribbon Program pays college tuition and fees that the Post-9/11 GI Bill does not cover: a school puts in money and VA matches it dollar for dollar. You need the GI Bill at the 100 percent level and a participating school. It matters mostly at private schools, where the GI Bill stops at $30,908.34 for the 2026-27 academic year."
metaTitle: "Yellow Ribbon Program: Eligibility, Cap and Calculator"
metaDescription: "The Yellow Ribbon Program covers tuition above the GI Bill cap, half from the school and half from VA. See who qualifies and calculate what is left to pay."
products: ["fireproof-box","highlighters","index-cards","micro-cut-shredder"]
figures:
  diagram: {"alt":"Two bar charts for a 60,000 dollar private school bill in 2026-27: with a school that sets no dollar limit the GI Bill pays 30,908 dollars, the school 14,546 and VA 14,546, leaving nothing; with a school limit of 5,000 dollars the GI Bill pays 30,908, the school 5,000 and VA 5,000, leaving 19,092 dollars","caption":"The same $60,000 bill under two Yellow Ribbon agreements. Our arithmetic from VA's 2026-27 cap and the matching rule in 38 U.S.C. 3317(d).","width":1600,"height":900}
  infographic: {"alt":"Yellow Ribbon Program infographic: 47.7 percent of 6,458 agreements set no dollar limit, limits by degree level, the private school cap from 2022-23 to 2026-27, the seven groups that qualify, and the difference from the Department of Defense Yellow Ribbon Reintegration Program","caption":"What 6,458 school agreements offer, compiled by StudyDex from VA's Yellow Ribbon school finder data of December 7, 2026.","width":1200,"height":3248}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from VA's Post-9/11 GI Bill rates for August 1, 2026 to July 31, 2027 and the matching rule in 38 U.S.C. 3317(d) and 38 CFR 21.9700(f)."
  props: {"title":"Yellow Ribbon gap calculator","prompt":"Enter one academic year (August 1 to July 31). The result shows who pays which part of the bill.","inputs":[{"id":"tier","label":"Your Post-9/11 GI Bill level","options":[{"label":"100 percent","value":100},{"label":"90 percent","value":90},{"label":"80 percent","value":80},{"label":"70 percent","value":70},{"label":"60 percent","value":60},{"label":"50 percent","value":50}],"help":"Printed on your Certificate of Eligibility"},{"id":"type","label":"Type of school","options":[{"label":"Private or foreign school","value":"PRIV"},{"label":"Public school that charges you the out-of-state rate","value":"PUB"}]},{"id":"cost","label":"Tuition and required fees for the year, in dollars","whole":true,"min":0,"max":300000},{"id":"instate","label":"The same school's in-state tuition and fees, in dollars","whole":true,"min":0,"max":100000,"showIf":"type == \"PUB\""},{"id":"aid","label":"Scholarships that can only pay tuition, in dollars","whole":true,"min":0,"max":300000,"emptyAs":0,"help":"Leave out Title IV aid such as Pell Grants"},{"id":"lim","label":"What the school's agreement offers","options":[{"label":"No dollar limit","value":"N"},{"label":"A fixed amount a year","value":"D"}],"help":"Shown for each program in VA's school finder"},{"id":"share","label":"The school's own amount a year, in dollars","whole":true,"min":0,"max":99000,"showIf":"lim == \"D\"","help":"Enter the school's half only, without VA's match"}],"results":[{"id":"net","label":"Net bill","formula":"max(0, cost - aid)","hidden":true},{"id":"gi","label":"Post-9/11 GI Bill pays","decimals":2,"prefix":"$","formula":"if(type == \"PRIV\", min(net, 30908.34), min(net, max(0, instate - aid))) * tier / 100","bands":[{"when":"type == \"PRIV\" and value >= 30908.34","badge":"Cap reached","tone":"maybe","text":"The private and foreign school cap for this academic year is $30,908.34."},{"when":"type == \"PRIV\"","text":"The bill stays under the yearly cap of $30,908.34, or your level is below 100 percent."},{"text":"At a public school VA pays the net in-state charge, with no dollar cap."}]},{"id":"gap","label":"Gap the GI Bill leaves","decimals":2,"prefix":"$","formula":"round(max(0, net - gi), 2)"},{"id":"sch","label":"School pays through Yellow Ribbon","decimals":2,"prefix":"$","formula":"if(tier == 100, if(lim == \"N\", gap / 2, min(gap / 2, share)), 0)","bands":[{"when":"tier < 100","badge":"Not open to you","tone":"no","text":"Yellow Ribbon needs the 100 percent level."},{"when":"gap == 0","badge":"Not needed","tone":"yes","text":"The GI Bill already covers the bill, so no Yellow Ribbon money is paid."},{"when":"value * 2 >= gap","badge":"Half the gap","tone":"yes","text":"The school can never pay more than half, because VA has to match it."},{"badge":"School limit reached","tone":"maybe","text":"The agreement stops here, so part of the gap stays open."}]},{"id":"va","label":"VA matches it with","decimals":2,"prefix":"$","formula":"sch"},{"id":"left","label":"Left for you","decimals":2,"prefix":"$","formula":"max(0, gap - sch - va)","bands":[{"when":"value < 0.01","badge":"Covered","tone":"yes","text":"Tuition and required fees are covered for the year, if the school still has a place."},{"when":"tier < 100","badge":"No Yellow Ribbon","tone":"no","text":"Ask the school about its own aid, and check whether more active duty could raise your level."},{"badge":"Still open","tone":"maybe","text":"Ask the school about other aid, or compare the limit at another school in VA's finder."}]}],"url":"https://www.va.gov/education/yellow-ribbon-participating-schools/","urlLabel":"Find a Yellow Ribbon school on VA.gov","footnote":"An estimate for study, not an award. VA and the school decide, places can be limited, and the cap changes every August 1. Housing and books are paid separately."}
faq:
  - q: "Does everyone in the Yellow Ribbon Program get the same amount?"
    a: "No. Each school sets its own yearly amount, and it may set different amounts for undergraduate, graduate and doctoral students or for each college, such as law or nursing. Within one of those groups everyone must be offered the same maximum, first come, first served."
  - q: "Do you have to study full time for Yellow Ribbon money?"
    a: "No. VA says part-time students qualify on the same terms, and a school may not push them behind full-time students. A part-time bill often stays under the yearly GI Bill cap, though, and then there is no gap for Yellow Ribbon to pay."
  - q: "Does Yellow Ribbon money continue next year?"
    a: "Yes, if the school stays in the program, you keep making satisfactory progress, you remain enrolled without a break and you have GI Bill entitlement left. VA adds that a student already receiving a higher amount keeps it, even if the school lowers its offer for newcomers."
  - q: "Does the Yellow Ribbon Program cover housing or books?"
    a: "No. It pays only tuition and required fees. Room and board, late fees and optional study abroad are out. The monthly housing allowance and the book stipend come from the GI Bill itself, and members on active duty do not receive the housing allowance."
  - q: "Can children and spouses use the Yellow Ribbon Program?"
    a: "Yes, when they use Post-9/11 GI Bill benefits transferred by someone at the 100 percent level. Spouses of active-duty members were added on August 1, 2022. Children and surviving spouses with the Fry Scholarship qualify too, but the separate DEA benefit (chapter 35) does not open the program."
  - q: "Is there a Yellow Ribbon Program for graduate school?"
    a: "Yes. In VA's December 2026 data, 2,269 of the 6,458 distinct agreements are for graduate programs and 1,529 for doctoral ones. Check the line for your own program: one university can offer unlimited help in one school and a few thousand dollars in another."
---
## What is the Yellow Ribbon Program?

**The Yellow Ribbon Program is an agreement between a school and VA to split tuition and fees that the Post-9/11 GI Bill leaves unpaid.** The school decides how much it will give per student and for how many students. VA then matches each dollar, so the two together can cover the whole gap but never more. The law is 38 U.S.C. 3317, and the detailed rules are in 38 CFR 21.9700.

The gap appears in two situations:

- **Private and foreign schools.** The GI Bill pays up to a national cap, $30,908.34 for August 1, 2026 to July 31, 2027. Tuition above that is the gap.
- **Public schools at the out-of-state rate.** The GI Bill pays the in-state charge, and the difference is the gap. This is now rare: 38 U.S.C. 3679(c) makes public schools charge most GI Bill students who live in the state the resident rate.

The cap is a yearly amount, not a semester amount. VA pays against it until it is used up, and Yellow Ribbon money starts only after that.

## How much does the Yellow Ribbon Program pay?

It pays up to the full gap when the school sets no limit, and twice the school's yearly amount when it does. A school that offers $5,000 is really offering $10,000, because VA adds the same again. The school's half can never exceed half of the unpaid tuition and fees.

{{figure:diagram}}

VA publishes every school's terms in its school finder. We downloaded that list (data of December 7, 2026), removed 751 repeated lines and counted what the remaining 6,458 agreements at 2,404 campuses offer:

| Program level | Agreements | No dollar limit | No limit on students | Middle value of the limited offers |
|---|---|---|---|---|
| Undergraduate | 2,555 | 47.3% | 56.4% | $5,000 |
| Graduate | 2,269 | 45.4% | 57.9% | $5,000 |
| Doctoral | 1,529 | 51.9% | 61.7% | $5,800 |
| All, including certificates | 6,458 | 47.7% | 58.0% | $5,000 |

The last column is the school's half before VA's match. Three things stand out. Nearly half of the agreements can cover the whole gap. Where a dollar limit exists, half of them are $5,000 or less. And 610 agreements have five places or fewer, so at those schools the date you hand in your papers decides.

| State | Campuses in the program | With at least one agreement without any limit |
|---|---|---|
| California | 209 | 44% |
| Florida | 152 | 45% |
| Pennsylvania | 147 | 35% |
| New York | 134 | 31% |
| Texas | 114 | 39% |
| Georgia | 90 | 36% |
| Ohio | 84 | 40% |
| Virginia | 82 | 57% |
| Massachusetts | 82 | 26% |
| North Carolina | 79 | 24% |

A line in the finder that reads as unlimited still covers only tuition and required fees. Compare the agreement for your own program, not the school's headline.

{{product:highlighters}}

## Who is eligible for the Yellow Ribbon Program?

You are eligible at the 100 percent level of the Post-9/11 GI Bill, or as a family member using benefits from someone at that level. For most veterans 100 percent means 1,095 days (36 months) of active duty after September 10, 2001. At 90 percent or lower the program is closed, no matter how generous the school is.

| Who | What is needed | Open since |
|---|---|---|
| Veteran | 36 months of active duty and an honorable discharge | The start in 2009 |
| Veteran discharged for a service-connected disability | 30 continuous days of active duty | The start in 2009 |
| Purple Heart recipient | Any length of service, honorable discharge | August 1, 2018 |
| Child or spouse with transferred benefits | The veteran is at the 100 percent level | The start in 2009 |
| Fry Scholarship user | Child or surviving spouse of a member who died in the line of duty | August 1, 2018 |
| Active-duty member | 36 months served | August 1, 2022 |
| Spouse of an active-duty member | Transferred benefits, member has 36 months | August 1, 2022 |

A general discharge usually does not open the Post-9/11 GI Bill, so check the [type of military discharge](/study-guides/military-standards/types-of-military-discharge) on the DD Form 214 first. The Montgomery GI Bill and DEA (chapter 35) do not lead to Yellow Ribbon money.

## How do you apply for the Yellow Ribbon Program?

You apply to the school, not to VA. VA only decides your GI Bill level. The school checks its agreement, gives out places in the order students apply, and reports its contribution to VA, which pays its half straight to the school.

1. **Get your Certificate of Eligibility.** Apply with VA Form 22-1990, or 22-1990e for transferred benefits. The letter shows your percentage. VA's average decision time is 30 days.
2. **Look up the agreement.** Use VA's Find a Yellow Ribbon School tool and read the line for your degree level: amount, number of students, and which college it covers.
3. **Ask the school's certifying official** how places are given out, whether summer terms count, and how many places are left.
4. **Hand in the certificate and any school form early.** Some schools ask for a form every semester.
5. **Check the bill.** The school and VA shares should appear as separate lines labeled "Yellow Ribbon."

The certificate, the DD Form 214 and the school's award letter are the papers you will be asked for again when you transfer or start a new degree.

{{product:fireproof-box}}

Schools join or change their terms between March 15 and May 15 each year, and foreign schools between June 1 and July 31. Terms can change from one academic year to the next, so read your school's line in the finder again before the new year starts on August 1.

## What do the caps look like over time?

The private and foreign school cap rises every August 1. It grew by 17 percent over four years, from $26,381.37 to $30,908.34. When you compare two offers, use the cap of the year you will start, because every increase shrinks the gap.

| Academic year | Cap for private and foreign schools | Change |
|---|---|---|
| 2022-23 | $26,381.37 | |
| 2023-24 | $27,120.05 | +2.8% |
| 2024-25 | $28,937.09 | +6.7% |
| 2025-26 | $29,920.95 | +3.4% |
| 2026-27 | $30,908.34 | +3.3% |

VA had not published the 2027-28 cap when we checked. A term that starts before August 1 is paid under the old year's cap, even if it ends after it.

## Is this the same as the Yellow Ribbon Reintegration Program?

No. The Yellow Ribbon Reintegration Program belongs to the Department of Defense and has nothing to do with tuition. Congress created it in section 582 of Public Law 110-181 to run information events for National Guard and Reserve members and their families through the deployment cycle. If your unit sends you to a "Yellow Ribbon event," that is the DoD program.

If you are leaving service and planning school, these [veterans benefits guides](/study-guides/veterans-benefits) cover the next questions, from the [SkillBridge program](/study-guides/veterans-benefits/skillbridge-program) in your last months on active duty to disability ratings.

{{figure:infographic}}

## Sources

- [VA, Yellow Ribbon Program (updated December 30, 2026)](https://www.va.gov/education/about-gi-bill-benefits/post-9-11/yellow-ribbon-program/) and [Yellow Ribbon Program FAQs (updated June 2, 2026)](https://www.va.gov/resources/yellow-ribbon-program-faqs/)
- [VA, Post-9/11 GI Bill rates, August 1, 2026 to July 31, 2027](https://www.va.gov/education/benefit-rates/post-9-11-gi-bill-rates/), with the past-rates pages for 2022 to 2026
- [VA, Find a Yellow Ribbon school](https://www.va.gov/education/yellow-ribbon-participating-schools/): the counts are ours, from the public data behind this tool (version of December 7, 2026)
- [VA, Yellow Ribbon questions and answers for schools](https://www.benefits.va.gov/GIBILL/yellow_ribbon/yellow-ribbon-frequently-asked-questions.asp)
- [38 U.S.C. 3317, matching rule](https://www.law.cornell.edu/uscode/text/38/3317) and [38 U.S.C. 3679(c), in-state rates](https://www.law.cornell.edu/uscode/text/38/3679)
- [38 CFR 21.9700, Yellow Ribbon Program](https://www.ecfr.gov/current/title-38/section-21.9700)
- [10 U.S.C. 10101 note, Yellow Ribbon Reintegration Program](https://www.law.cornell.edu/uscode/text/10/10101)

General information, not financial advice. An accredited Veterans Service Organization representative helps with VA applications for free. Last checked: January 1, 2027.
