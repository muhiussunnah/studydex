---
title: "DOT Number: Who Needs One, How to Look It Up and How to Get It Free"
slug: "dot-number"
subject: "transportation-safety"
volume: 9900
publishAt: "2027-02-22T19:53:00.000Z"
updated: "2027-02-22"
answer: "A DOT number, or USDOT number, is the free ID the federal government gives a company that runs commercial vehicles. You need one to work between states with a vehicle of 10,001 pounds or more, with passenger vehicles over the federal seat limits, or with placarded hazmat. Anyone can look a number up for free on the SAFER website."
metaTitle: "DOT Number: Who Needs One, Lookup and How to Get It"
metaDescription: "A USDOT number is free and identifies a company that runs commercial vehicles. See who needs one, how to look one up and how an MC number differs."
products: ["dash-cam", "tire-gauge", "roadside-kit", "hi-vis-vest"]
figures:
  diagram: {alt: "Table of seven operations and whether each needs a USDOT number and operating authority: paid freight between states needs both; own goods at 10,001 pounds or more needs only the number; a small pickup needs neither; exempt farm loads need only the number; placarded hazmat needs the number; work inside one state depends on the state; a freight broker needs broker authority", caption: "USDOT number and operating authority for seven common operations. Sources: 49 CFR parts 365, 385 and 390; 49 U.S.C. 13506.", width: 1600, height: 900}
  infographic: {alt: "USDOT number infographic: the number costs nothing and operating authority costs 300 dollars for each type; USDOT number compared with MC number; the update month by last digit from January for 1 to October for 0; odd or even year by the digit before it; how to mark the truck; and the free Company Snapshot lookup", caption: "Cost, update month, marking and lookup on one page. Sources: 49 CFR 360.3T, 390.19T and 390.21T; FMCSA SAFER website.", width: 1200, height: 3370}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 49 CFR 390.3T, 390.5T, 390.19T, 365.101T and 385.403 (eCFR, December 29, 2026) and 49 U.S.C. 13506 and 31134."
  props: {"title": "Do I need a DOT number?", "prompt": "Answer two to four questions about the company, not the driver. You also see whether you need operating authority, the MC number.", "start": "q1", "questions": {"q1": {"question": "What is the vehicle used for?", "help": "Pick the main use.", "options": [{"label": "Moving my own things, unpaid, now and then", "next": "r_personal"}, {"label": "School bus runs between home and school, or government work", "next": "r_exempt"}, {"label": "A business that hauls goods or people", "next": "q2"}, {"label": "Arranging loads for others without hauling them myself", "next": "r_broker"}]}, "q2": {"question": "Does any of this work cross a state line, or is it part of a shipment that does?", "help": "A trip inside one state still counts as interstate when the goods come from or go to another state or country.", "options": [{"label": "Yes, at least sometimes", "next": "q3"}, {"label": "No, everything starts and ends in one state", "next": "q5"}]}, "q3": {"question": "Who pays for the trip?", "help": "For-hire means somebody pays you to move their goods or people.", "options": [{"label": "Customers pay us to haul ordinary freight", "next": "r_both"}, {"label": "Customers pay us to carry passengers", "next": "r_pass"}, {"label": "Customers pay us, but only for exempt goods such as livestock or unprocessed farm produce", "next": "q4x"}, {"label": "Nobody. We carry our own goods, tools or staff", "next": "q4"}]}, "q4": {"question": "Which of these fits your vehicle?", "help": "Use the higher of the rating on the door label and the real weight. Add the trailer.", "options": [{"label": "10,001 pounds or more, by rating or real weight, trailer included", "next": "r_usdot"}, {"label": "Built or used for 9 or more people, driver included", "next": "r_van"}, {"label": "It carries hazmat that needs placards", "next": "r_usdot"}, {"label": "None of these", "next": "r_none"}]}, "q4x": {"question": "Which of these fits your vehicle?", "help": "Use the higher of the rating on the door label and the real weight. Add the trailer.", "options": [{"label": "10,001 pounds or more, by rating or real weight, trailer included", "next": "r_usdot"}, {"label": "It carries hazmat that needs placards", "next": "r_usdot"}, {"label": "None of these", "next": "r_none"}]}, "q5": {"question": "Do you haul hazmat of a kind and amount that needs a federal safety permit?", "help": "Examples: more than 55 pounds of Division 1.1, 1.2 or 1.3 explosives, or bulk methane in large tanks. The list is in 49 CFR 385.403.", "options": [{"label": "Yes", "next": "r_permit"}, {"label": "No", "next": "r_state"}]}}, "results": {"r_both": {"badge": "Both", "tone": "yes", "title": "You need a USDOT number and operating authority", "summary": "A for-hire carrier of ordinary freight between states needs both before the first load. The size of the truck does not matter for the authority, so a paid cargo van counts.", "steps": ["Apply for both in one application", "Pay $300 for each type of authority", "File insurance and a process agent (Form BOC-3) within the time in 49 CFR 365.109T", "Mark the vehicle before it runs"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-385/subpart-D/section-385.301T", "urlLabel": "49 CFR 385.301T"}, "r_pass": {"badge": "Both, in most cases", "tone": "yes", "title": "You need a USDOT number and, unless an exemption fits, operating authority", "summary": "Paid interstate passenger transport needs authority whatever the size of the vehicle. Exemptions exist, for example for taxi service, hotel shuttles to a local station and rides linked to a flight.", "steps": ["Read the passenger carrier guide in Appendix A to part 390", "Check the exemption against 49 U.S.C. 13506", "Without a clear exemption, apply for both"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/appendix-Appendix%20A%20to%20Part%20390", "urlLabel": "Appendix A to 49 CFR part 390"}, "r_usdot": {"badge": "USDOT number", "tone": "yes", "title": "You need a USDOT number, but no operating authority", "summary": "Your vehicle is a commercial motor vehicle in interstate commerce. Private carriers and carriers of exempt goods only do not need authority.", "steps": ["Register before the first trip", "Show the name and number on both sides", "Update the record every two years", "Check unified carrier registration (UCR) with your state"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-B/section-390.19T", "urlLabel": "49 CFR 390.19T"}, "r_van": {"badge": "Depends on seats", "tone": "maybe", "title": "16 or more seats: yes. 9 to 15 seats: only if you are paid in some way", "summary": "Unpaid rides count from 16 people, driver included. A van for 9 to 15 needs a number when the ride is paid for, even inside a package price. For a van that carries only your own staff for free, ask the federal contact center.", "steps": ["Count seats by design, with the driver", "Ask whether anyone pays, directly or in a package", "Check the weight too: 10,001 pounds alone is enough"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-A/section-390.3T", "urlLabel": "49 CFR 390.3T(f)(6)"}, "r_none": {"badge": "No federal number", "tone": "no", "title": "No federal USDOT number is needed", "summary": "Below 10,001 pounds, below the passenger limits and without placarded hazmat, the vehicle is not a commercial motor vehicle for these rules. Your state may still have its own rule.", "steps": ["Read the rating on the door label again", "Add the trailer to the sum", "Ask your state transport agency"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-A/section-390.5T", "urlLabel": "49 CFR 390.5T"}, "r_state": {"badge": "Ask your state", "tone": "maybe", "title": "Federal law does not ask for one. Most states do", "summary": "The list published by the Federal Motor Carrier Safety Administration names the states that want a USDOT number from carriers working inside the state. Each state sets its own limits.", "steps": ["Look for your state in the FMCSA list", "Confirm with the state agency, because the list can be out of date", "Register as intrastate, not interstate"], "url": "https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number", "urlLabel": "FMCSA list of states"}, "r_permit": {"badge": "USDOT number and permit", "tone": "yes", "title": "You need a USDOT number and a hazmat safety permit", "summary": "The permit rule covers trips inside one state too. The form that asks for the number also applies for the permit.", "steps": ["Check your material against 49 CFR 385.403", "Apply with Form MCS-150B or in the online system", "Do not haul before the permit is granted"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-385/subpart-E", "urlLabel": "49 CFR part 385, subpart E"}, "r_broker": {"badge": "Authority", "tone": "yes", "title": "You need broker or freight forwarder authority", "summary": "Arranging transport for pay needs its own registration, with a financial security filing. The agency identifies you by a USDOT number as well.", "steps": ["Choose broker or freight forwarder", "Pay $300 for each type", "File the bond or trust agreement and Form BOC-3"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-365/subpart-A", "urlLabel": "49 CFR part 365"}, "r_personal": {"badge": "No", "tone": "no", "title": "No number for a personal move", "summary": "The safety rules leave out the occasional transport of personal property by a person who is not paid and not running a business.", "steps": ["Keep it personal: no payment and no business goods", "A rental truck does not change this"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-A/section-390.3T", "urlLabel": "49 CFR 390.3T(f)(3)"}, "r_exempt": {"badge": "Exempt", "tone": "no", "title": "These operations are outside the federal safety rules", "summary": "School bus runs between home and school and transport done by federal, state or local government are excepted. A private contractor on other trips is not covered by that exception.", "steps": ["Check that every trip fits the exception", "Field trips by a contractor need a new look"], "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-A/section-390.3T", "urlLabel": "49 CFR 390.3T(f)"}}, "footnote": "General information from the federal rules, not legal advice. The registration contact center is at 1-800-832-5660."}
faq:
  - q: "Is a DOT number free?"
    a: "Yes. The government charges nothing for a USDOT number or for the update every two years. You pay only if you also need operating authority, which is $300 for each type. Letters, calls and websites that ask for a fee come from private services, and you do not need one to register."
  - q: "Do I need a DOT number for a pickup and trailer?"
    a: "Yes, if you use it for business between states and the two together reach 10,001 pounds by rating or real weight. A pickup rated at 8,500 pounds with a trailer rated at 7,000 pounds makes 15,500, so it counts. The same pair on a private camping trip does not."
  - q: "Can I use someone else's DOT number?"
    a: "Only if that company is responsible for the trip, for example when you drive under a lease to it. The number shown must be that of the carrier operating the vehicle (49 CFR 390.21T). FMCSA warns against buying, selling or renting numbers, because the safety record belongs to the registered company."
  - q: "How long does it take to get a DOT number?"
    a: "The federal notice gives no set time for online applications, since the identity and company checks decide it. For paper forms it says to expect at least eight business days for the first review. Operating authority takes longer, because the notice must be published and your insurance must be on file."
  - q: "Does an owner-operator need a DOT number?"
    a: "Not always. If you lease your truck to a carrier and run only under its name, you use that carrier's USDOT number. If you book loads under your own name between states, you need your own USDOT number and operating authority, plus insurance on file."
  - q: "What happens if you run without a DOT number?"
    a: "A commercial vehicle may not run between states without an active USDOT number, and the company can be fined for it (49 CFR 392.9b). Running for hire without operating authority is treated more strictly: 49 CFR 392.9a says the vehicle must be placed out of service."
---
## What is a DOT number?

**A DOT number is the ID that the Federal Motor Carrier Safety Administration (FMCSA) gives to a company that runs commercial vehicles.** The official name is USDOT number. It belongs to the company, not to the truck or the driver. Inspections, crashes and audits are all recorded under it, and anybody can look them up.

By law a company may run a commercial motor vehicle between states only if it is registered and has a USDOT number (49 U.S.C. 31134). This guide is part of our [transportation safety guides](/study-guides/transportation-safety).

## Who needs a DOT number?

You need a USDOT number if you work in interstate commerce with a vehicle that meets one of four tests. Interstate commerce also covers a trip inside one state when the goods come from, or go to, another state.

{{figure:diagram}}

The four tests are:

- **Weight.** 10,001 pounds or more, by rating or real weight, with the trailer added.
- **Paid passengers.** Built or used for 9 or more people, driver included.
- **Unpaid passengers.** Built or used for 16 or more people, driver included.
- **Hazmat.** Any load that needs placards, whatever the size of the truck. See [what hazmat is and when placards start](/study-guides/transportation-safety/what-is-hazmat).

Paid freight between states needs a number and operating authority even in a small van. If you are not sure about the weight test, our page on [what a commercial motor vehicle is](/study-guides/transportation-safety/what-is-a-commercial-motor-vehicle) has a calculator for truck and trailer.

Some operations are exempt: home-to-school bus runs, government vehicles, and people who move their own things without pay (49 CFR 390.3T(f)).

**Work inside one state only.** The state decides. Most states ask in-state carriers for a USDOT number, and FMCSA [publishes a list of them](https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number). The details vary. [Oklahoma](https://oklahoma.gov/occ/divisions/transportation/trucking/occ-transportation-division-usdot-numbers.html) wants one from every in-state carrier, for hire or private. [Virginia](https://www.dmv.virginia.gov/sites/default/files/forms/dmv247.pdf) wants one only for hazmat. We could not open the federal list again on January 1, 2027, so ask your state agency before you rely on it.

## How do you look up a DOT number?

Use the free Company Snapshot on FMCSA's SAFER website. You can search by USDOT number, by MC number or by company name. No account is needed. The new Motus registration system also has a public search.

| Line in the snapshot | What it tells you |
|---|---|
| USDOT status | Active, inactive or out of service |
| Operating authority status | Whether the company may haul for hire, and what |
| Legal name and address | Whether you are dealing with the company you think |
| Inspections and crashes | The last 24 months, next to the national averages |
| Safety rating | Only shown if the company has had a review |

Read the crash line with care. The snapshot counts every reportable crash the company was in, and it says that it does not judge who was at fault. For a small fleet, one crash changes the picture. Footage from a dash cam gives you your own record of what happened.

{{product:dash-cam}}

If a mover or carrier gives you a number, compare the name on the snapshot with the name on the truck and on the contract. They should match.

## What is the difference between a DOT number and an MC number?

A USDOT number says who you are. An MC number stands for operating authority, the permission to haul other people's goods or passengers between states for pay. Many companies need the first and not the second.

| | USDOT number | MC number |
|---|---|---|
| What it is | Company ID for safety | Docket number of an operating authority |
| Who needs it | Companies with commercial vehicles between states | For-hire carriers of ordinary freight or passengers, and brokers. Freight forwarders get an FF number |
| Who does not | Personal moves, small private vehicles | Private carriers, and carriers of exempt goods only |
| Government fee | None | $300 for each type, not refunded |
| On the truck | Required on both sides | Not required by 49 CFR 390.21T |

You may have read that MC numbers are gone. They are not. In April 2026 FMCSA wrote that the new system would start without that change and that it would come in a later release. No rule in force on December 29, 2026 ends them.

## How do you get a DOT number, and what does it cost?

You apply online in Motus, the registration system that opened to all carriers in May 2026. It replaced the older Unified Registration System, and a Login.gov account took the place of the old PIN.

1. Create a Login.gov account in the name of the company official.
2. Start a new registration in [Motus](https://motus.dot.gov).
3. Prove who you are. You scan a government ID and your face with a phone or tablet.
4. Let the system check the company name, address and owners.
5. Describe the operation: cargo, vehicles, drivers, one state or several.
6. Add operating authority in the same application if you need it.

FMCSA still accepts paper forms such as the MCS-150, but says to allow at least eight business days for the first review. After you get the number, you are a new entrant for 18 months and you will have a safety audit in that time.

The number is free. Companies that charge for it are selling a service, not the number. These are the government amounts:

| Item | Amount | Source |
|---|---|---|
| USDOT number | $0 | FMCSA |
| Biennial update | $0 | FMCSA |
| Operating authority, each type | $300 | 49 CFR 360.3T |
| Name change for a company with authority | $14 | 49 CFR 360.3T |
| Reinstating revoked authority | $80 | 49 CFR 360.3T |
| Unified carrier registration for 2027, up to 2 vehicles | $55 | 49 CFR 367.50 |

Insurance and the process agent who accepts legal papers for you come from private companies, so those prices differ.

## When is the DOT number update due?

Every two years, in the month set by the last digit of your number (49 CFR 390.19T). The digit before it sets the year: odd digit, odd years; even digit, even years.

| Last digit | Due by the end of | Last digit | Due by the end of |
|---|---|---|---|
| 1 | January | 6 | June |
| 2 | February | 7 | July |
| 3 | March | 8 | August |
| 4 | April | 9 | September |
| 5 | May | 0 | October |

So a number ending in 67 is due in July of 2028, 2030 and so on. A number ending in 30 is due in October of odd years. No number falls in November or December.

Normally a missed update switches the number off. That part is paused. Because of problems in Motus, FMCSA said it will not deactivate numbers for updates that were due on or after June 1, 2026, until further notice. The rule itself has not changed, so file when the system lets you.

## How do you put the DOT number on a truck?

Show the company name and the letters USDOT with the number on both sides of the power unit. The text must contrast with the background and be readable from 50 feet in daylight (49 CFR 390.21T). Paint, vinyl or a removable sign are all fine. The name must match your registration.

The number is also what an inspector types in at the roadside. A soft tire or a dead light then goes on the company's record, so a quick check with a gauge before the trip protects more than the tire.

{{product:tire-gauge}}

{{figure:infographic}}

## Sources

- [49 CFR part 390](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390): sections 390.3T, 390.5T, 390.19T and 390.21T, the versions in force.
- [49 CFR 385.301T and 385.307](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-385/subpart-D), registration before the first trip and the new entrant period.
- [49 CFR part 365](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-365), operating authority, and [49 CFR 360.3T](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-360), fees.
- [Availability of Motus, FMCSA's New Registration System](https://www.federalregister.gov/documents/2026/04/29/2026-08334/availability-of-motus-fmcsas-new-registration-system), 91 FR 23144, April 29, 2026.
- [49 U.S.C. 31134](https://www.law.cornell.edu/uscode/text/49/31134) and [49 U.S.C. 13506](https://www.law.cornell.edu/uscode/text/49/13506), registration and exempt transport.
- [FMCSA, Do I Need a USDOT Number?](https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number) and [Temporary Suspension of the Biennial Update Requirement](https://www.fmcsa.dot.gov/registration/temporary-suspension-biennial-update-requirement).
- [Land Line, report on the continued pause](https://landline.media/motus-problems-lead-to-continued-pause-on-biennial-update-requirement/), September 2026.
- [SAFER Company Snapshot](https://safer.fmcsa.dot.gov/CompanySnapshot.aspx), the free lookup.

Last checked: January 1, 2027.
