---
title: "TCCC: What Tactical Combat Casualty Care Means, MARCH, the Four Tiers and the Card"
slug: "tccc"
subject: "dod-security-training"
volume: 8100
answer: "TCCC stands for Tactical Combat Casualty Care, the U.S. military's standard for treating trauma before a casualty reaches a hospital. It has three phases (Care Under Fire/Threat, Tactical Field Care and Tactical Evacuation Care), works through injuries in MARCH order, and is taught in four tiers set by your role. The current guidelines are dated May 1, 2026."
updated: "2027-01-16"
publishAt: "2027-01-16T19:37:00.000Z"
metaTitle: "TCCC Meaning: 3 Phases, MARCH, 4 Tiers and the DD 1380"
metaDescription: "TCCC is Tactical Combat Casualty Care: three phases, the MARCH order and four training tiers. See which tier you need, how long it takes and how often."
products: ["tourniquet", "first-aid-kit", "index-cards"]
figures:
  diagram: {alt: "Diagram of the three TCCC phases: Care Under Fire/Threat, where the only treatment is a hasty tourniquet; Tactical Field Care, where the full MARCH PAWS sequence is worked; and Tactical Evacuation Care, where the casualty is reassessed and handed over. A table matches MARCH and PAWS letters to sections 3 to 19 of the May 1, 2026 guidelines", caption: "The three phases, and where each MARCH PAWS letter sits in the May 1, 2026 guidelines. Letter-to-section matching by StudyDex. Sources: TCCC Guidelines (2026) and the JTS course plans.", width: 1600, height: 900}
  infographic: {alt: "Infographic on the four TCCC training tiers: who each tier is for and how long it takes, how often the DoD minimum and the Army standard ask you to certify again, the five skills in the Tier 1 course, what goes on the front and back of the DD Form 1380 card, and the two-hour limit for tourniquet conversion", caption: "The four tiers, recertification, the Tier 1 skills and the TCCC card. Compiled by StudyDex from the JTS course plans, Army tier standards, DoDI 1322.24 and the May 1, 2026 guidelines.", width: 1200, height: 3968}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from DoDI 1322.24 as quoted in the Army's tiered training standards, the Joint Trauma System course plans, and the NAEMT and Stop the Bleed course pages."
  props: {"title": "Which TCCC tier do I need?", "prompt": "Answer for the job you hold now, not the one you want next.", "start": "q1", "questions": {"q1": {"question": "Which of these are you?", "options": [{"label": "Service member in a non-medical job", "next": "q2"}, {"label": "Medic, corpsman, provider or other military medical role", "next": "q3"}, {"label": "DoD civilian or contractor going overseas", "next": "r_civ"}, {"label": "Civilian: EMS, police, security or general public", "next": "q4"}]}, "q2": {"question": "Has your unit picked you as a combat lifesaver?", "help": "The Army wants at least one certified combat lifesaver in every squad, crew or equivalent deployable unit.", "options": [{"label": "Yes", "next": "r_cls"}, {"label": "No, but I deploy within 12 months", "next": "r_asm_dep"}, {"label": "No, and no deployment is planned", "next": "r_asm"}]}, "q3": {"question": "Which medical role is closest to yours?", "options": [{"label": "Combat medic, corpsman or pararescue", "next": "r_cmc"}, {"label": "Combat paramedic, or physician, PA or nurse at Role 1 or Role 2", "next": "r_cpp"}]}, "q4": {"question": "What do you respond to?", "options": [{"label": "I am an EMS clinician on tactical calls", "next": "r_tecc"}, {"label": "I am police, security or another non-EMS responder", "next": "r_leo"}, {"label": "I want to help in an emergency near me", "next": "r_stb"}]}}, "results": {"r_asm": {"badge": "Tier 1", "tone": "yes", "title": "TCCC All Service Members (ASM)", "summary": "The entry course, planned for people with no medical training. It takes 6 to 8 hours and teaches five skills: tourniquet, wound packing, pressure bandage, opening an airway and a rapid casualty assessment.", "steps": ["Check your record first. The Army reviews its initial-entry lessons so that new Soldiers can meet the ASM requirement in training.", "Ask your training NCO how often your service repeats it. DoD leaves that to each service; the Army says every 12 months for active duty and every two years for the Reserve and Guard.", "Preview the videos on Deployed Medicine, then do the hands-on class."], "url": "https://deployedmedicine.com/", "urlLabel": "Deployed Medicine (free, run by the Defense Health Agency)"}, "r_asm_dep": {"badge": "Tier 1, before you go", "tone": "maybe", "title": "TCCC ASM, current before deployment", "summary": "DoD requires certification before deployment. The Army standard is stricter on timing: certified within the 12 months before you leave.", "steps": ["Compare your certificate date with your departure date.", "If it is older than 12 months, ask for a certification class. A refresher alone does not certify you.", "Ask whether your unit also needs a combat lifesaver. That course replaces Tier 1 for you."], "url": "https://books.allogy.com/web/tenant/8/books/244b627e-8b56-4021-802e-d6f5a50a99d0", "urlLabel": "Army standards for TCCC tiered training"}, "r_cls": {"badge": "Tier 2", "tone": "yes", "title": "TCCC Combat Lifesaver (CLS)", "summary": "For non-medical troops who back up the medic. Plan on 40 hours over five days; the Army standard says not to condense it.", "steps": ["Block the full five days.", "Keep the certificate. In the Army an O-5 or above signs it and a copy goes to your S-1.", "Recertify at least every three years under the DoD rule. The Army asks for every 12 months."], "url": "https://books.allogy.com/web/tenant/8/books/244b627e-8b56-4021-802e-d6f5a50a99d0", "urlLabel": "Army standards for TCCC tiered training"}, "r_cmc": {"badge": "Tier 3", "tone": "yes", "title": "TCCC Combat Medic/Corpsman (CMC)", "summary": "The joint course plan sets about 64 hours and roughly 83 skills. It follows the longer MARCH PAWS sequence instead of plain MARCH.", "steps": ["Expect 8 to 10 days for a full certification course.", "Recertify at least every three years under the DoD rule, and within 12 months of deployment. Army medics recertify every 24 months.", "The older TCCC-MP course from NAEMT has been replaced by CMC."], "url": "https://learning-media.allogy.com/api/v1/pdf/9b93c6c8-b8fc-4424-888d-4c8ed93c3ae0/contents", "urlLabel": "JTS course plan for TCCC CMC (PDF)"}, "r_cpp": {"badge": "Tier 4", "tone": "yes", "title": "TCCC Combat Paramedic/Provider (CPP)", "summary": "The top tier, for people expected to give the most advanced care before a hospital. The Army assigns it to nationally registered paramedic medics, critical care flight paramedics and credentialed Role 1 and Role 2 providers.", "steps": ["Plan for 8 to 10 days.", "Army providers recertify every 36 months, Army medics in this tier every 24.", "A combat trauma course your service ran earlier does not automatically count. The Army says BCT3 and its tactical combat medicine course do not."], "url": "https://books.allogy.com/web/tenant/8/books/244b627e-8b56-4021-802e-d6f5a50a99d0", "urlLabel": "Army standards for TCCC tiered training"}, "r_civ": {"badge": "Check your orders", "tone": "maybe", "title": "Your orders or contract decide", "summary": "The tiers are written for service members. The Army standard has DoD expeditionary civilians who join a unit finish medical readiness training with it in the 12 months before departure. It does not set a rule for contractors.", "steps": ["Civilian employee: ask the gaining unit which tier it books for you.", "Contractor: look for a medical training clause in the contract or the theater entry requirements.", "Nothing listed? A Stop the Bleed class still teaches the bleeding skills."], "url": "https://books.allogy.com/web/tenant/8/books/244b627e-8b56-4021-802e-d6f5a50a99d0", "urlLabel": "Army standards for TCCC tiered training"}, "r_tecc": {"badge": "Not TCCC: TECC", "tone": "no", "title": "Tactical Emergency Casualty Care (TECC)", "summary": "TECC adapts the military lessons to civilian scenes. NAEMT's course is for EMS clinicians and carries 16 hours of continuing education credit.", "steps": ["Ask your agency which TECC provider it recognizes.", "Follow your medical director's protocols on calls; a course does not widen your scope of practice."], "url": "https://www.naemt.org/education/tecc", "urlLabel": "NAEMT TECC course"}, "r_leo": {"badge": "Not TCCC: TECC-LEO", "tone": "no", "title": "TECC for Law Enforcement Officers (TECC-LEO)", "summary": "An 8-hour NAEMT course for police and other first responders who are not EMS, built from the longer TECC provider course.", "steps": ["Check with your training officer whether it earns state training credit.", "Need less time? Stop the Bleed covers the three bleeding skills in about 90 minutes."], "url": "https://naemt.org/education/tecc/tecc-courses", "urlLabel": "NAEMT TECC courses"}, "r_stb": {"badge": "Not TCCC: Stop the Bleed", "tone": "no", "title": "Stop the Bleed", "summary": "The American College of Surgeons course teaches direct pressure, wound packing and tourniquets. Most classes run no longer than 90 minutes and most are free. There is no minimum age.", "steps": ["Find a class near you, or watch the lecture online first.", "Finish the skills part in person. You need it for the certificate.", "Add a CPR class; Stop the Bleed covers bleeding only."], "url": "https://www.stopthebleed.org/about/faq/", "urlLabel": "Stop the Bleed FAQ"}}, "footnote": "Hours come from the JTS course plans, the Army standard and NAEMT, which differ slightly. Your service, command and medical department decide what you must complete. This tool does not certify anyone."}
