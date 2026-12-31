---
title: "What Is a TWIC Card? Cost, Requirements and How to Get One"
slug: "what-is-a-twic-card"
subject: "transportation-safety"
volume: 14800
publishAt: "2027-02-13T18:01:00.000Z"
updated: "2027-02-13"
answer: "A TWIC card is a federal ID that lets you enter the secure areas of U.S. ports, terminals and vessels without an escort. TWIC stands for Transportation Worker Identification Credential. TSA issues it after a background check. It costs $127.00, or $119.00 to renew online, and is valid for five years."
metaTitle: "What Is a TWIC Card? Cost, Requirements and Renewal"
metaDescription: "A TWIC card is the TSA credential for unescorted access to ports and vessels. See who needs one, the $127 fee, what disqualifies you and how to renew."
products: ["hi-vis-vest", "fireproof-box", "hard-hat", "rfid-sleeves"]
figures:
  diagram: {"alt": "From application to TWIC card in four steps: pre-enroll, visit a center with documents, TSA background check, card by mail; and a fee table: new or in-person renewal 127 dollars, online renewal 119, reduced fee with a hazmat or FAST check 93, replacement 60", "caption": "The four steps and all five fees. Source: tsa.gov/twic, read January 1, 2027.", "width": 1600, "height": 900}
  infographic: {"alt": "TWIC infographic: who needs the card and who does not; what blocks an application, with permanent offenses and interim offenses counted 7 years from conviction and 5 years from release; the online renewal window from one year before to one year after the end date; and the reduced-fee math, 25 dollars 40 a year for the full card", "caption": "Who needs the card, what blocks it, the renewal window and the reduced-fee math. Sources: tsa.gov; 33 CFR 101.514; 49 CFR 1572.103 and 1572.23.", "width": 1200, "height": 3628}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 33 CFR Part 101, 49 CFR 1572.103 and 1572.105, the waiver rule in 49 CFR 1515.7 and TSA's fee page."
  props: {"title": "TWIC path finder", "prompt": "Find out if you need the card, if something could block it, or what you will pay.", "start": "q1", "questions": {"q1": {"question": "What do you want to know?", "options": [{"label": "Do I need a TWIC?", "next": "q_need"}, {"label": "Could my status or record block me?", "next": "q_status"}, {"label": "What will I pay, and how do I apply?", "next": "q_pay"}]}, "q_need": {"question": "What will you do at the port, terminal or vessel?", "help": "\"Secure area\" means the part behind the access control in the site's Coast Guard-approved security plan.", "options": [{"label": "Work or drive in the secure area on my own", "next": "n_yes"}, {"label": "Go in now and then, with someone who has a TWIC", "next": "n_escort"}, {"label": "Work on a vessel with a Coast Guard credential", "next": "n_mariner"}, {"label": "I was just hired and my card is not here yet", "next": "n_new"}, {"label": "Federal official, police or emergency responder", "next": "n_gov"}, {"label": "Stay in public, passenger or employee-only access areas, or never go to a port", "next": "n_no"}]}, "q_status": {"question": "What is your citizenship or immigration status?", "options": [{"label": "U.S. citizen or national, green card holder, refugee or asylee", "next": "q_rec"}, {"label": "In the United States on a work visa", "next": "s_visa"}, {"label": "In removal proceedings or under a removal order", "next": "s_removal"}]}, "q_rec": {"question": "Which line fits your record best?", "help": "Only felonies on the two federal lists count here. TSA can also look at other serious convictions.", "options": [{"label": "No felony, warrant or open charge", "next": "s_clear"}, {"label": "Espionage, sedition, treason or terrorism", "next": "s_perm"}, {"label": "Murder, explosives, a bomb threat or another \"permanent\" felony", "next": "s_permw"}, {"label": "A listed felony: conviction in the last 7 years, or release in the last 5", "next": "s_int"}, {"label": "A listed felony, but older than both limits", "next": "s_old"}, {"label": "Wanted or under indictment for a listed felony", "next": "s_open"}]}, "q_pay": {"question": "Which describes you?", "options": [{"label": "First TWIC, or the old one ran out more than a year ago", "next": "p_new"}, {"label": "First TWIC, and I hold a hazmat endorsement or a FAST card", "next": "q_hme"}, {"label": "My TWIC ends within a year, or ended less than a year ago", "next": "q_ren"}, {"label": "Lost, stolen or damaged card", "next": "p_lost"}]}, "q_hme": {"question": "How long is your hazmat or FAST check still valid?", "help": "The reduced card ends when that older check ends. It does not get a fresh five years.", "options": [{"label": "More than 3 years and 8 months", "next": "p_red"}, {"label": "Less than that", "next": "p_full"}]}, "q_ren": {"question": "Are all of these true?", "help": "You are a U.S. citizen, national or green card holder. You enrolled in person for the card you have now. It was not a reduced-fee card. Your name is up to date with TSA.", "options": [{"label": "Yes, all of them", "next": "p_online"}, {"label": "No, or I am not sure", "next": "p_person"}]}}, "results": {"n_yes": {"badge": "You need one", "tone": "yes", "title": "Unescorted access takes a TWIC", "summary": "This covers dock workers, terminal staff, contractors and truck drivers alike. The rule looks at the place, not at the job title.", "steps": ["Apply at least 60 days before you need the card.", "Ask the site what else it wants. Some ports add their own badge."], "url": "https://www.ecfr.gov/current/title-33/section-101.514", "urlLabel": "33 CFR 101.514"}, "n_escort": {"badge": "Not if escorted", "tone": "maybe", "title": "You can go in with a TWIC holder", "summary": "The escort has to keep you in view the whole time. In restricted areas the TWIC holder walks next to you, with a few exceptions.", "steps": ["Ask the facility security officer before you travel. A site may refuse escorted visits.", "Bring government photo ID."], "url": "https://www.ecfr.gov/current/title-33/section-101.105", "urlLabel": "33 CFR 101.105, escorting"}, "n_mariner": {"badge": "Almost always", "tone": "yes", "title": "Your mariner credential depends on it", "summary": "The Coast Guard can refuse an original or renewed Merchant Mariner Credential if you do not hold a valid TWIC. A 2010 law lets some mariners skip the card itself, but not the background check.", "steps": ["Apply for the TWIC first, then the credential.", "If your vessel has no secure areas, ask the National Maritime Center about the exception."], "url": "https://www.ecfr.gov/current/title-46/section-10.203", "urlLabel": "46 CFR 10.203"}, "n_new": {"badge": "30 days possible", "tone": "maybe", "title": "A new hire can start with an escort", "summary": "A facility may let you in for up to 30 days in a row while TSA works on the card, if you have finished enrollment and paid. The Coast Guard can add 30 more.", "steps": ["Enroll and keep the receipt.", "Your employer enters your details in the Coast Guard's Homeport system.", "You stay with a TWIC holder in secure areas."], "url": "https://www.ecfr.gov/current/title-33/section-105.257", "urlLabel": "33 CFR 105.257"}, "n_gov": {"badge": "Not required", "tone": "no", "title": "Your agency ID does the job", "summary": "Federal officials use their PIV or CAC. State and local police need no TWIC. Emergency responders need none during an emergency.", "steps": ["For frequent visits outside emergencies, a TWIC is optional."], "url": "https://www.ecfr.gov/current/title-33/section-101.514", "urlLabel": "33 CFR 101.514(b) to (d)"}, "n_no": {"badge": "Not needed", "tone": "no", "title": "No secure area, no TWIC", "summary": "The rule covers only secure areas of regulated vessels, facilities and offshore sites.", "steps": ["If a job ad asks for a TWIC anyway, ask which site it is for."], "url": "https://www.ecfr.gov/current/title-33/section-101.514", "urlLabel": "33 CFR 101.514"}, "s_visa": {"badge": "Depends on the visa", "tone": "maybe", "title": "The rule lists the statuses that qualify", "summary": "Unrestricted work permission usually qualifies. For limited work visas the rule names the types, such as H-1B, L-1, O-1, E-1, E-2, E-3, TN and C-1/D crew. The card ends when the job or the status ends.", "steps": ["Compare your visa with the list in 49 CFR 1572.105.", "Bring the visa and I-94 details to enrollment."], "url": "https://www.ecfr.gov/current/title-49/section-1572.105", "urlLabel": "49 CFR 1572.105"}, "s_removal": {"badge": "Not eligible", "tone": "no", "title": "Removal proceedings block an application", "summary": "The rule says a person in removal proceedings, or under a removal order, may not apply.", "steps": ["Talk to an immigration lawyer before you pay the fee. It is not refunded."], "url": "https://www.ecfr.gov/current/title-49/section-1572.105", "urlLabel": "49 CFR 1572.105(e)"}, "s_clear": {"badge": "Nothing on the list", "tone": "yes", "title": "Your record should not be the problem", "summary": "TSA still checks watch lists, immigration records and mental capacity findings.", "steps": ["Get your documents ready and enroll.", "Answer every question truthfully. False or missing information is a reason for refusal."], "url": "https://www.tsa.gov/twic", "urlLabel": "TSA, TWIC"}, "s_perm": {"badge": "Permanent, no waiver", "tone": "no", "title": "These four cannot be waived", "summary": "Espionage, sedition, treason and federal terrorism crimes block a TWIC for life, and the waiver rule leaves them out.", "steps": ["You can still appeal if the record is wrong."], "url": "https://www.ecfr.gov/current/title-49/section-1572.103", "urlLabel": "49 CFR 1572.103(a)(1) to (4)"}, "s_permw": {"badge": "Permanent, waiver possible", "tone": "no", "title": "Blocked, but you may ask for a waiver", "summary": "The other permanent offenses have no time limit. TSA may still grant a waiver if it decides you are not a threat.", "steps": ["Ask for the waiver in writing, no later than 60 days after the final decision.", "Include proof of what has changed: work history, court papers, references."], "url": "https://www.ecfr.gov/current/title-49/section-1515.7", "urlLabel": "49 CFR 1515.7"}, "s_int": {"badge": "Blocked for now", "tone": "no", "title": "You are inside the 7-year or 5-year window", "summary": "Both clocks count back from the day you apply: 7 years from the conviction, 5 years from release. If either one is still running, the offense blocks you.", "steps": ["Work out both dates before you pay.", "If you cannot wait, ask for a waiver."], "url": "https://www.ecfr.gov/current/title-49/section-1572.103", "urlLabel": "49 CFR 1572.103(b)"}, "s_old": {"badge": "No automatic block", "tone": "yes", "title": "Both windows have closed", "summary": "An interim offense outside both limits is no longer disqualifying by itself. TSA can still refuse for extensive convictions or more than 365 days in a row in prison.", "steps": ["Bring court papers that show the dates."], "url": "https://www.ecfr.gov/current/title-49/section-1572.107", "urlLabel": "49 CFR 1572.107"}, "s_open": {"badge": "On hold", "tone": "no", "title": "Clear the warrant or charge first", "summary": "You are disqualified until the warrant is released or the indictment is dismissed.", "steps": ["If an old arrest shows no outcome, TSA gives you 60 days to send proof that it did not end in a conviction."], "url": "https://www.ecfr.gov/current/title-49/section-1572.103", "urlLabel": "49 CFR 1572.103(c) and (d)"}, "p_new": {"badge": "$127.00", "tone": "yes", "title": "Standard fee, valid five years", "summary": "That is about $25 a year. The fee is not refunded if TSA refuses you.", "steps": ["Pre-enroll online or by phone at (855) 347-8371.", "Go to an application center with your documents for fingerprints and a photo.", "Pick mail delivery or pickup."], "url": "https://www.tsa.gov/twic", "urlLabel": "TSA, TWIC fees"}, "p_red": {"badge": "$93.00", "tone": "yes", "title": "The reduced fee is worth it", "summary": "You save $34 and lose little time, because your older background check still has most of its five years left.", "steps": ["Tell the agent you want to use your hazmat or FAST check.", "Put the earlier end date in your calendar."], "url": "https://www.tsa.gov/twic", "urlLabel": "TSA, TWIC fees"}, "p_full": {"badge": "$127.00", "tone": "maybe", "title": "The full fee is cheaper per year", "summary": "The reduced card costs $93.00 but ends with your older check. Below about 3 years and 8 months, you pay more for each year than with a full card (our calculation: $93 divided by $127, times five years).", "steps": ["TSA always lets you choose the full fee."], "url": "https://www.tsa.gov/twic", "urlLabel": "TSA, TWIC fees"}, "p_online": {"badge": "$119.00", "tone": "yes", "title": "Renew online", "summary": "Online renewal opens one year before the date on the card and closes one year after it. You do not visit a center.", "steps": ["Renew at least 60 days before the card ends.", "An expired card gets you through no gate, even if you can still renew it online."], "url": "https://www.tsa.gov/travel/frequently-asked-questions/how-do-i-know-renew-my-twic", "urlLabel": "TSA, when to renew"}, "p_person": {"badge": "$127.00", "tone": "maybe", "title": "Renew in person", "summary": "The steps are the same as for a first card, with new fingerprints and a new photo.", "steps": ["Call (855) 347-8371 first if your name changed.", "Book an appointment. Walk-ins wait behind them."], "url": "https://www.tsa.gov/travel/frequently-asked-questions/how-do-i-know-renew-my-twic", "urlLabel": "TSA, when to renew"}, "p_lost": {"badge": "$60.00", "tone": "maybe", "title": "Report it, then order a replacement", "summary": "TSA cancels the lost card and puts its number on a public list that ports check. The $60 covers a new card, not a new background check.", "steps": ["Report it to TSA right away, online or by phone.", "If you find the old card later, do not use it."], "url": "https://www.tsa.gov/twic", "urlLabel": "TSA, TWIC"}}, "footnote": "Fees as shown on tsa.gov on January 1, 2027. StudyDex is not TSA, and this is not legal advice."}
