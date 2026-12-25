---
title: "DBIDS: What It Is, Who Needs a Card and How to Get On Base"
slug: "dbids"
subject: "dod-security-training"
volume: 8100
answer: "DBIDS is the Defense Biometric Identification System, the DoD system many bases use to check who may enter. You need a DBIDS pass or card only if you have no CAC, military or family member ID. Pre-enroll online, then finish at the visitor control center with a REAL ID or passport and a background check. Some bases now register your license instead of printing a card."
updated: "2027-01-17"
publishAt: "2027-01-17T16:04:00.000Z"
metaTitle: "DBIDS Card: What It Is, Who Needs One, How to Enroll"
metaDescription: "DBIDS is the DoD system that checks IDs at base gates. See who needs a DBIDS card, what to bring, how long it lasts, and use the base access finder."
products: ["rfid-sleeves", "fireproof-box", "cac-reader"]
figures:
  diagram: {alt: "Diagram of the DBIDS route in five steps: read the base's page, pre-enroll online, save the code, finish in person at the visitor center, and get scanned at the gate. A table shows what each ID proves on its own: a CAC proves identity, background and reason; a retiree or family ID proves identity and usually reason; a federal PIV proves identity and background; a REAL ID or passport proves identity only", caption: "The visitor route, and why a REAL ID alone is not enough. Sources: DoDM 5200.08 Vol. 3, Table 1; U.S. Naval Academy (July 2026); Camp Murray.", width: 1600, height: 900}
  infographic: {alt: "DBIDS infographic: three checks decide unescorted access, namely identity, background and reason; a comparison of DBIDS on Navy, Marine Corps and Air Force bases with AIE on Army posts; how long access lasts under the DoD manual, at Kirtland AFB and at the Naval Academy; three document combinations for a license without a REAL ID star; and what blocks entry, with redress for mistaken identity and appeal for an accurate record", caption: "Time limits, document combinations and denial rules on one page. Compiled from DoDM 5200.08 Vol. 3, U.S. Army and Naval Academy pages, and Sandia's Kirtland AFB guide.", width: 1200, height: 4111}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "How do I get on base?", "prompt": "Say who you are and what ID you hold. You get the route, what to bring and the rule behind it.", "start": "q1", "questions": {"q1": {"question": "Which one describes you?", "options": [{"label": "I have a Common Access Card (CAC)", "next": "rCac"}, {"label": "I have a military, retiree or family member ID", "next": "rUsid"}, {"label": "I am a veteran or a VA family caregiver", "next": "qVet"}, {"label": "I am coming to work or deliver", "next": "qWork"}, {"label": "I am visiting a person, an event or a facility", "next": "qId"}, {"label": "I am a retired DoD civilian or work for another federal agency", "next": "qFed"}]}, "qVet": {"question": "What do you hold?", "options": [{"label": "A VA health ID card (VHIC) showing Service Connected, Purple Heart or Former POW", "next": "rVhic"}, {"label": "A VA letter naming me a primary family caregiver", "next": "rCare"}, {"label": "Neither of these", "next": "qId"}]}, "qWork": {"question": "What is the job?", "options": [{"label": "A truck delivery or pickup", "next": "rTruck"}, {"label": "Repeat work on one base, without a CAC", "next": "rLong"}, {"label": "Work that qualifies me for a CAC", "next": "rCacCtr"}, {"label": "Rideshare, taxi or shuttle", "next": "rRide"}]}, "qFed": {"question": "Which one?", "options": [{"label": "Retired DoD civilian employee", "next": "rCivRet"}, {"label": "Employee of another agency with a PIV card", "next": "rPiv"}]}, "qId": {"question": "Which ID will you bring?", "help": "It has to be the physical card or book, and unexpired.", "options": [{"label": "REAL ID, enhanced license, or U.S. passport", "next": "qHost"}, {"label": "A state license without the REAL ID star", "next": "rCombo"}, {"label": "A foreign passport", "next": "rForeign"}, {"label": "Only a digital ID, or no ID", "next": "rNoId"}, {"label": "The visitor is under 18 and has no ID", "next": "rMinor"}]}, "qHost": {"question": "What brings you to the base?", "options": [{"label": "A person or office there is expecting me", "next": "rSponsor"}, {"label": "A public event or public visiting hours", "next": "rEvent"}, {"label": "Nothing specific, I just want to look around", "next": "rNone"}]}}, "results": {"rCac": {"badge": "Use your card", "tone": "yes", "title": "Your CAC is your base pass", "summary": "It proves identity, background check and purpose in one card. A base that scans IDs should enroll you the first time a guard scans it.", "steps": ["Go to a staffed gate and hand over the CAC.", "Allow a short delay on the first scan.", "Going to a base with a special mission? Ask first: it may want you at the visitor center once."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf", "urlLabel": "DoDM 5200.08 Vol. 3, paras 4.7 and 5.1"}, "rUsid": {"badge": "Use your card", "tone": "yes", "title": "Your ID card works, but only for you", "summary": "The card proves who you are and usually why you are there. Bases that do not serve retirees or families may ask for a reason.", "steps": ["Show the card at the gate.", "Adults riding with you need their own accepted ID, and may need their own DBIDS enrollment.", "Ask the base whether you may vouch for passengers this week."], "url": "https://www.usna.edu/PlebeParentsWeekend/Access.php", "urlLabel": "U.S. Naval Academy, Base Access"}, "rVhic": {"badge": "Register once", "tone": "yes", "title": "Take the VHIC to the visitor center on your first visit", "summary": "The Purple Heart and Disabled Veterans Equal Access Act opened commissaries, exchanges and recreation from January 1, 2020. You are screened like any other visitor.", "steps": ["Check that the card shows your eligibility status.", "Stop at the visitor center first and have the card registered.", "After that, many bases scan it at the gate. Fort Jackson does."], "url": "https://www.army.mil/article/292737/fort_moving_to_automated_pre_registration_for_post_access", "urlLabel": "U.S. Army, Fort Jackson (May 21, 2026)"}, "rCare": {"badge": "Letter plus ID", "tone": "maybe", "title": "Bring the VA letter and an accepted ID together", "summary": "The letter shows eligibility and the ID shows identity. Neither works alone.", "steps": ["Bring the original eligibility letter from VA's Office of Community Care.", "Add a REAL ID license, passport or other accepted ID.", "Go to the visitor center on the first visit."], "url": "https://www.dodlodging.net/documents/Patron_Expansion_FAQs.pdf", "urlLabel": "DoD patron expansion FAQs (November 2019)"}, "rTruck": {"badge": "Enroll at first visit", "tone": "maybe", "title": "Bring a TWIC or REAL ID license, and the bill of lading", "summary": "The ID proves who you are. The paperwork proves why you are there, and you need it on every trip.", "steps": ["Ask the shipper which gate takes commercial trucks and where first-time drivers enroll.", "Carry the bill of lading on paper or on screen.", "Next time, use the same card you enrolled with."], "url": "https://trucking.org/sites/default/files/2019-12/2019%2006%2028%20DoD%20Installation%20Access%20Update.pdf", "urlLabel": "DoD motor carrier access update (June 28, 2019)"}, "rLong": {"badge": "Sponsor needed", "tone": "maybe", "title": "Your government sponsor starts it", "summary": "A longer pass needs a sponsor and a background check. Under the DoD manual the credential runs no longer than the job, the service's limit or one year.", "steps": ["Ask your company who the government sponsor is.", "Pre-enroll online and give the sponsor your code if the base wants it.", "Start early: Kirtland AFB asks for long-term requests at least 10 business days ahead."], "url": "https://www.sandia.gov/security/defense-biometric-identification-system-dbids-at-kirtland-air-force-base/", "urlLabel": "Sandia National Laboratories, DBIDS at Kirtland AFB"}, "rCacCtr": {"badge": "CAC route", "tone": "no", "title": "Do not use a base pass in place of a CAC", "summary": "The manual bars using a local credential to skip the background investigation that a CAC requires.", "steps": ["Ask your trusted agent whether your application is open.", "Ask for a short-term pass only while the CAC is in process."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf", "urlLabel": "DoDM 5200.08 Vol. 3, para 4.4.d(5)"}, "rRide": {"badge": "Base decides", "tone": "maybe", "title": "Driver and passenger must each qualify", "summary": "A driver's access is temporary and covers only the trip. Each service decides whether rides count as a valid purpose.", "steps": ["Read the base's rideshare rule before you accept the trip.", "Bring a physical REAL ID license.", "If the base says no, meet the passenger outside the gate."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf", "urlLabel": "DoDM 5200.08 Vol. 3, para 6.3.c"}, "rCivRet": {"badge": "New credential", "tone": "maybe", "title": "The old civilian retiree ID no longer works", "summary": "DoD stopped accepting it after August 31, 2023. Navy bases can issue a DBIDS credential for recreation facilities instead, if the commander allows it.", "steps": ["Bring the SF-50 that shows you retired from federal civilian service.", "Bring a REAL ID license or passport.", "Ask the visitor center which facilities it covers."], "url": "https://navadmin-viewer.fly.dev/NAVADMIN/105/23", "urlLabel": "NAVADMIN 105/23 (unofficial copy)"}, "rPiv": {"badge": "Partly there", "tone": "maybe", "title": "A PIV proves identity and background, not your reason", "summary": "Local rules differ. Kirtland AFB does not accept a DOE PIV on its own, but lets holders with a REAL ID license enroll without a sponsor.", "steps": ["Bring the PIV and a REAL ID license.", "Bring the meeting notice or your host's contact.", "Ask the visitor center whether it can enroll the PIV."], "url": "https://www.sandia.gov/security/defense-biometric-identification-system-dbids-at-kirtland-air-force-base/", "urlLabel": "Sandia National Laboratories, DBIDS at Kirtland AFB"}, "rSponsor": {"badge": "Pre-enroll", "tone": "yes", "title": "Pre-enroll, then finish in person", "summary": "The online form only saves typing at the counter. You have no access until the visitor center has checked your ID and run the background check.", "steps": ["Have your sponsor's full name, phone and email ready.", "Pre-enroll on the DMDC site and save the code.", "Go to the visitor center in its opening hours with the same ID."], "url": "https://www.usna.edu/PlebeParentsWeekend/Access.php", "urlLabel": "U.S. Naval Academy, Base Access"}, "rEvent": {"badge": "Follow the event page", "tone": "yes", "title": "You may not need DBIDS at all", "summary": "Services can relax the usual checks for special events, and some bases have public hours. The Naval Academy lets adults walk in with a REAL ID, enhanced license or U.S. passport.", "steps": ["Read the base's page the day before: public access can stop without much notice.", "Expect to walk in, not drive.", "Bring the ticket. It is your reason for being there."], "url": "https://www.usna.edu/Visit/BaseAccess.php", "urlLabel": "U.S. Naval Academy, visitor access policy (2026)"}, "rNone": {"badge": "Not enough", "tone": "no", "title": "Good ID is not a reason to enter", "summary": "Everyone needs a purpose the base accepts. An ID card proves identity only.", "steps": ["Look for a base museum, tour or open house with public access.", "Call the visitor center and ask what it accepts."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf", "urlLabel": "DoDM 5200.08 Vol. 3, para 3.4"}, "rCombo": {"badge": "Add documents", "tone": "maybe", "title": "You need more than the license", "summary": "A license without REAL ID status counts only together with other proof. The names must match, or you must show the court order, marriage certificate or divorce decree.", "steps": ["Option 1: add a TWIC.", "Option 2: add a VHIC.", "Option 3: add a birth certificate with raised seal and your Social Security card."], "url": "https://www.army.mil/article/284958/installation_access_to_soon_require_real_id", "urlLabel": "U.S. Army, Fort Lee, then Fort Gregg-Adams (2025)"}, "rForeign": {"badge": "Ask first", "tone": "maybe", "title": "Contact the base before you travel", "summary": "The manual accepts a foreign passport with an unexpired visa or entry stamp as proof of identity. A base may still limit access to U.S. citizens.", "steps": ["Have your host ask about a foreign visit request.", "Leave extra time: the Naval Academy finishes these cases in person.", "Bring the passport with the visa or entry stamp."], "url": "https://www.usna.edu/PlebeParentsWeekend/Access.php", "urlLabel": "U.S. Naval Academy, Base Access"}, "rNoId": {"badge": "Not accepted", "tone": "no", "title": "A picture on your phone will not do", "summary": "The Army posts we checked refuse digital licenses, and Fort Lee says that covers escorted visits too. Without proof of identity, the most a base can offer is an escort, if its policy allows one.", "steps": ["Bring the physical card.", "Ask your host whether the base permits escorted visits.", "Lost your wallet? A passport works too."], "url": "https://www.army.mil/article/284958/installation_access_to_soon_require_real_id", "urlLabel": "U.S. Army, Fort Lee, then Fort Gregg-Adams (2025)"}, "rMinor": {"badge": "With a parent", "tone": "yes", "title": "A child can enter with a cleared parent or guardian", "summary": "The adult must be 18 or older and already have unescorted access.", "steps": ["Carry the child's ID if there is one.", "A teenager who drives may need a pass. Kirtland AFB requires it."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf", "urlLabel": "DoDM 5200.08 Vol. 3, para 3.1"}}, "footnote": "Built from DoDM 5200.08 Vol. 3 (January 2, 2019, Change 1 of September 18, 2020) and published instructions from the bases named. Every commander can add rules, and they change with the threat level. The visitor control center has the last word."}
  caption: "Built from the access rules in DoDM 5200.08 Vol. 3 and from instructions published by Fort Jackson, Fort Lee, Kirtland AFB, the Naval Academy and the Navy."
faq:
  - q: "Is DBIDS free?"
    a: "Yes, at the bases whose notices we found. Joint Base Pearl Harbor-Hickam and Marine Corps Logistics Base Barstow both said there is no cost for a DBIDS credential when they switched to it in 2017. Pre-enroll only through the link on your base's own .mil page, and be wary of any site that asks for a fee."
  - q: "Does one DBIDS card work at every base?"
    a: "No. Your background check can carry over between bases that share the same screening system, but your reason for entering never does. The next base may enroll you at the gate, send you to its visitor center, or refuse a card issued elsewhere. Call before you drive."
  - q: "Can I bring guests in with a DBIDS card?"
    a: "Usually not. The Naval Academy says DBIDS enrollment gives no escort privileges, so every adult in the car needs their own credential. Trusted Traveler programs, where a cardholder vouches for passengers, are local. The manual allows them only at force protection conditions Normal, Alpha and Bravo."
  - q: "Why does my DBIDS pre-enrollment QR code not work?"
    a: "It is made for the scanner at the visitor center, not for a phone camera. Your form may also show an expiration about 30 days out. The Naval Academy says its office can still open it for up to 90 days, and you can fill it in again if not."
  - q: "What does DBIDS store about me?"
    a: "The system's 2015 Privacy Act notice lists your name, ID numbers, Social Security number, date of birth, photo, fingerprints, addresses, citizenship and vehicle details. It says records are deleted three to five years after a credential is deactivated or confiscated. That is the latest notice for DBIDS we could find."
  - q: "What do I do with a DBIDS card I no longer need?"
    a: "Follow the base that issued it. Kirtland AFB wants unexpired passes returned to a DBIDS office, and tells holders to destroy expired ones, for example by shredding. If the card is lost or stolen, tell the issuing visitor center and your sponsor at once so it can be cancelled."
---
## What is DBIDS?

**DBIDS stands for Defense Biometric Identification System. It is the database and gate scanner network that many military bases use to decide who may come in.** The Defense Manpower Data Center (DMDC) runs it. A guard scans your card, the system pulls up your photo and access record, and the guard compares the two.

People say "DBIDS" for three different things:

- **The system** that holds the records.
- **A DBIDS card**, a plastic credential about the size of a credit card.
- **A DBIDS paper pass**, a half sheet for shorter access.

DoD's 2024 filing with the Office of Management and Budget expected 2.5 million DBIDS registrations a year. Not every base uses it, though. Army posts have their own system.

| | DBIDS | Automated Installation Entry (AIE) |
|---|---|---|
| Where you meet it | Mainly Navy, Marine Corps and Air Force bases | Army posts |
| Register ahead at | [DMDC's DBIDS pre-enrollment site](https://dbids-global-enroll.dmdc.mil/preenrollui/) | pass.aie.army.mil |
| What you show afterward | A paper pass, a plastic card or your own registered license | Your own ID, with the pass linked to it |

Gate checks are one layer of a larger plan. Our guide to [physical security countermeasures](/study-guides/it-cybersecurity/which-physical-security-countermeasures-are-designed-to-prevent) covers the others.

## Do you need a DBIDS card?

Not if you already hold a [Common Access Card](/study-guides/dod-security-training/common-access-card) or a military, retiree or family member ID. Those work at the gate by themselves. A DBIDS pass or card is for everyone else who needs to get in: contractors, vendors, visiting relatives and guests.

{{figure:diagram}}

The reason lies in what each card proves. DoD's access manual, DoDM 5200.08 Volume 3, asks three questions before anyone goes in unescorted: who you are, whether your background is acceptable, and why you are there.

| Your ID | Who you are | Background | Reason | What is still missing |
|---|---|---|---|---|
| CAC | Yes | Yes | Yes | Nothing |
| Military retiree or family ID | Yes | Not by itself | Usually | Often nothing. A reason, at bases that do not serve families |
| Federal PIV card | Yes | Yes | No | A reason |
| Veteran Health ID Card (VHIC) | Yes | No | Only where the base has a medical facility | A background check |
| TWIC (transport worker card) | Yes | No | No | A background check and a reason |
| REAL ID or enhanced license | Yes | No | No | A background check and a reason |
| U.S. passport | Yes | No | No | The same, and it cannot be enrolled for repeat visits |

This is our plain-language version of the manual's Table 1. It describes bases with a connected scanning system, and commanders can get approval for stricter rules.

## How do you get a DBIDS pass or card?

Pre-enroll online, then go to the base's visitor control center in person. The online part does not give you access. It only puts your details in the system so the counter visit is shorter.

1. **Read the base's own visitor page.** It says who needs a sponsor, how early to apply and which ID it accepts.
2. **Fill in the pre-enrollment form.** Expect to enter your identity details, address, phone and email, your sponsor's contact details, the base, the dates and the purpose of your visit.
3. **Save the code.** You get a QR code and an alphanumeric code. Some bases want you to send it to your sponsor.
4. **Go in person.** Staff check your ID, record your photo or fingerprints as needed, and run the background check.
5. **Use the same ID at the gate.** That is the one the scanner knows.

Lead times vary a lot. Fort Jackson, an AIE post, wants applications 3 to 30 days ahead. The Naval Academy tells families to allow a month. Kirtland Air Force Base asks for long-term requests at least 10 business days early.

**You may never get a card.** The Naval Academy's 2026 instructions say most U.S. citizens no longer receive a plastic one. The visitor center links your REAL ID license to DBIDS, and the gate scans the license. Foreign nationals still get a physical card.

## What do you need to bring?

A physical, unexpired REAL ID license or state ID, an enhanced driver's license, or a U.S. passport. Since May 7, 2025, bases do not accept a state license by itself unless it meets the REAL ID standard. Look for the star near the top of the card.

No star? These combinations are accepted under the manual:

- The license plus a TWIC
- The license plus a VHIC
- The license plus a birth certificate with a raised seal **and** your Social Security card

The names must match, or you need the court order, marriage certificate or divorce decree that explains the change. Originals or certified copies only. If those papers live in a drawer, a locked fire-resistant box keeps them together for the day you need them.

{{product:fireproof-box}}

Three things that do not work: a digital license on your phone (both Army posts we checked refuse it), a card marked "not valid for federal purposes," and anything expired or damaged. Driving on? Kirtland also asks for registration and proof of insurance.

DoD's Cyber Awareness course tells CAC holders to keep the card in a shielded sleeve. Whatever you carry, take it out of the sleeve before you reach the guard.

{{product:rfid-sleeves}}

## How long does a DBIDS card last?

It depends on the base and on why you are there. The date on the pass is what counts, and gates reject expired ones. The DoD manual sets the outer limits, and each base works inside them.

| Type of access | Longest it lasts | Source |
|---|---|---|
| Short-term visitor pass | 7 days | DoDM 5200.08 Vol. 3, para 4.4.c |
| Long-term local credential | Your purpose, the service's limit or 1 year, whichever is shortest | Para 4.4.d |
| Your own ID enrolled for repeat visits | 3 years, or until the ID expires, or 1 year without a base visit, whichever comes first | Para 4.5.c |
| Kirtland AFB, short-term | 30 days | Sandia National Laboratories |
| Kirtland AFB, long-term | 1 year | Sandia National Laboratories |
| Naval Academy enrollment | 2 years | USNA (July 2026) |

Renewing usually means the same steps again: pre-enroll, then visit in person. Do it before the date passes.

## Why is someone denied base access?

Because one of the three checks failed: identity, background or purpose. Two findings rule out unescorted access under the manual, a felony want or warrant and, with narrow legal exceptions, a listing on a U.S. government terrorism watchlist. Other findings are weighed by the service and the base.

Fort Jackson publishes its list. It turns people away for an active arrest warrant, certain felony convictions in the past 10 years, registered sex offender status, or being barred from any federal installation. Another base may draw the line elsewhere. The manual lets commanders admit someone with a felony after weighing how serious and how recent it was, the person's age at the time and their rehabilitation.

Bases must post their criteria and how to contest a decision. There are two routes:

| Route | Use it when | What happens |
|---|---|---|
| **Redress** | The record belongs to someone else with a similar name | You give details or fingerprints that tell you apart, then you are treated like any other visitor |
| **Appeal** | The record is yours, but you want an exception | The base looks at your circumstances. An approval does not carry over to other bases |

Ask for the reason in writing and for the base's own appeal form. A base denial is also separate from a clearance decision, which follows [its own process](/study-guides/dod-security-training/how-to-get-a-security-clearance).

## Can the rules change overnight?

Yes. Commanders tighten access when the threat level rises, sometimes the same day. When the Naval Academy reopened to public visitors in May 2026, its Trusted Traveler program stayed suspended, and DBIDS holders could not drive in between 6 a.m. and 6 p.m. on May 18 to 21.

So check the base's page on the morning of your visit, and have your sponsor's phone number with you. More guides on base and information security are in the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DoDM 5200.08 Vol. 3, Physical Security Program: Access to DoD Installations (January 2, 2019, Change 1, September 18, 2020)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf)
- [Federal Register, DBIDS Registration Application, OMB 0704-0455 (August 5, 2024)](https://www.govinfo.gov/content/pkg/FR-2024-08-05/html/2024-17177.htm)
- [Federal Register, DMDC 10 DoD, DBIDS system of records notice (February 13, 2015)](https://www.federalregister.gov/documents/2015/02/13/2015-03007/privacy-act-of-1974-system-of-records)
- [U.S. Naval Academy, Base Access for Plebe Parents' Weekend (updated July 29, 2026)](https://www.usna.edu/PlebeParentsWeekend/Access.php) and [visitor access policy (updated August 4, 2026)](https://www.usna.edu/Visit/BaseAccess.php)
- [U.S. Army, Fort Jackson moving to automated pre-registration (May 21, 2026)](https://www.army.mil/article/292737/fort_moving_to_automated_pre_registration_for_post_access)
- [U.S. Army, Installation access to soon require REAL ID (2025)](https://www.army.mil/article/284958/installation_access_to_soon_require_real_id)
- [DVIDS, Navy installations now require visitors to present REAL ID (June 16, 2025)](https://www.dvidshub.net/news/500687/navy-installations-now-require-visitors-present-real-id-gain-unescorted-access)
- [Sandia National Laboratories, DBIDS at Kirtland Air Force Base](https://www.sandia.gov/security/defense-biometric-identification-system-dbids-at-kirtland-air-force-base/)
- [Washington Military Department, Camp Murray installation access (May 7, 2025)](https://mil.wa.gov/asset/6807f8401491e/Camp%20Murray%20REAL%20ID%20Act_Installation%20Access_20250507.pdf) and [DBIDS pre-enrollment steps (January 12, 2023)](https://mil.wa.gov/asset/63c03cb996fb0)
- [DoD, Motor Carrier Installation Access update (June 28, 2019)](https://trucking.org/sites/default/files/2019-12/2019%2006%2028%20DoD%20Installation%20Access%20Update.pdf)
- [DoD, Purple Heart and Disabled Veterans Equal Access Act FAQs (November 2019)](https://www.dodlodging.net/documents/Patron_Expansion_FAQs.pdf) and [10 U.S.C. 1065](https://www.law.cornell.edu/uscode/text/10/1065)
- [NAVADMIN 105/23, DoD civilian retiree ID cards (May 5, 2023, unofficial copy)](https://navadmin-viewer.fly.dev/NAVADMIN/105/23)
- DVIDS on the 2017 switch to DBIDS: [Joint Base Pearl Harbor-Hickam](https://www.dvidshub.net/news/238906/dbids-credential-required-contractors-vendors-after-aug-14), [MCLB Barstow](https://www.dvidshub.net/news/printable/282650)

Last checked: December 25, 2026.
