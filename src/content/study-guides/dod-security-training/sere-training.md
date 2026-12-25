---
title: "SERE Training: Levels A, B and C, Who Needs Each One and Where It Is Taught"
slug: "sere-training"
subject: "dod-security-training"
volume: 18100
answer: "SERE training teaches Survival, Evasion, Resistance and Escape. It has three levels: Level A is basic, taught in initial training or online as SERE 100.2; Level B is intermediate; Level C is a resident school for people at high risk of capture, such as combat aircrews and special operations forces. DoD civilians and contractors usually need only SERE 100.2, when travel orders or a contract require it."
updated: "2027-01-07"
publishAt: "2027-01-07T18:17:00.000Z"
metaTitle: "SERE Training: Levels A, B, C and Who Needs Each One"
metaDescription: "SERE training has three levels: A online or in entry training, B in the unit, C at a resident school. See who needs which, with a SERE level finder."
products: ["go-bag", "first-aid-kit", "tourniquet", "safety-whistle"]
figures:
  diagram: {alt: "Diagram comparing SERE levels: Level A basic, taught in initial training or online as SERE 100.2; Level B intermediate, taught in the unit; Level C advanced, a resident school for people at high risk of capture. A table shows what a service member, DoD civilian and contractor usually need and who decides", caption: "Three levels, and who decides which one you take. Sources: AR 525-28, DoDI 1300.21 as quoted in the USAJFKSWCS catalog, DFARS 252.225-7040.", width: 1600, height: 900}
  infographic: {alt: "SERE training infographic: SERE 100.2 takes about 3 hours in one sitting; certificate validity by command in 2017, 24 months for CENTCOM, 24 or 36 for AFRICOM and 36 for EUCOM, PACOM and SOUTHCOM; published resident course lengths from 5 to 26 days; how the Army annual Level A rule changed between 2010, 2018 and 2025; and four steps to a certificate", caption: "Validity windows, school lengths and the changed Army rule on one page. Compiled from the Naval Postgraduate School, U.S. Army and Air & Space Forces Magazine.", width: 1200, height: 3852}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Which SERE level do you need?", "prompt": "Answer two to four questions to see the level, where it is taught, how long it counts and what to have ready.", "start": "q1", "questions": {"q1": {"question": "Who are you?", "options": [{"label": "Service member", "next": "mil"}, {"label": "DoD civilian employee", "next": "civ"}, {"label": "Contractor", "next": "ctr"}, {"label": "None of these", "next": "pub"}]}, "pub": {"question": "What are you looking for?", "options": [{"label": "I plan to join the military", "next": "rJoin"}, {"label": "Survival skills for travel or the outdoors", "next": "rPublic"}]}, "mil": {"question": "Why are you looking at SERE training?", "options": [{"label": "My job is aircrew, special operations or another high-risk role", "next": "high"}, {"label": "I have official travel or a deployment coming up", "next": "trip"}, {"label": "I am new and in initial training", "next": "rInitial"}, {"label": "My unit says it is an annual requirement", "next": "rAnnual"}]}, "high": {"question": "Which pipeline are you in?", "options": [{"label": "Army aviation", "next": "rRucker"}, {"label": "Army special operations", "next": "rMackall"}, {"label": "Air Force aircrew", "next": "rFairchild"}, {"label": "Navy, Marine Corps or military attaché", "next": "rOther"}]}, "civ": {"question": "What applies to you?", "options": [{"label": "Official travel or a deployment overseas", "next": "trip"}, {"label": "My position is designated high risk of isolation or capture", "next": "rCivHigh"}, {"label": "Neither", "next": "rNone"}]}, "ctr": {"question": "What does your contract say?", "options": [{"label": "I deploy with the force and the contract lists isolated personnel training", "next": "rCtrDeploy"}, {"label": "I deploy with the force, but the contract does not mention it", "next": "rCtrAsk"}, {"label": "I only make short official trips", "next": "trip"}, {"label": "I do not travel for DoD", "next": "rNone"}]}, "trip": {"question": "Do you already have a SERE 100.2 certificate?", "options": [{"label": "Yes, less than 24 months old", "next": "rValid"}, {"label": "Yes, 24 to 36 months old", "next": "rBetween"}, {"label": "Yes, more than 36 months old", "next": "rExpired"}, {"label": "No", "next": "acct"}]}, "acct": {"question": "How can you sign in to Joint Knowledge Online?", "options": [{"label": "I have a CAC", "next": "rCac"}, {"label": "No CAC, but a .mil or .gov email", "next": "rGov"}, {"label": "Neither", "next": "rSponsor"}]}}, "results": {"rInitial": {"badge": "Level A", "tone": "yes", "title": "Level A comes with your initial training", "summary": "You do not book it yourself. The Army teaches it during initial military training and officer entry courses.", "steps": ["Keep the completion record: later trips may ask for a dated certificate.", "If your next assignment is overseas, ask whether you also need SERE 100.2 on JKO."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r525_28.pdf", "urlLabel": "AR 525-28, para 4-3"}, "rAnnual": {"badge": "Check the rule", "tone": "maybe", "title": "For the Army, the commander decides", "summary": "AR 525-28 (2010) still says every year. Army Directive 2018-07-5 dropped that for all personnel, and the 2025 AR 350-1 codes the training as commander's responsibility or pre-deployment.", "steps": ["Ask training staff whether this is a unit order or an old checklist.", "If the commander has ordered it, take it: the choice belongs to the commander.", "Other services set their own rules."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN44161-AR_350-1-001-WEB-2.pdf", "urlLabel": "AR 350-1 (June 2025), Appendix C"}, "rRucker": {"badge": "Level C", "tone": "no", "title": "Army SERE School, Fort Rucker, Alabama", "summary": "Aviation officers must finish it, or a similar Level C course, before flight school. The Army described it in 2019 as 21 consecutive days.", "steps": ["Your unit or branch requests the seat.", "Get the current reporting packet from the school: medical paperwork is checked early.", "Already finished another Level C course? Bring the certificate and ask for credit."], "url": "https://www.army.mil/article/218841/contract_support_critical_to_survival_training", "urlLabel": "U.S. Army, March 19, 2019"}, "rMackall": {"badge": "Level C", "tone": "no", "title": "Army special operations course, Camp Mackall, North Carolina", "summary": "The FY 2019 catalog lists 15 training days and limits seats to Army special operations forces.", "steps": ["Interim secret clearance, with a security manager's memo dated within 30 days.", "Physical from the last two years, with EKG and urinalysis.", "Deployment medical records and the commander's drown-proofing letter.", "Check ATRRS for dates and changes since 2019."], "url": "https://media-cdn.dvidshub.net/pubs/pdf_46560.pdf", "urlLabel": "USAJFKSWCS Course Catalog, FY 2019"}, "rFairchild": {"badge": "Resident course", "tone": "no", "title": "336th Training Group, Fairchild Air Force Base, Washington", "summary": "In 2020 the Air Force split its 26-day course into tracks of 5, 12 and 19 training days. Your major command picks the track by risk of capture.", "steps": ["Ask your command which track your aircraft and crew position fall under.", "Use the reporting instructions on your orders: these figures are from 2020."], "url": "https://www.airandspaceforces.com/air-force-formalizes-new-approach-to-sere-training/", "urlLabel": "Air & Space Forces Magazine, August 5, 2020"}, "rOther": {"badge": "Level C", "tone": "no", "title": "Level C, at the school your service assigns", "summary": "DoD's minimum list covers combat aircrews, special operations forces, Force Reconnaissance and military attachés, at least once in a career.", "steps": ["Ask your training office for the school and the class date.", "Follow the location on your orders. The Navy sites in public articles date from 2000."], "url": "https://media-cdn.dvidshub.net/pubs/pdf_46560.pdf", "urlLabel": "DoDI 1300.21 wording in the USAJFKSWCS catalog"}, "rCivHigh": {"badge": "Ask for Level C", "tone": "maybe", "title": "Your component decides whether you attend a resident school", "summary": "The minimum Level C list names military jobs only, so a civilian needs a designation and an approved seat.", "steps": ["Get the high-risk designation in writing.", "Ask your personnel recovery or training office which school takes civilians.", "Finish SERE 100.2 now, since travel clearance may ask for it anyway."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r525_28.pdf", "urlLabel": "AR 525-28, para 4-3"}, "rNone": {"badge": "Not needed now", "tone": "yes", "title": "The public rules used here do not ask you for it today", "summary": "The requirement follows a trip, a deployment, a contract or a high-risk job, not DoD employment itself.", "steps": ["Check again when official travel comes up.", "Read the destination's entry requirements before you book."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rCtrDeploy": {"badge": "Contract requirement", "tone": "yes", "title": "Take the training your contract names", "summary": "The deployment clause makes isolated personnel training mandatory when the contract specifies it, under DoDI 1300.23.", "steps": ["Read the statement of work for the course name and the deadline.", "Finish it before deployment processing and carry the certificate.", "No CAC yet? Ask the contracting officer's representative to sponsor a JKO account."], "url": "https://www.law.cornell.edu/cfr/text/48/252.225-7040", "urlLabel": "DFARS 252.225-7040(e)(1)(vi)"}, "rCtrAsk": {"badge": "Ask in writing", "tone": "maybe", "title": "The contract should say, so ask", "summary": "Personnel recovery is a deployment-processing topic, and required training is supposed to be written into the contract.", "steps": ["Email the contracting officer's representative and ask which SERE course applies.", "Check the destination's entry requirements too: they apply separately."], "url": "https://www.law.cornell.edu/cfr/text/32/158.5", "urlLabel": "32 CFR 158.5"}, "rValid": {"badge": "Probably valid", "tone": "yes", "title": "Your certificate fits every window in the 2017 table", "summary": "The shortest SERE window listed was 24 months, for CENTCOM and some AFRICOM travel.", "steps": ["Check that it will still be valid on the day you travel.", "Pack a copy with your ISOPREP and Antiterrorism Level I dates."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rBetween": {"badge": "Depends where", "tone": "maybe", "title": "Valid for some commands, expired for others", "summary": "The 2017 table gave 36 months for EUCOM, PACOM and SOUTHCOM, 24 for CENTCOM, and 24 or 36 for AFRICOM.", "steps": ["Look up your country in the Foreign Clearance Guide.", "If the answer is unclear, retake it: the course takes about three hours."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rExpired": {"badge": "Level A online", "tone": "no", "title": "Retake SERE 100.2", "summary": "No theater in the 2017 table accepted a certificate older than 36 months.", "steps": ["Set aside about three hours: it has to be done in one sitting.", "Search JKO for SERE 100.2 (listed in 2017 as A-US1329).", "Save the new certificate before you log out."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rCac": {"badge": "Level A online", "tone": "yes", "title": "Take SERE 100.2 on JKO with your CAC", "summary": "This is the quickest route, because the CAC signs you in without a separate password.", "steps": ["Search the course catalog for SERE 100.2 (listed in 2017 as A-US1329).", "Set aside about three hours in one sitting.", "Send the certificate to whoever handles your country clearance."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rGov": {"badge": "Level A online", "tone": "yes", "title": "Register on JKO with your government email", "summary": "The 2017 guide describes a separate sign-up route for .mil and .gov addresses without a CAC.", "steps": ["Create the account several days before the deadline.", "Search the course catalog for SERE 100.2.", "Set aside about three hours in one sitting."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rSponsor": {"badge": "Level A online", "tone": "maybe", "title": "You need a government sponsor first", "summary": "Without a CAC or government email, a sponsor has to confirm by email that you need the account. The 2017 guide allowed about a day for the help desk to create it.", "steps": ["Ask the office that invited you to act as sponsor.", "Start a week early, then take SERE 100.2 in one sitting."], "url": "https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4", "urlLabel": "NPS country clearance guide (2017)"}, "rJoin": {"badge": "After you join", "tone": "maybe", "title": "The training comes with the job", "summary": "You do not take SERE before you enlist or commission. Level A is part of initial training, and a high-risk job adds a resident school later.", "steps": ["Ask the recruiter whether the job you want includes a SERE school.", "Combat aircrew, special operations and Force Reconnaissance jobs are on the DoD minimum list."], "url": "https://media-cdn.dvidshub.net/pubs/pdf_46560.pdf", "urlLabel": "DoDI 1300.21 wording in the USAJFKSWCS catalog"}, "rPublic": {"badge": "Not open", "tone": "no", "title": "Military SERE courses are not open to the public", "summary": "Resident schools take students through military channels, and JKO accounts need a CAC, a government email or a sponsor.", "steps": ["Choose a civilian wilderness first aid or survival class instead.", "Going abroad? Read the State Department advisory for the country first."], "url": "https://media-cdn.dvidshub.net/pubs/pdf_46560.pdf", "urlLabel": "USAJFKSWCS Course Catalog, FY 2019"}}, "footnote": "Compiled from AR 525-28, AR 350-1 (June 2025), DFARS 252.225-7040, 32 CFR 158.5, the FY 2019 Army special operations catalog and a 2017 Naval Postgraduate School travel table. Entry rules change by country: the Foreign Clearance Guide and your orders decide."}
  caption: "Built from Army regulations, the DFARS deployment clause, 32 CFR Part 158, a 2017 country clearance table and published course listings. It covers requirements and logistics only."
faq:
  - q: "How long is SERE 100.2 good for?"
    a: "It depends on your destination. A 2017 Naval Postgraduate School table listed 24 months for CENTCOM, 24 or 36 months for AFRICOM, and 36 months for EUCOM, PACOM and SOUTHCOM. The Foreign Clearance Guide holds the current rule for each country, so check it before you rely on an older certificate."
  - q: "Can civilians take SERE training?"
    a: "DoD civilians and contractors can take SERE 100.2 online when a trip or contract requires it. Members of the public cannot enroll: JKO accounts need a CAC, a government email or a government sponsor, and the resident schools fill seats through military channels. Private survival classes exist, but they are not military SERE training."
  - q: "Is SERE training required every year?"
    a: "Not automatically in the Army. AR 525-28 from 2010 says yearly, but a 2018 Army directive ended the requirement for all personnel, and the June 2025 AR 350-1 lists it as commander's responsibility or pre-deployment. Commanders can still order it. Theater entry rules use their own windows, usually 24 or 36 months."
  - q: "Does Level C replace SERE 100.2?"
    a: "Under AR 525-28, Level C fulfills the Level A and Level B requirements for the year you complete it. A theater may still ask for a dated certificate. If your Level C course was some years ago, ask the office handling your country clearance whether it accepts that certificate or wants SERE 100.2."
  - q: "What is an ISOPREP?"
    a: "An Isolated Personnel Report, DD Form 1833. It holds information used to verify your identity if you go missing or are recovered. AR 525-28 has all Soldiers and Army civilians complete one before travel outside the United States and review it within 90 days of the trip. A completed ISOPREP is classified Confidential."
  - q: "How long is Air Force SERE training?"
    a: "The Air Force course for aircrews was 26 days until 2020. The service then announced three tracks of 5, 12 and 19 training days at the 336th Training Group, Fairchild Air Force Base. Major commands choose the track by how likely a crew is to face capture. Your orders show the current length."
---
## What is SERE training?

**SERE stands for Survival, Evasion, Resistance and Escape. It is U.S. military training that prepares people to stay alive and return with honor if they are cut off from friendly forces or captured.** It supports the Code of Conduct, the six-article standard for service members set by executive order in 1955.

The Army files SERE under personnel recovery, together with the search, the rescue and the medical and mental-health care after a return. So SERE is not only a famous field course. For most people it is an online class before an overseas trip.

This page covers levels, requirements and logistics from public documents. It does not describe resistance methods.

## What are SERE levels A, B and C?

Level A is the basic level, Level B is the intermediate level for people who may work near enemy lines, and Level C is the advanced resident course for people at high risk of capture. Under the Army rule, Level B also satisfies Level A, and Level C satisfies both for the year you complete it.

{{figure:diagram}}

| Level | Who it is for | How it is taught | What it covers for you |
|---|---|---|---|
| A | Everyone in initial military training; many overseas travelers | Entry training, or SERE 100.2 online | Level A only |
| B | People who operate, or could operate, near enemy lines | In the unit, from a training support package | Levels A and B |
| C | High risk of capture: combat aircrews, special operations forces, military attachés | Resident school with a field phase | Levels A, B and C for that year |

The Level C jobs come from DoDI 1300.21, as quoted in the Army's special operations course catalog. They are a minimum: each service can add jobs.

## Who has to take SERE training?

Your job, your destination and your commander decide. New service members get Level A in initial training. Jobs with a high risk of capture require Level C at least once in a career. Everyone else usually meets SERE when a theater or a contract asks for it.

The Army's yearly rule is where guides disagree:

| Document | Date | What it says about Level A |
|---|---|---|
| AR 525-28 | March 2010, still active | All Soldiers, in initial training and every year |
| Army Directive 2018-07-5 | May 2018 | No longer required for all personnel; commanders decide |
| AR 350-1, Appendix C | June 2025 | Commander's responsibility or pre-deployment |

The newer documents point the same way: there is no automatic yearly class for every Soldier, but your commander can still order one. If your unit tracks it, take it.

## How do you take SERE 100.2 on JKO?

SERE 100.2 is the online Level A course on Joint Knowledge Online (JKO). It takes about three hours and has to be finished in one sitting, according to the Naval Postgraduate School's travel guide. In that guide's 2017 instructions the course number is A-US1329.

1. Sign in to JKO with a CAC. Without one, register with a .mil or .gov email, or ask a government sponsor to vouch for you.
2. Search the course catalog for "SERE 100.2" and enroll.
3. Finish in one session and save the certificate.
4. Send it to the person who handles your country clearance.

How long the certificate counts depends on where you go. The 2017 table listed these windows for U.S. citizens:

| Destination command | SERE certificate | ISOPREP renewal | Antiterrorism Level I |
|---|---|---|---|
| AFRICOM | 24 or 36 months | 6 or 12 months | 12 months |
| CENTCOM | 24 months | 6 months | 12 months |
| EUCOM | 36 months | 12 months | 12 months |
| PACOM (now INDOPACOM) | 36 months | 12 months | 12 months |
| SOUTHCOM | 36 months | 6 months | 12 months |

Treat these as planning figures. The current rule for each country is in the DoD Foreign Clearance Guide. The same trip often calls for [an individual antiterrorism plan](/study-guides/dod-security-training/individual-antiterrorism-plan) as well.

## Do civilians and contractors need SERE training?

Yes, when official travel, a deployment or a contract requires it. That normally means SERE 100.2, not a resident school. The 2017 travel guide listed it for all U.S. citizens on official trips to every command, including DoD civilians and contractors.

- **DoD civilians:** the Army also has civilians complete an ISOPREP before leaving the country and review it within 90 days of travel.
- **Contractors who deploy with the force:** the DFARS clause requires isolated personnel training when the contract specifies it. DoD's personnel recovery program covers them whatever their citizenship.
- **Everyone else:** no public sign-up exists. JKO needs a CAC, a government email or a sponsor.

An ISOPREP is the report (DD Form 1833) used to confirm who you are if you go missing. Once filled in, it is classified Confidential, so never send a completed one by ordinary email.

Training covers what to do; your bag covers the first day of a disrupted trip. Pack water, medication, copies of documents and a light in one bag that stays with you.

{{product:go-bag}}

A small first aid kit belongs in the same bag, because treating a minor injury yourself keeps you moving.

{{product:first-aid-kit}}

## Where are the SERE schools, and how long is Level C?

Level C is taught at a few military schools, and the published Army courses take about three weeks. The Air Force also runs shorter tracks for lower-risk crews. The figures below come from public documents of different ages, so confirm yours on your orders.

| School | Who goes | Published length | As of |
|---|---|---|---|
| Army SERE School, Fort Rucker, Alabama | Aviation officers before flight school, other high-risk jobs | 21 consecutive days | 2019 |
| Army special operations course, Camp Mackall, North Carolina | Army special operations forces | 15 days in the catalog, spread over three weeks | FY 2019 |
| Air Force 336th Training Group, Fairchild AFB, Washington | Aircrews, by risk | 5, 12 or 19 training days; 26 before 2020 | 2020 |
| Navy schools | Navy and Marine Corps students | No public figure found | n/a |

**SERE training in the Air Force** changed most. In 2020 the service replaced one 26-day course with three tracks. Fighter and bomber pilots were expected in the longest, mobility crews in the middle one and flight attendants in the shortest. Each major command decides for its crews. The 2020 report does not say which tracks count as Level C, so ask your training office if a theater wants that level.

Registration runs through your unit, not a website. The Camp Mackall listing shows the kind of paperwork to expect: a security manager's memo no older than 30 days, a physical from the last two years with an EKG, deployment medical records and a commander's letter.

## What do SERE 100.2 course questions cover?

The Level A questions come from the Code of Conduct and basic isolation guidance: staying prepared, avoiding capture, behavior in captivity and cooperating with a rescue. StudyDex explains the most-searched ones on separate pages, each with the reasoning and a public source:

- [What to do when capture is imminent](/study-guides/fema-ics-nims/actions-to-take-when-capture-is-imminent-include)
- [What to include in a proof-of-life message](/study-guides/government-civics/when-providing-proof-of-life-what-information-should-you-include)
- [What a disguise is meant to achieve](/study-guides/government-civics/what-are-the-goals-of-using-a-disguise)
- [What to avoid during a hostage rescue](/study-guides/government-civics/what-should-you-not-do-during-a-hostage-rescue-attempt)

Use them to understand the reasoning before or after the course. The certificate only comes from finishing it yourself. Related courses are on the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [AR 525-28, Personnel Recovery (March 5, 2010)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r525_28.pdf)
- [AR 350-1, Army Training and Leader Development (June 1, 2025)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN44161-AR_350-1-001-WEB-2.pdf)
- [Army Directive 2018-07-5, paragraph 3b (May 9, 2018)](https://www.army.mil/e2/downloads/rv7/leaders/ad_2018_07_5_prioritizing_efforts_readiness_and_lethality_update_5.pdf) and the [Army's summary of it (October 26, 2018)](https://www.army.mil/article/207160/army_secretary_releases_reduction_requirement_memos_to_improve_readiness)
- [Naval Postgraduate School, country clearance guide for travelers (June 2017)](https://nps.edu/documents/103449429/105536267/TRAVELER%20PAGE%5B1875%5D.pdf/26863383-1248-48a0-bac1-2f6f22bdcaf4)
- [USAJFKSWCS Course Catalog, FY 2019, quoting DoDI 1300.21](https://media-cdn.dvidshub.net/pubs/pdf_46560.pdf)
- [Special Warfare magazine, Summer 2000, on DoDD 1300.7 and the three levels](https://media-cdn.dvidshub.net/pubs/pdf_8127.pdf)
- [U.S. Army, SERE School at Fort Rucker (March 19, 2019)](https://www.army.mil/article/218841/contract_support_critical_to_survival_training)
- [Air & Space Forces Magazine, new approach to SERE training (August 5, 2020)](https://www.airandspaceforces.com/air-force-formalizes-new-approach-to-sere-training/)
- [DFARS 252.225-7040, contractors deployed outside the United States](https://www.law.cornell.edu/cfr/text/48/252.225-7040)
- [32 CFR 158.5, operational contract support procedures](https://www.law.cornell.edu/cfr/text/32/158.5)

Last checked: December 23, 2026.