faq:
  - q: "Can I fly with a TWIC card?"
    a: "Yes. TSA lists the TWIC among the IDs it accepts at airport checkpoints, so an unexpired card works for domestic flights. Many holders also get TSA PreCheck at no extra cost: enter the Credential Identification Number from the back of the card as your Known Traveler Number when you book."
  - q: "Is a TWIC card the same as a hazmat endorsement?"
    a: "No. The hazmat endorsement goes on a commercial driver's license and lets you haul placarded loads. The TWIC gets you into ports. Both use the same kind of TSA background check, which is why one can lower the fee for the other. A driver hauling placarded hazmat into a terminal needs both."
  - q: "Does a TWIC card get me on a military base?"
    a: "Not by itself. A base accepts it as proof of who you are, but you still need a background check there and a reason to enter. Contractors who go often usually need a base credential such as DBIDS. The TWIC is a port and vessel card."
  - q: "How long does it take to get a TWIC card?"
    a: "TSA aims to answer within 60 days of enrollment. Its FAQ says applicants with nothing to resolve often get the card in 7 to 10 business days, but the main page warns that some cases now take more than 45 days. Apply at least 60 days ahead."
  - q: "Can my employer keep my TWIC card?"
    a: "No. TSA says the card is its property, and an employer may not take it from you. There is one exception: when a work visa ends, the employer has to collect the card and return it. Police, TSA and the Coast Guard can also take a card used in a crime."
  - q: "Do I need a job offer to apply for a TWIC?"
    a: "No job offer is on TSA's list of documents. You need proof of identity and citizenship or status, fingerprints, a photo and the fee. Applying early helps, because port employers can hire a card holder without waiting. Some work visas do tie the card to one employer."