faq:
  - q: "What does TCCC stand for?"
    a: "TCCC stands for Tactical Combat Casualty Care, often said as \"T-triple-C\" or shortened to TC3. It is the U.S. military's set of trauma guidelines for care before a hospital. A group called the Committee on Tactical Combat Casualty Care (CoTCCC) writes them, and the Joint Trauma System runs the courses."
  - q: "What does MARCH stand for in TCCC?"
    a: "MARCH stands for massive bleeding, airway, respiration, circulation and hypothermia. It is the order in which you look for and treat problems. The course for medics adds head injury to the H and continues with PAWS: pain, antibiotics, wounds and splinting. The basic course for all service members stops at MARCH."
  - q: "Can civilians take TCCC?"
    a: "The course materials are public and free on Deployed Medicine, so anyone can study them. The certification courses are aimed at service members. Civilian responders normally take Tactical Emergency Casualty Care instead, and members of the public take Stop the Bleed, which most hosts teach free in 90 minutes or less."
  - q: "How long does a TCCC certification last?"
    a: "For Tiers 2, 3 and 4, DoD wants recertification at least every three years and within 12 months of a deployment. Tier 1 timing is left to each service. The Army is stricter: every year for combat lifesavers and active-duty Tier 1, and every two years for medics. Ask your unit."
  - q: "Is TCCC the same as combat lifesaver (CLS)?"
    a: "No. Combat lifesaver is one level inside TCCC. It is Tier 2, a 40-hour course for non-medical troops who help the medic. TCCC is the whole system, from the 6-to-8-hour basic course for everyone to the course for combat paramedics and providers."
  - q: "What is the difference between DD Form 1380 and a 9-line?"
    a: "The 9-line is a radio request that gets a vehicle or aircraft to you. DD Form 1380 is the card that travels with the patient and records injuries, vital signs, tourniquet times and treatment. You send the 9-line first and keep filling in the card until handover."
