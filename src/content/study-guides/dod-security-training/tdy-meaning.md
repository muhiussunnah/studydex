---
title: "TDY Meaning: What Temporary Duty Is in the Military, and When It Becomes a PCS"
slug: "tdy-meaning"
subject: "dod-security-training"
volume: 3600
publishAt: "2027-03-30T13:46:00.000Z"
updated: "2027-03-30"
answer: "TDY means temporary duty: official military or federal work away from your permanent duty station, after which you return to it. The Navy and Marine Corps also say TAD. One TDY can last up to 180 days in a row at one location without special approval, and it pays lodging, meals and transport. A move without a return is a PCS."
metaTitle: "TDY Meaning: Military Temporary Duty in Plain English"
metaDescription: "TDY means temporary duty: official work away from your permanent station, with a return. See the 180-day limit, TDY vs PCS, TAD, PTDY and what it pays."
products: ["rfid-sleeves", "highlighters", "fireproof-box", "cac-reader"]
figures:
  diagram: {"alt": "Timeline of one trip at one location: day 0 to 30 is routine TDY, day 31 to 180 is long-term TDY, normally at the same daily rate, and after day 180 per diem stops without approval. Below: a course of 139 days or fewer is TDY, a course of 140 days or more is a PCS", "caption": "How the length of a trip changes its status. Source: Joint Travel Regulations 010206, 020312 and 032201.", "width": 1600, "height": 900}
  infographic: {"alt": "Infographic on TDY terms: a table of TDY, TAD, PTDY, ITDY, TCS and PCS with the full name and whether travel is paid; the standard daily rate of 113 dollars lodging, 68 dollars meals and 51 dollars on travel days; a five-day example with 452 dollars lodging, 306 dollars meals and 229.50 dollars for the car; the steps from approval to voucher; and a note that the 75 and 55 percent flat rates ended in 2018", "caption": "TDY terms and a worked five-day trip. Sources: Joint Travel Regulations, GSA rates valid in 2027, Public Law 115-232. The example is our arithmetic.", "width": 1200, "height": 3494}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from the Joint Travel Regulations: the definitions in Appendix A, the 180-day rule in paragraph 010206, courses in 032201 and indeterminate TDY in section 0312."
  props: {"title": "Is it TDY, long-term TDY or a PCS?", "prompt": "Answer from the orders in front of you, or from what you were told so far.", "start": "q1", "questions": {"q1": {"question": "Where do the orders send you when the duty ends?", "help": "Look for words such as return to your permanent duty station, or a report date at a new station.", "options": [{"label": "Back to my current duty station", "next": "q2"}, {"label": "On to a new permanent station", "next": "q5"}, {"label": "Nowhere: I stay at the same station with a new job", "next": "r_pca"}, {"label": "The orders give no return date", "next": "r_itdy"}]}, "q2": {"question": "What is the trip for?", "options": [{"label": "Work, a meeting, an exercise or support to another unit", "next": "q3"}, {"label": "A formal course", "next": "q4"}, {"label": "A deployment with my unit", "next": "r_deploy"}, {"label": "My own approved reason, such as house hunting or SkillBridge", "next": "r_ptdy"}]}, "q3": {"question": "How many days in a row at one location?", "options": [{"label": "30 or fewer", "next": "r_short"}, {"label": "31 to 180", "next": "r_long"}, {"label": "181 or more", "next": "q6"}]}, "q4": {"question": "How long is the course scheduled to last?", "help": "Count scheduled weeks at that school. 20 weeks is 140 days.", "options": [{"label": "139 days or fewer (under 20 weeks)", "next": "r_course"}, {"label": "140 days or more (20 weeks and up)", "next": "r_school"}]}, "q5": {"question": "Is there a stop for training or duty on the way?", "options": [{"label": "Yes", "next": "r_enroute"}, {"label": "No", "next": "r_pcs"}]}, "q6": {"question": "Who is traveling?", "options": [{"label": "Service member", "next": "r_over"}, {"label": "Civilian employee", "next": "r_tcs"}]}}, "results": {"r_short": {"badge": "TDY", "tone": "yes", "title": "Routine temporary duty", "summary": "A trip of up to 30 days with a return to your station is plain TDY, whatever the unit calls it. Navy and Marine Corps orders may say TAD.", "steps": ["Get the authorization approved before you leave", "Book lodging and tickets through the travel system", "File the voucher within five working days of getting back"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_long": {"badge": "Long-term TDY", "tone": "yes", "title": "Still TDY, normally with the full daily rate", "summary": "From 31 days the JTR speaks of long-term TDY (par. 020312). The per diem is no longer cut just because the stay is long: the 75% and 55% flat rates ended with Public Law 115-232 in August 2018. A lower rate applies only if it was approved and stated in the travel order, and never to days already traveled (par. 020308).", "steps": ["Ask whether a monthly rental can be approved instead of a hotel", "If the trip is longer than 45 days, ask about scheduled partial payments, which are paid every 30 days", "With dependents at home, ask finance about family separation allowance after 30 days"], "url": "https://www.congress.gov/115/plaws/publ232/PLAW-115publ232.htm", "urlLabel": "Public Law 115-232, section 603"}, "r_over": {"badge": "Needs higher approval", "tone": "maybe", "title": "Over 180 days at one place", "summary": "A TDY may not pass 180 days in a row at one location unless the Secretary concerned, or a combatant commander or deputy, approves it (par. 010206). Without that, per diem stops on day 181. It does not turn into a PCS by itself.", "steps": ["Ask for the approval letter before day 180", "Do not rely on a short trip home to restart the count", "Ask personnel whether PCS orders fit better"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_tcs": {"badge": "TDY, TCS or PCS", "tone": "maybe", "title": "A civilian assignment this long is a choice for the authorizing official", "summary": "For civilian employees the JTR has a third option, the temporary change of station (TCS): a move for a long assignment, then a move back. The official weighs cost and tax before choosing.", "steps": ["Ask which of the three was picked, and why", "Ask about tax: travel pay for more than one year at one place can be taxable", "Get the choice written in the authorization"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_course": {"badge": "TDY", "tone": "yes", "title": "A course under 20 weeks is TDY", "summary": "Courses scheduled for 139 days or fewer are temporary duty (par. 032201). You keep your station and go back to it.", "steps": ["Check whether the order directs government quarters and meals", "If the course is extended past 139 days, ask about your status again"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_school": {"badge": "PCS", "tone": "no", "title": "A course of 20 weeks or more is a permanent assignment", "summary": "At 140 days or more the school becomes your duty station and you move on PCS orders (par. 032201). The Secretary of your service can make an exception for courses of up to 180 days.", "steps": ["Look for the words permanent change of station in the order", "Ask the housing office about your allowance at the school"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_enroute": {"badge": "TDY en route", "tone": "yes", "title": "TDY inside a PCS", "summary": "The stop counts as TDY although you never go back to the old station. Travel is paid under PCS rules, the days at the stop under TDY rules.", "steps": ["Keep receipts from the stop apart from the PCS receipts", "Ask whether the family may travel straight to the new station"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_pcs": {"badge": "PCS", "tone": "no", "title": "A permanent change of station", "summary": "A new permanent station with no return is a PCS, not TDY. It opens other payments: household goods, mileage, dislocation allowance.", "steps": ["Wait for the official orders before you book anything", "Read our PCS guide for weight limits and steps"], "url": "https://studydex.io/study-guides/military-standards/what-is-a-pcs", "urlLabel": "What a PCS is"}, "r_pca": {"badge": "PCA", "tone": "no", "title": "A change of assignment, not travel", "summary": "A new job or unit at the same station is a permanent change of assignment. Nobody travels, so there is no per diem and no mileage.", "steps": ["Ask for a corrected address on your records", "Ask the housing office only if a local move is directed"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_itdy": {"badge": "Indeterminate TDY", "tone": "maybe", "title": "ITDY: no return date in the orders", "summary": "An order that names no end and no return is indeterminate TDY (par. 0312). Only the service headquarters can authorize it, and what is paid depends on the exact wording.", "steps": ["Ask who authorized it", "Ask finance whether TDY or PCS allowances apply on the way"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_deploy": {"badge": "TDY for travel pay", "tone": "yes", "title": "A deployment is TDY on paper", "summary": "The JTR counts deployment travel as TDY. When the unit travels together and the government provides lodging and meals, the order can limit or stop per diem.", "steps": ["Read the line on reimbursement in the order", "Ask finance which special pays start on arrival"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}, "r_ptdy": {"badge": "Permissive TDY", "tone": "maybe", "title": "PTDY: approved, but not paid", "summary": "Permissive TDY is at no cost to the government, so there is no per diem and no travel pay. Your basic pay continues and the days are not charged as leave.", "steps": ["Get the approval in writing before you go", "Check the day limit in your service's leave regulation", "Do not end your service on a PTDY day; terminal leave comes last"], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations"}}, "footnote": "A reading aid, not a ruling. The travel order and the authorizing official decide. StudyDex is not a government site."}
faq:
  - q: "Is TDY the same as a deployment?"
    a: "Not quite. For travel pay, deployment travel is one type of TDY. In daily speech a deployment means going with a unit on an operation, while TDY means a single trip for work or training. On a deployment the government usually provides lodging and meals, so the order may limit or stop per diem, and other special pays can apply."
  - q: "What does TDY mean in a text message?"
    a: "Between friends, tdy is usually a shortened \"today\", as in \"u free tdy?\". From someone in the military, or in capital letters next to a place name, it means temporary duty: \"I'm TDY in Texas until Friday\" says that the person is away on official travel and will be back."
  - q: "Can your family go with you on TDY?"
    a: "They can come along, but the government does not pay for them. Their tickets and meals are yours, and a larger room is not covered: you are reimbursed for what you alone would have needed. Ask your authorizing official first if they will share a rental car or government lodging, because those have their own rules."
  - q: "Do you keep BAH on TDY?"
    a: "Yes. The basic allowance for housing stays at the rate of your permanent duty station, because your station has not changed. The same goes for the food allowance in most cases. A PCS is different: the housing rate then moves to the new station. Check the next pay statement if something looks off."
  - q: "Does a school count as TDY or PCS?"
    a: "It depends on the scheduled length. A course of 139 days or fewer, less than 20 weeks, is TDY and you go back to your station. At 140 days or more it is a permanent assignment, and you move on PCS orders. The Secretary of a service can keep a course of up to 180 days in TDY status."
  - q: "Is TDY pay taxable?"
    a: "Travel reimbursement for normal trips is not taxed. For civilian employees that changes when work at one location lasts, or is expected to last, more than one year: the reimbursement can then count as income. The authorizing official should look at this before choosing a long TDY. Service members with a very long assignment should ask finance."
---

## What does TDY mean in the military?

**TDY means temporary duty: official duty at a place away from your permanent duty station, with a return to that station when it ends.** The trip can be a two-day meeting, a ten-week course or a six-month assignment. The definition is in Appendix A of the Joint Travel Regulations (JTR). The edition in force on January 1, 2027 is dated December 1, 2026. We read the rules in full in the July 2020 edition, compared them with 2026 guides that quote the current one, and used mileage and per diem rates valid in 2027.

You will hear it as a place and as a status: "she is TDY to Fort Sill", "he is on TDY orders". Military OneSource spells it out as "temporary duty station"; the regulation says simply temporary duty. The [Joint Travel Regulations guide](/study-guides/dod-security-training/joint-travel-regulations) shows where each travel rule is; this page explains the word and its limits.

## What does TDY stand for, and what are TAD, PTDY and ITDY?

TDY is the joint term. The Navy and Marine Corps often write TAD or TEMADD, temporary additional duty, for the same status. The other letters mark special cases: permissive, indeterminate, or a civilian's temporary change of station. In a text from a friend, "tdy" is usually just short for "today".

{{figure:diagram}}

| You see | It stands for | What it means for pay |
|---|---|---|
| TDY | Temporary duty | Per diem, lodging and transport are paid |
| TAD, TEMADD | Temporary additional duty (Navy, Marine Corps) | Same as TDY |
| TDY en route | A stop for duty or training during a PCS | TDY rules at the stop, PCS rules on the road |
| PTDY | Permissive TDY | No travel pay; basic pay goes on |
| ITDY | Indeterminate TDY, no return date | Depends on the wording of the order |
| TCS | Temporary change of station (civilians) | A paid move there and back |
| "tdy" in a chat | Today | Nothing |

We compiled the table from the JTR definitions and from the way service pages use the terms.

## How long can a TDY last?

**Up to 180 days in a row at one location, unless a senior authority approves more.** Two other lines matter on the way there: day 31, when it becomes long-term TDY, and 20 weeks, when a course stops being TDY at all. The rules sit in paragraphs 010206, 020312 and 032201 of the JTR.

| Length | Status | What changes |
|---|---|---|
| 12 hours or less | Local or day travel | No per diem |
| Over 12 hours to 30 days | Routine TDY | Per diem; the first and last day pay 75% of the meal rate |
| 31 to 180 days | Long-term TDY | Same daily rate, unless the order sets a reduced one; a rented apartment can be approved |
| 181 days or more at one place | Needs approval by the Secretary concerned or a combatant commander | Without it, per diem stops on day 181 |
| Course of 139 days or fewer | TDY | You go back to your station |
| Course of 140 days or more | PCS | The school becomes your station |

Going home for a weekend on day 175 does not restart the count. The JTR calls back-to-back orders with a brief return a violation when the longer stay was foreseeable. Passing 180 days without approval does not make it a PCS either; you simply stop earning per diem.

You may still read that long trips pay only 75% or 55% of the daily rate. That flat rate started in November 2014, and Congress ended it with Public Law 115-232 in August 2018. What still exists is a reduced rate for a single trip where lodging or meals are known to cost less. It has to be approved and stated in the order, and it cannot reach back to days already traveled.

## What is the difference between TDY and PCS?

The return. TDY keeps your station, your home and your housing allowance where they are. A PCS moves all of them to a new permanent station, normally for two to four years. The full picture of moving pay, weight limits and steps is in our guide to [what a PCS is](/study-guides/military-standards/what-is-a-pcs).

| | TDY | PCS |
|---|---|---|
| After the duty | You return to the old station | You stay at the new one |
| Usual length | Days to months, 180 days at most without approval | Two to four years |
| Housing allowance | Based on your home station | Based on the new station |
| Daily money | Lodging cost up to the local limit, plus meals | A flat daily amount for the travel days only |
| Household goods | A small shipment, only if authorized | 5,000 to 18,000 pounds |
| Family | Travels at its own cost | Travels at government cost when authorized |
| Own car, per mile in 2027 | $0.765 | $0.225 |

## What do you get paid on TDY?

Lodging up to the local limit, a daily rate for meals and incidentals, and transport. In places without their own rate, the limits are $113 a night and $68 a day until September 30, 2027. The first and last travel day pay 75% of the meal rate, which is $51.

**Example:** five days and four nights at a standard-rate location, no government meals. Lodging pays up to 4 x $113 = $452. Meals pay $51 + 3 x $68 + $51 = $306. The most you can claim before transport is $758. If your own car was authorized for a 300-mile round trip, add $229.50.

The [per diem calculator](/study-guides/dod-security-training/per-diem-calculator) does this for a named city. Your regular pay, housing and food allowances go on as usual. A member with dependents who is away for more than 30 days in a row can also receive family separation allowance, set by law at no less than $300 a month (37 U.S.C. 427).

## What do you do before, during and after a TDY?

1. **Before:** get the authorization approved. An order cannot be changed after the trip to pay you more, so read the lines on lodging, meals and car.
2. **Book:** use the travel system and the government travel charge card for official costs. [What the travel card is for](/study-guides/dod-security-training/which-item-is-a-benefit-of-using-the-travel-card) is a question in DoD card training too.
3. **During:** keep lodging receipts and any single receipt of $75 or more. On a trip of more than 45 days, ask for scheduled partial payments. The Defense Travel System then pays every 30 days, so you are not carrying weeks of hotel bills yourself.
4. **After:** file the voucher within five working days of your return, the DoD deadline, and check that the card balance is paid.

The travel card, ID card and passport travel together, often through crowded airports. Sleeves keep them apart and readable at a glance.

{{product:rfid-sleeves}}

Orders and receipts pile up on a long course. Marking lodging, transport and other costs in three colors makes the voucher quicker to fill in.

{{product:highlighters}}

More short guides to service terms and travel rules are on the [DoD training page](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [Joint Travel Regulations](https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/): definitions of TDY and TCS in Appendix A, time limits in 010206, indeterminate TDY in 0312, reduced per diem in 020308, long-term TDY in 020312, courses in 032201. The Defense travel site refuses automated reading. We read the full official edition of July 2020 and 2026 guides that quote the December 1, 2026 edition.
- [Public Law 115-232, section 603](https://www.congress.gov/115/plaws/publ232/PLAW-115publ232.htm), end of the flat rate for long trips
- [37 U.S.C. 427, family separation allowance](https://www.law.cornell.edu/uscode/text/37/427)
- [GSA mileage rates from January 1, 2027](https://www.gsa.gov/travel/plan-a-trip/transportation-airfare-rates-pov-rates-etc/privately-owned-vehicle-pov-mileage-reimbursement) and [GSA per diem rates](https://www.gsa.gov/travel/plan-book/per-diem-rates)
- [Military OneSource, common military acronyms](https://www.militaryonesource.mil/relationships/support-community/common-military-acronyms/)
- Semper Admin, an unofficial reference portal: [TDY and TAD for Marines](https://semper-admin-portal.app.cloud.gov/marines/tdy-tad-overview/), [voucher deadline](https://semper-admin-portal.app.cloud.gov/marines/travel-vouchers-and-reimbursement/) and [scheduled partial payments](https://semper-admin-portal.app.cloud.gov/admin/s1-g1/gtccp/reimbursement-split-disbursement-and-cardholder-responsibilities/)

Last checked: January 1, 2027.