---
## What is a TWIC card?

**A TWIC card is a biometric ID card from TSA for people who work in the secure areas of ports, marine terminals and vessels.** Congress required it in the Maritime Transportation Security Act of 2002. TSA checks the person and issues the card. The Coast Guard enforces its use at the gate.

The card shows your photo, name and end date, and a chip holds your fingerprint data. It proves that TSA cleared you. It does not open any gate by itself: the terminal still decides who has business there. About 2.3 million people held one in December 2025, according to GAO.

## How do you get a TWIC card?

**Pre-enroll online, visit an application center once, and wait for the card in the mail.** You can also do everything at the center. Walk-ins are allowed, but people with appointments go first.

{{figure:diagram}}

Bring original documents, not photos or plain copies. One of these is enough: an unexpired U.S. passport, a green card, or a NEXUS, SENTRI, FAST or Global Entry card. Without one, bring two: an unexpired driver's license or other government photo ID, plus a birth certificate or naturalization certificate. The names have to match, so add the marriage certificate or court order if yours changed.

A birth certificate or passport that is lost the week before the appointment costs you weeks. Keep the originals together in one safe place.

{{product:fireproof-box}}

A new hire at a port facility does not always have to wait. The employer may let you in for up to 30 days with an escort who has a TWIC, once you have enrolled and paid (33 CFR 105.257).