---
## What is TCCC?

**TCCC is Tactical Combat Casualty Care: the U.S. military's evidence-based rules for treating trauma on the battlefield, before a hospital.** It tells you what to treat, in what order, and what to leave alone while people are still shooting at you. That last part is what separates it from ordinary first aid.

Three names come up in every class. The Committee on Tactical Combat Casualty Care (CoTCCC) writes the guidelines. The Joint Trauma System, part of the Defense Health Agency, owns the courses. Deployed Medicine is the free website and app where the materials live. The rule that makes the training mandatory is DoDI 1322.24, Medical Readiness Training, dated March 16, 2018, with Change 1 of February 15, 2022.

The newest guidelines found for this page are dated **May 1, 2026**. If your handout shows an earlier date, check it before a test.

This page is for awareness. It does not replace hands-on training, and it leaves out drugs and doses on purpose. For a real emergency at home, call 911.

## What are the three phases of TCCC?

The three phases are Care Under Fire/Threat, Tactical Field Care and Tactical Evacuation Care. The phase depends on the danger around you, not on the injury. The same bleeding leg gets a rushed tourniquet in the first phase and a careful check in the second.

{{figure:diagram}}

| | Care Under Fire/Threat | Tactical Field Care | Tactical Evacuation Care |
|---|---|---|---|
| Situation | The threat is active | Out of direct danger, still in the field | Moving to higher care |
| First job | Return fire and take cover | Set security, then triage | Hand over and reassess |
| Bleeding | Limb tourniquet if feasible | Tourniquet, packing, pressure | Same as field care |
| Airway | Wait | Now | Now, with more options if trained |
| Paperwork | None | Fill in DD Form 1380 | Keep it updated |

