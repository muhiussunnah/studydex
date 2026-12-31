---
title: "Purple Heart Award: Who Qualifies, What Does Not Count and How to Get a Missing One"
slug: "purple-heart-award"
subject: "military-standards"
volume: 12100
publishAt: "2027-03-07T12:38:00.000Z"
updated: "2027-03-07"
answer: "The Purple Heart is awarded to members of the US Armed Forces who are wounded, killed or die of wounds caused by an enemy or hostile act, certain terrorist attacks or friendly fire in combat. The wound must have been serious enough to need treatment by a medical officer, and the treatment must be in the record. Nobody is recommended for it: whoever meets the criteria is entitled to it."
metaTitle: "Purple Heart Award: Who Qualifies and What Does Not Count"
metaDescription: "The Purple Heart goes to service members wounded or killed by hostile action. The three criteria, injuries that do not count, benefits and a missing award."
products: ["fireproof-box", "highlighters", "index-cards"]
figures:
  diagram: {alt: "Purple Heart criteria diagram: a hostile cause, treatment by a medical officer and an official medical record are all needed; examples listed as qualifying include bullet, shrapnel and IED wounds and a concussion with loss of consciousness, while heat stroke, post-traumatic stress, hearing loss and accidents are listed as not qualifying", caption: "The three factors and examples from both lists. Source: AR 600-8-22, May 11, 2026, paragraphs 2-7 and C-3.", width: 1600, height: 900}
  infographic: {alt: "Purple Heart infographic: no deadline to ask; since when each cause counts, from April 5, 1917 to September 11, 2001; the documents for an Army request; the 48-hour concussion rule; federal benefits such as VA priority group 3 and the Post-9/11 GI Bill; no monthly payment and no complete list of recipients", caption: "Dates, documents, the concussion rule and the benefits, from AR 600-8-22, the CFR, VA.gov and CRS.", width: 1200, height: 3774}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from paragraphs 2-7 and C-3 of AR 600-8-22 (May 11, 2026), 10 USC 1129 and 1129a, and the records board rules of each service."
  props: {"title": "Purple Heart criteria check", "prompt": "Answer for one wound. The tool shows the first criterion that is missing, or where to send the request.", "start": "q1", "questions": {"q1": {"question": "What caused the wound?", "options": [{"label": "An enemy, an opposing armed force or a hostile foreign force", "next": "q2"}, {"label": "A mine, trap, crash or fall that enemy action caused", "next": "q2"}, {"label": "Friendly weapon fire while I was in the fight", "next": "q2"}, {"label": "An international terrorist attack, or an attack by a foreign terrorist organization aimed at me as a service member", "next": "q2"}, {"label": "I was wounded during capture or as a prisoner of war", "next": "q2"}, {"label": "An accident, my own negligence or training, with no enemy action", "next": "rcause"}]}, "q2": {"question": "What kind of injury was it?", "options": [{"label": "A wound to the body: penetrating wound, fracture, burn, perforated eardrum", "next": "q3"}, {"label": "Concussion or mild traumatic brain injury", "next": "qtbi"}, {"label": "Post-traumatic stress, hearing loss or tinnitus, with no other wound", "next": "rlist"}, {"label": "Strain, sprain, heat injury, trench foot, first-degree burn or a disease", "next": "rlist"}]}, "qtbi": {"question": "What did the medical record say about the concussion?", "options": [{"label": "Loss of consciousness", "next": "q3"}, {"label": "A medical officer kept me off full duty for more than 48 hours because of symptoms", "next": "q3"}, {"label": "Only a standard rest period, light duty or pain medicine", "next": "rtbi"}, {"label": "Nothing was written down at the time", "next": "rrec"}]}, "q3": {"question": "Who treated it, and is that in your record?", "options": [{"label": "A medical officer (a physician with officer rank), and it is recorded", "next": "qs"}, {"label": "A civilian doctor, physician assistant, nurse practitioner or Special Forces medic, and a medical officer wrote that it would have needed a medical officer", "next": "qs"}, {"label": "A combat medic or corpsman only, or I was only examined", "next": "rtreat"}, {"label": "I was treated, but I cannot find the record", "next": "rrec"}]}, "qs": {"question": "Which record does it belong to?", "options": [{"label": "Army, still serving", "next": "sarmy"}, {"label": "Army, veteran or retiree", "next": "svet"}, {"label": "Navy or Marine Corps", "next": "snavy"}, {"label": "Air Force or Space Force", "next": "saf"}, {"label": "Coast Guard", "next": "scg"}]}}, "results": {"rcause": {"badge": "Cause missing", "tone": "no", "title": "The wound has to come from hostile action", "summary": "Paragraph C-3c lists accidents not related to enemy action and self-inflicted wounds as not qualifying. Willful misconduct also rules it out.", "steps": ["If enemy fire caused the crash or fall, go back and choose that answer: paragraph C-3d says the decision goes in your favor.", "An injury in the line of duty can still count for VA disability."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph C-3 (PDF)"}, "rlist": {"badge": "On the exclusion list", "tone": "no", "title": "This injury is listed as not qualifying", "summary": "Paragraph C-3c names post-traumatic stress, hearing loss and tinnitus, heat stroke, trench foot, first-degree burns, disease not caused by the enemy, and soft tissue injuries.", "steps": ["Check whether the same event also left a wound that did need a medical officer.", "VA disability follows other rules and can cover these conditions."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph C-3c (PDF)"}, "rtbi": {"badge": "Treatment missing", "tone": "no", "title": "A routine rest period does not meet the concussion rule", "summary": "Paragraph C-3g says mandated rest, light duty or common pain medicine without lasting symptoms is not qualifying treatment.", "steps": ["Look for a later referral to a neurologist or for rehabilitation: C-3f lists both as qualifying treatment.", "The Army reconsiders a denied concussion case one time on request."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs C-3f and C-3g (PDF)"}, "rtreat": {"badge": "Treatment missing", "tone": "maybe", "title": "The rule asks for treatment by a medical officer", "summary": "In the Army rule a combat medic (68W) is not a medical officer or a physician extender, so treatment by a medic alone is not enough. Treatment by a civilian doctor, a physician assistant, a nurse practitioner or a Special Forces medic can count when a medical officer writes in your record that the wound would have needed a medical officer.", "steps": ["If one of them also treated you, ask the treating facility or the unit surgeon about that statement.", "Navy and Marine Corps: appendix 2B of their manual can also count a corpsman's treatment when no medical officer could be reached and one confirms the need in writing.", "Keep the medic's notes: they help to prove the wound."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 2-7c (PDF)"}, "rrec": {"badge": "Record missing", "tone": "maybe", "title": "Find the paper before you apply", "summary": "The treatment has to be a matter of official record. The service decides on documents.", "steps": ["Request your service treatment and personnel records from the National Personnel Records Center.", "Look for a casualty report, morning reports and unit logs for that date.", "Collect statements from two people who saw it."], "url": "https://www.archives.gov/personnel-records-center/awards-and-decorations", "urlLabel": "National Archives, military awards and decorations"}, "sarmy": {"badge": "Criteria shown", "tone": "yes", "title": "Send it through your chain of command", "summary": "Your answers cover cause, treatment and record. Paragraph C-3e lists the packet.", "steps": ["DA Form 4187 with endorsements through the first general officer.", "Narrative, two statements, medical document, deployment orders.", "A wound from an earlier deployment goes on to HRC."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph C-3 and table C-1 (PDF)"}, "svet": {"badge": "Criteria shown", "tone": "yes", "title": "Write to Army Human Resources Command", "summary": "Veterans and retirees ask the Awards and Decorations Branch directly.", "steps": ["Mail the packet to AHRC-PDP-A, 1600 Spearhead Division Avenue, Dept 480, Fort Knox, KY 40122-5408.", "After a denial: DD Form 149 to the Army Board for Correction of Military Records."], "url": "https://www.archives.gov/personnel-records-center/awards-and-decorations", "urlLabel": "National Archives, Army awards addresses"}, "snavy": {"badge": "Criteria shown", "tone": "yes", "title": "Navy and Marine Corps route", "summary": "The rule is appendix 2B of SECNAV M-1650.1. The causes match the Army rule, but the examples differ: second and third degree burns and corneal abrasions are named as qualifying.", "steps": ["Serving: start with your unit's awards office.", "Veterans: ask the National Personnel Records Center to verify the award, then use the service's appeal address.", "After a denial: DD Form 149 to the Board for Correction of Naval Records."], "url": "https://www.archives.gov/personnel-records-center/awards-and-decorations", "urlLabel": "National Archives, Navy and Marine Corps addresses"}, "saf": {"badge": "Criteria shown", "tone": "yes", "title": "Air Force and Space Force route", "summary": "The rule is DAFMAN 36-2806.", "steps": ["Serving: start with your unit or personnel office.", "Veterans: ask the National Personnel Records Center; problems go to the Air Force Personnel Center.", "After a denial: DD Form 149 to the Air Force Board for Correction of Military Records."], "url": "https://www.archives.gov/personnel-records-center/awards-and-decorations", "urlLabel": "National Archives, Air Force addresses"}, "scg": {"badge": "Criteria shown", "tone": "yes", "title": "Coast Guard route", "summary": "The Coast Guard handles its own requests; they do not go through St. Louis.", "steps": ["Write to the Coast Guard Personnel Service Center, medals and awards.", "After a denial: DD Form 149 to the Board for Correction of Military Records of the Coast Guard (33 CFR Part 52)."], "url": "https://www.archives.gov/personnel-records-center/awards-and-decorations", "urlLabel": "National Archives, Coast Guard address"}}, "footnote": "Only the service decides who receives a Purple Heart. This check follows the Army's wording; StudyDex is not a government site and keeps nothing you click."}
faq:
  - q: "Do Purple Heart recipients get paid?"
    a: "There is no monthly payment for the medal itself. What it changes is access: VA health care without inpatient or outpatient copays, the Post-9/11 GI Bill after any length of service, and others in the table above. Money can come through related programs. VA compensation depends on your disability rating, and combat-related special compensation for eligible retirees covers disabilities from an injury that earned a Purple Heart."
  - q: "Does PTSD qualify for a Purple Heart?"
    a: "No. AR 600-8-22 lists post-traumatic stress disorder among the conditions that do not justify the award, next to battle fatigue. A traumatic brain injury is a different matter: a concussion from an enemy explosion can qualify with loss of consciousness or more than 48 hours off full duty. PTSD can still be service-connected for VA disability compensation, which has its own rules."
  - q: "Can you receive more than one Purple Heart?"
    a: "Yes, one for each separate event. The Army marks each further award with an oak leaf cluster on the same medal or ribbon. Several wounds from the same instant, missile, force or explosion count as one award, no matter how many parts of the body were hit."
  - q: "Is there an official list of Purple Heart recipients?"
    a: "No complete list exists. The Congressional Research Service says the Defense Department keeps no record of the total and quotes an estimate of 1.8 million since 1932. The National Purple Heart Hall of Honor runs a searchable roll, but enrollment is voluntary. To prove one person's award, ask for the personnel file and the orders."
  - q: "Can a civilian get a Purple Heart?"
    a: "Not for events since May 18, 1998. Section 1131 of Title 10 limits the award to people who were service members when they were wounded or killed. Before that date some US civilians serving with the forces were eligible. The Defense of Freedom Medal is the civilian counterpart, created on October 4, 2001."
  - q: "How do you replace a lost Purple Heart?"
    a: "Ask the National Personnel Records Center in St. Louis, which verifies the award and passes the request to the service. For the Coast Guard, write to its Personnel Service Center. Veterans generally pay nothing. Army veterans who left after October 1, 2002 write to Human Resources Command instead. The rules for family members depend on the service."
---
## Who qualifies for the Purple Heart?

**A service member qualifies when three things are true: a hostile act caused the wound, the wound needed treatment by a medical officer, and the treatment is documented.** The Army states the rule in paragraph 2-7 of AR 600-8-22, dated May 11, 2026 and effective June 11, 2026, which replaced the July 30, 2025 edition. The other services apply the same Defense Department criteria through their own manuals.

The award works differently from other medals. Nobody writes a recommendation and no commander weighs how well you performed. The regulation calls it an entitlement, so the only question is whether the facts meet the criteria. A wound also has a wider meaning than many people expect: an injury to any part of the body from an outside force or agent. A visible lesion is not required.

An older copy of the criteria still circulates as 32 CFR Part 578. The Army removed that part from the Code of Federal Regulations in November 2008, so do not quote it in a request.

## Which causes count, and since when?

The cause must trace back to an enemy, a hostile force, terrorism or friendly fire during a fight. The date matters, because Congress and presidents widened the list step by step.

{{figure:diagram}}

| How the wound happened | Counts for events | Basis |
|---|---|---|
| Action against an enemy, an opposing armed force or a hostile foreign force | After April 5, 1917 | AR 600-8-22, 2-7b(1) to (5) |
| While being captured or held as a prisoner of war | Also before April 25, 1962 | 2-7b(6); Public Law 104-106 |
| Friendly weapon fire while directly engaged in armed conflict | From December 7, 1941 | 2-7b(10); 10 USC 1129 |
| International terrorist attack on the US or a friendly nation | After March 28, 1973 | 2-7b(7) |
| Military operations abroad as part of a peacekeeping force | After March 28, 1973 | 2-7b(8) |
| Attack by a foreign terrorist organization that targeted you as a service member | From September 11, 2001 | 2-7b(9); 10 USC 1129a |

For the last row, 10 USC 1129a sets two tests that must both be met: the attacker was in contact with the organization beforehand, and the organization inspired or motivated the attack. A wound that results from your own willful misconduct never qualifies, friendly fire included.

The link to the enemy can be indirect. If enemy fire brings down an aircraft and you are hurt in the parachute landing, paragraph C-3d says the decision is made in your favor.

## What injuries do not qualify for a Purple Heart?

Injuries without an enemy cause and injuries that did not need a medical officer do not qualify. The regulation prints two lists of examples. This table sorts them by the reason:

| Does not justify the award | Why | What can change the answer |
|---|---|---|
| Vehicle, aircraft or other accident | No enemy cause | Enemy fire caused the accident |
| Cuts, scrapes and bruises | Usually need no medical officer | Severe enough to need a medical officer. A bruise must also come from the direct impact of an enemy weapon |
| First-degree burns, sprains and strains | On the exclusion list | Nothing in the Army list |
| Heat stroke, trench foot, frostbite | Caused by climate, not by the enemy | Severe frostbite with a hospital stay, December 7, 1941 to August 22, 1951 |
| Post-traumatic stress, battle fatigue | On the exclusion list | Nothing in the Army list |
| Hearing loss and tinnitus | On the exclusion list | A perforated eardrum from enemy action is on the qualifying list |
| Self-inflicted wounds | No enemy cause | In the heat of battle, without gross negligence |

**Concussion and mild traumatic brain injury** have their own rule. The injury counts when an enemy-generated explosion led to loss of consciousness, or when a medical officer found you not fit for full duty for more than 48 hours because of lasting symptoms. A rest period that the unit orders after every blast does not count, and neither does pain medicine without lasting symptoms.

Being under fire without a wound is a different award. The [Combat Action Badge guide](/study-guides/military-standards/combat-action-badge) covers that test, and neither award brings the other automatically.

## Who approves the Purple Heart?

In a theater with delegated wartime authority, the commanding general of a separate unit can approve it and may delegate that to field commanders in brigadier general positions. Commanders of regional medical commands can approve it for the casualties they receive. The Secretary of the Army decides every case that rests on terrorism. Soldiers who did not get the award in theater go to the Awards and Decorations Branch at Human Resources Command (HRC).

A serving Soldier with a wound from an earlier deployment routes the request through the current chain of command. The first general officer in that chain can disapprove it.

## How do you get a missing Purple Heart added to your record?

Send the request to your service with proof of the event, the wound and the treatment. No time limit applies. The step after a denial has one: a records board expects DD Form 149 within three years of the day you discovered the error, although every board can excuse a late filing in the interest of justice.

| Service | Where a veteran starts | Next step after a denial |
|---|---|---|
| Army | HRC, AHRC-PDP-A, 1600 Spearhead Division Avenue, Dept 480, Fort Knox, KY 40122-5408 | Army Board for Correction of Military Records (32 CFR 581.3) |
| Navy and Marine Corps | National Personnel Records Center, 1 Archives Drive, St. Louis, MO 63138 | Board for Correction of Naval Records (32 CFR 723.3) |
| Air Force and Space Force | National Personnel Records Center, same address | Air Force Board for Correction of Military Records (10 USC 1552) |
| Coast Guard | Personnel Service Center, 4200 Wilson Blvd, Suite 900, Stop 7200, Arlington, VA 20598-7200 | Board for Correction of Military Records of the Coast Guard (33 CFR Part 52) |

The Army packet is a useful checklist for any service: a one-page narrative, statements from at least two people who were present, deployment orders, a casualty report if one exists, the medical document and your DD Form 214. Mark the lines in the medical record that show the cause and the treatment, because the reviewer has to find those two facts:

{{product:highlighters}}

If the DD Form 214 is wrong for other reasons too, read what the [types of military discharge](/study-guides/military-standards/types-of-military-discharge) mean first, since the award is not authorized when later service was not honorable. Send copies and keep the originals, including the orders for the award:

{{product:fireproof-box}}

## What benefits come with a Purple Heart?

Federal rules attach several benefits to the medal. Each has its own application, and most ask for the DD Form 214 or the orders as proof.

| Benefit | What the rule gives | Source |
|---|---|---|
| VA health care | Priority group 3, or a better group if you qualify for one | VA.gov |
| Copays | None for VA inpatient and outpatient care | 38 CFR 17.108(d)(3) |
| Post-9/11 GI Bill | Eligible after any length of service if the award dates from September 11, 2001 or later and the discharge was honorable | VA.gov |
| VA home loan | No funding fee for active-duty members who show the award by closing | VA.gov |
| Arlington National Cemetery | In-ground burial after an honorable discharge | 32 CFR 553.12(a)(5) |
| Commissary, exchange, recreation facilities | Access for recipients | VA.gov; CRS |
| VA claims | Priority handling since April 1, 2019 | CRS report R42704 |

If you also have a disability claim, the medal does not set the percentage. The [military standards guides](/study-guides/military-standards) and the page on [how VA math combines ratings](/study-guides/veterans-benefits/va-math-calculator) explain the numbers. An accredited representative of a veterans service organization helps with VA claims for free.

{{figure:infographic}}

## Sources

- [AR 600-8-22, Military Awards, May 11, 2026, effective June 11, 2026 (PDF)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf): paragraphs 2-7 and C-3, tables 3-5 and C-1
- [10 USC 1129, members killed or wounded by friendly fire](https://www.law.cornell.edu/uscode/text/10/1129) and [10 USC 1129a, attacks by foreign terrorist organizations](https://www.law.cornell.edu/uscode/text/10/1129a)
- [CRS report R42704, The Purple Heart: Background and Issues for Congress (October 2, 2024)](https://www.everycrsreport.com/reports/R42704.html), which quotes DoDM 1348.33, Volume 3, Change 5
- [SECNAV M-1650.1, Navy and Marine Corps Awards Manual, August 2019 (PDF)](https://www.manpower.marines.mil/Portals/236/Documents/MM/MMPB/MMPB-31/Navy%20and%20Marine%20Corps%20Awards%20Manual.pdf): appendix 2B
- [Federal Register, removal of 32 CFR Part 578 (November 12, 2008)](https://www.federalregister.gov/documents/2008/11/12/E8-26699/decorations-medals-ribbons-and-similar-devices)
- [National Archives, Military Awards and Decorations: where to write (reviewed August 5, 2026)](https://www.archives.gov/personnel-records-center/awards-and-decorations)
- [32 CFR 581.3](https://www.ecfr.gov/current/title-32/section-581.3), [32 CFR 723.3](https://www.ecfr.gov/current/title-32/section-723.3), [33 CFR Part 52](https://www.ecfr.gov/current/title-33/part-52) and [10 USC 1552](https://www.law.cornell.edu/uscode/text/10/1552), records boards
- [VA, health care priority groups](https://www.va.gov/health-care/eligibility/priority-groups/), [Post-9/11 GI Bill](https://www.va.gov/education/about-gi-bill-benefits/post-9-11/), [home loan funding fee](https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/) and [commissary and exchange privileges](https://www.va.gov/resources/commissary-and-exchange-privileges-for-veterans/)
- [38 CFR 17.108, copayments](https://www.ecfr.gov/current/title-38/section-17.108) and [32 CFR 553.12, Arlington eligibility](https://www.ecfr.gov/current/title-32/section-553.12)
- [10 USC 1413a, combat-related special compensation](https://www.law.cornell.edu/uscode/text/10/1413a)
- [National Purple Heart Hall of Honor, questions](https://www.thepurpleheart.com/questions/)

Last checked: January 1, 2027.