## How much is a TWIC card?

**$127.00 for a new card on January 1, 2027.** Many websites still say $124 or $125.25. TSA's price went from $124 to $127 after the FBI raised its fingerprint fee by $3 on October 1, 2026.

| What you need | Fee | Good to know |
|---|---|---|
| New card | $127.00 | Valid five years, about $25 a year |
| Renewal in person | $127.00 | Same steps as a new card |
| Renewal online | $119.00 | Not for everyone; see below |
| New card, reduced rate | $93.00 | You need a valid hazmat endorsement or FAST check |
| Replacement | $60.00 | For a lost, stolen or damaged card |

The reduced rate has a catch. That card ends five years after the older background check, not five years from now. By our math, $93 is the better deal only while more than about 3 years and 8 months are left on the older check. With two years left, you would pay $46.50 a year, against $25.40 with the full card.

## Who needs a TWIC card?

**Anyone who enters a secure area of a regulated port facility, vessel or offshore site without an escort (33 CFR 101.514).** The rule is about the place. The same driver needs a TWIC at a container terminal and none at an inland warehouse.

| Job | TWIC? | Why |
|---|---|---|
| Longshore, crane and terminal workers | Yes | Daily work in secure areas |
| Truck drivers at marine terminals | Yes, or an escort | Ask the terminal if it allows escorts |
| Merchant mariners | Yes, with a narrow exception | 46 CFR 10.203 |
| Contractors, repair crews, vendors | Yes, if they work without an escort | 33 CFR 101.514(a) |
| Port security staff | Yes | They must hold one to do the job |
| Federal officials, police, fire crews in an emergency | No | 33 CFR 101.514(b) to (d) |
| Cruise and ferry passengers | No | Passenger areas are not secure areas |