The tourniquet detail is a favorite test question, because the right answer changes with the phase:

| Question | Care Under Fire/Threat | Tactical Field Care |
|---|---|---|
| Where does it go? | Clearly above the bleeding; "high and tight" if you cannot see the source | 2 to 3 inches above the bleeding site |
| Over the uniform? | Yes | No, directly on the skin |
| What if it still bleeds? | Move the casualty to cover | Add a second one side by side |

Knowing [what life-threatening bleeding looks like](/study-guides/first-aid-cpr/life-threatening-bleeding-is-characterized-by-which-of-the-following) comes before all of this. The basic course expects you to stop the bleeding within one minute and have the tourniquet secured within three. That speed takes repetition on a real windlass tourniquet, so having one to practice with helps. Keep the practice one apart from the one you would carry.

{{product:tourniquet}}

## What does MARCH stand for in TCCC?

MARCH stands for **M**assive bleeding, **A**irway, **R**espiration, **C**irculation and **H**ypothermia. You deal with each letter before moving to the next, bleeding first. If you stop to treat something, go back to M and start again.

Two versions are in circulation, and both are official:

| Version | Who learns it | What the letters add |
|---|---|---|
| MARCH | Tier 1, all service members | H is hypothermia only |
| MARCH PAWS | Tier 3, medics and corpsmen; some combat lifesaver classes use it too | H also covers head injury; then pain, antibiotics, wounds, splints |

The guidelines do not print the word MARCH as a heading. They use numbered sections, and the letters line up with them. In the May 2026 edition massive hemorrhage is section 3, airway 4, respiration 5, circulation 6, hypothermia 7 and brain injury 8. PAWS follows as pain relief in 11, antibiotics in 12, wounds in 13 and 14, and splints in 16.

During Care Under Fire only the M applies. Doing the full sequence under fire is on the course plan's own list of common student mistakes.

The letters stick faster on paper than on a screen. Put one letter on each card with its first action on the back, shuffle them and lay them out in order.

{{product:index-cards}}

## Which TCCC tier do you need?

Your role decides. Everyone in uniform needs Tier 1 at minimum, at least one person in each Army squad or crew holds Tier 2, medics and corpsmen hold Tier 3, and combat paramedics and providers hold Tier 4. A higher tier covers the lower ones. The tool at the top gives the next step for each role.

| Tier | Who it is for | Length | DoD minimum | Army standard |
|---|---|---|---|---|
| 1, All Service Members (ASM) | Everyone without a higher tier | 6 to 8 hours (NAEMT lists 7) | Before deployment; each service sets how often | Every 12 months; every 2 years for Reserve and Guard |
| 2, Combat Lifesaver (CLS) | Non-medical troops who back up the medic | 40 hours over 5 days | Every 3 years and within 12 months of deployment | Every 12 months |
| 3, Combat Medic/Corpsman (CMC) | Medics, corpsmen, pararescue | About 64 hours (NAEMT lists 63) | Same as Tier 2 | Every 24 months |
| 4, Combat Paramedic/Provider (CPP) | Combat paramedics, Role 1 and 2 providers | 8 to 10 days | Same as Tier 2 | 24 months for medics, 36 for providers |

The Army column comes from its own tiered training standard, which repeats the DoD minimum and then goes further. That document is undated and gives more than one interval for some courses, so let your unit's training office settle the exact date. The Navy, Air Force and Marine Corps set their own schedules.

A refresher is not a certification. It keeps skills fresh for a year, but it does not reset the clock.

## What is the TCCC card (DD Form 1380)?

The TCCC card is DD Form 1380, a tough, two-sided card that stays attached to the casualty and records what happened and what was done. The DoD forms site lists the current edition as **July 21, 2025**. The June 2014 version still appears in many slides and flashcards.

| Side | What goes on it |
|---|---|
| Front | Name, unit, date and time of injury, allergies, evacuation priority |
| Front | Cause of injury and a body drawing to mark the wounds |
| Front | Type and time of each limb tourniquet |
| Front | Vital signs with times, alertness and pain score |
| Back | Bleeding control, airway, breathing and circulation care |
| Back | Fluids and medicines given, other treatment, notes |
| Back | Name of the first responder |