Drivers who carry chemicals or fuel into a port also need hazmat training; [what counts as hazmat](/study-guides/transportation-safety/what-is-hazmat) explains the classes.

The card is only the first thing you need on the pier. OSHA requires a high-visibility vest near container handling equipment and in a terminal's traffic lanes (29 CFR 1917.71(e)). Ask whether your employer supplies it.

{{product:hi-vis-vest}}

## What disqualifies you from getting a TWIC card?

**A listed felony, an open warrant or indictment for one, certain court findings on mental capacity, or an immigration status outside the rule.** The felony list in 49 CFR 1572.103 has two parts.

| Part | Examples | How long it blocks you | Waiver? |
|---|---|---|---|
| Permanent, items 1 to 4 | Espionage, sedition, treason, terrorism | For life | No |
| Permanent, items 5 to 12 | Murder, explosives offenses, bomb threats, a crime that caused a transportation security incident | For life | You can ask |
| Interim, 15 items | Robbery, arson, smuggling, bribery, extortion, fraud, weapons and drug distribution offenses | 7 years from conviction and 5 years from release | You can ask |

Two details help some people. Welfare fraud and bad checks do not count as fraud on this list. And a simple possession charge is not on it, because the rule names distribution, intent to distribute and importation.

TSA can also refuse someone for a serious crime that is not listed, or for more than 365 days in a row in prison. If you get a refusal letter, read the deadline first. You have 60 days to answer, and an appeal (the record is wrong) is a different request from a waiver (the record is right, but I am not a threat).

## When and how do you renew a TWIC card?

**Online, from one year before the end date to one year after it.** You must be a U.S. citizen, U.S. national or lawful permanent resident, and you must have enrolled in person for the card you hold now. That last rule means every second renewal happens at a center. If your card has been out of date for more than a year, you start again as a new applicant.

TSA asks everyone, renewals included, to apply at least 60 days early. The one-year grace period is for the paperwork only. An expired card does not get you into a secure area.

Look after the card. TSA says not to punch a hole in it, bend it, laminate it, leave it on a dashboard or keep it in a wallet, and to use the hard case that comes with it.

## Is a TWIC card the same as a CAC or a DBIDS card?

No. A [Common Access Card](/study-guides/dod-security-training/common-access-card) is for people who work for the Defense Department. [DBIDS](/study-guides/dod-security-training/dbids) handles visitors and vendors at military bases. A federal official with a CAC can enter a port on duty with it, but a dock worker cannot use a TWIC to log in to a military network or to walk onto a base. More credentials and driver rules are in the [transportation safety study guides](/study-guides/transportation-safety).

{{figure:infographic}}

## Sources

- [TSA, TWIC: fees, eligibility and how to apply](https://www.tsa.gov/twic)
- [TSA, Disqualifying Offenses and Other Factors](https://www.tsa.gov/disqualifying-offenses-factors)
- [TSA, How do I know to renew my TWIC?](https://www.tsa.gov/travel/frequently-asked-questions/how-do-i-know-renew-my-twic)
- [TSA, What are the rules for handling a TWIC card?](https://www.tsa.gov/travel/frequently-asked-questions/what-are-rules-handling-twic-card)
- [TSA, Acceptable documents for TWIC and hazmat endorsement (PDF)](https://www.tsa.gov/sites/default/files/twic-and-hazmat-endorsement-threat-assessment-program-acceptable-documents.pdf)
- [TSA, Streamlining Act and TSA actions on TWIC and HME](https://www.tsa.gov/for-industry/surface/twicr/messaging-streamlining-act-tsa-actions)
- [49 CFR Part 1572, security threat assessments (eCFR)](https://www.ecfr.gov/current/title-49/part-1572)
- [49 CFR Part 1515, appeals and waivers (eCFR)](https://www.ecfr.gov/current/title-49/part-1515)
- [33 CFR 101.514, TWIC requirement (eCFR)](https://www.ecfr.gov/current/title-33/section-101.514)
- [33 CFR 105.257, newly hired employees (eCFR)](https://www.ecfr.gov/current/title-33/section-105.257)
- [46 CFR 10.203, TWIC and the Merchant Mariner Credential (eCFR)](https://www.ecfr.gov/current/title-46/section-10.203)
- [FBI, User Fee Schedule, 91 FR 34655 (June 8, 2026)](https://www.federalregister.gov/d/2026-11435)
- [TSA, TWIC information collection notice, document 2024-29162 (December 12, 2024)](https://www.federalregister.gov/d/2024-29162)
- [GAO, GAO-26-107521, TWIC report (July 28, 2026)](https://www.gao.gov/products/gao-26-107521)

Last checked: January 1, 2027.