This list follows the instructions on Deployed Medicine, which describe the earlier layout, so check positions against the card you are issued. Anyone who gives care fills it in, medic or not. Write the tourniquet time on the tourniquet as well as the card, in permanent marker.

The finished card doubles as the MIST report that follows [a 9-line MEDEVAC request](/study-guides/dod-security-training/9-line-medevac). It also carries a name and part of a Social Security number, so never post a photo of a real one.

## What changed in the 2026 TCCC guidelines?

The May 2026 edition says its recent changes include airway care and brain injury care in Tactical Field Care. The change that matters most to non-medics is about tourniquets that stay on for a long time.

- **Reassess every tourniquet** once you are out of direct danger. Some turn out not to be needed.
- **Convert early when it is safe.** The aim is to swap a tourniquet for a dressing in under two hours, if the casualty is not in shock, the wound can be watched and the limb is not amputated.
- **Two-hour limit for Tier 1 and 2.** People trained to ASM or CLS level should not try a conversion after two hours unless a medic, provider or other advanced medical person directs it.

The Army changed its own book as well. ATP 4-02.11, released on March 23, 2026, replaced the old first aid manual, TC 4-02.1, and builds TCCC into it.

## How is TCCC different from TECC and Stop the Bleed?

TCCC is for combat, TECC is for civilian responders, and Stop the Bleed is for anyone. They share the same first priority, which is stopping heavy bleeding, and then split by who is teaching and who is hurt.

| | TCCC | TECC | Stop the Bleed |
|---|---|---|---|
| Made for | Service members | EMS, police and other responders | The public |
| Guidelines from | CoTCCC | C-TECC, a separate committee | American College of Surgeons |
| Time | 6 hours to 10 days, by tier | 16 credit hours; 8 for police | Usually 90 minutes or less |
| Where to find it | Your unit; Deployed Medicine | NAEMT and other providers | stopthebleed.org |

For a car or a house, a general kit handles the cuts and scrapes that TCCC ignores. It will not replace a trauma kit, so check what is inside before you count on it.

{{product:first-aid-kit}}

TCCC often sits on the same pre-deployment list as [SERE training](/study-guides/dod-security-training/sere-training). More courses are explained in the [DoD security training guides](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [TCCC Guidelines, May 1, 2026 (CoTCCC, hosted by Deployed Medicine)](https://learning-media.allogy.com/api/v1/pdf/99629399-ee04-4359-97a1-67ef557f1520/contents)
- [JTS course plan, TCCC All Service Members, TCCC-ASM-17-01 (August 1, 2019)](https://learning-media.allogy.com/api/v1/pdf/36390469-8e27-4aaa-bff6-cb7e2256dd41/contents)
- [JTS course plan, TCCC Combat Medic/Corpsman, TCCC-CMC-09-01 (March 2022)](https://learning-media.allogy.com/api/v1/pdf/9b93c6c8-b8fc-4424-888d-4c8ed93c3ae0/contents)
- [Army Standards for Executing TCCC Tiered Training (Deployed Medicine)](https://books.allogy.com/web/tenant/8/books/244b627e-8b56-4021-802e-d6f5a50a99d0)
- [DoDI 1322.24, Medical Readiness Training (March 16, 2018, Change 1, February 15, 2022)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/132224p.pdf)
- [DoD Forms Management Program, DD Form 1380 (edition July 21, 2025)](https://www.esd.whs.mil/Directives/forms/dd1000_1499/DD1380)
- [Deployed Medicine, Casualty Documentation: DD Form 1380](https://books.allogy.com/web/tenant/8/books/c67663f2-9dd7-4c6c-a2f5-b81173947093)
- [U.S. Army, MEDCoE publishes ATP 4-02.11 (April 1, 2026)](https://www.army.mil/article/291504/medcoe_publishes_atp_4_02_11_casualty_response_tactical_combat_casualty_care_and_first_aid)
- [NAEMT, TCCC courses](https://naemt.org/education/naemt-tccc)
- [NAEMT, TECC](https://www.naemt.org/education/tecc) and [TECC courses, including TECC-LEO](https://naemt.org/education/tecc/tecc-courses)
- [Stop the Bleed, frequently asked questions](https://www.stopthebleed.org/about/faq/)

Last checked: December 25, 2026.
