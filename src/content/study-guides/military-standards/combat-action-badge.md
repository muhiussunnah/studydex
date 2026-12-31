---
title: "Combat Action Badge (CAB): Who Qualifies, What Counts and How to Apply Late"
slug: "combat-action-badge"
subject: "military-standards"
volume: 110000
publishAt: "2027-02-14T12:51:00.000Z"
updated: "2027-02-14"
answer: "The Combat Action Badge (CAB) is for any Soldier, in any branch or MOS, who was personally present and under hostile fire while performing satisfactorily in a hostile fire or imminent danger pay area on or after September 18, 2001. It does not go to Soldiers in a unit that would qualify them for the infantry or medical combat badge, or for simply serving in a combat zone."
metaTitle: "Combat Action Badge (CAB): Who Qualifies and What Counts"
metaDescription: "The Combat Action Badge goes to any Soldier personally under hostile fire since September 18, 2001. CAB vs CIB vs CMB, late requests and the Master badge."
products: ["fireproof-box", "index-cards", "highlighters"]
figures:
  diagram: {alt: "Combat Action Badge diagram: five conditions that must all be met (present under hostile fire, satisfactory conduct within the rules of engagement, a hostile fire or imminent danger pay area, a unit outside the CIB and CMB rules, and a date from September 18, 2001), and a table comparing the Combat Infantryman Badge, Combat Medical Badge and Combat Action Badge by job, unit and earliest date", caption: "The five conditions for the CAB and how it sits next to the CIB and CMB. Source: AR 600-8-22, May 11, 2026.", width: 1600, height: 900}
  infographic: {alt: "Combat Action Badge infographic: earliest date September 18, 2001; what can qualify and what is not enough; the documents for a missing badge; who approves in five cases; the Master Combat Action Badge needs a CAB plus an ESB, EIB or EFMB; Army badges have no deadline", caption: "What counts, which papers a late request needs, who decides and what the Master version takes, from AR 600-8-22.", width: 1200, height: 3638}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from paragraphs 8-6 to 8-11 and tables 8-2 and H-1 of AR 600-8-22, May 11, 2026."
  props: {"title": "Combat badge finder", "prompt": "Answer for one event. You get the badge that fits and the paragraph that decides it.", "start": "q1", "questions": {"q1": {"question": "What do you want to check?", "options": [{"label": "An event on or after September 18, 2001", "next": "q2"}, {"label": "An event before September 18, 2001", "next": "qold"}, {"label": "I have a combat badge and want to check the Master version", "next": "qm"}]}, "q2": {"question": "Were you personally present and under hostile fire?", "help": "Table H-1 tells witnesses to give the date, the distance in meters and whether you could reasonably have been injured.", "options": [{"label": "Yes, I was there and under fire", "next": "q3"}, {"label": "Something exploded or landed nearby", "next": "qnear"}, {"label": "No, my unit or base was in a combat zone", "next": "rzone"}]}, "qnear": {"question": "Was it close enough that you could reasonably have been injured, and can two people confirm it?", "options": [{"label": "Yes to both", "next": "q3"}, {"label": "It was too far away", "next": "rfar"}, {"label": "Close enough, but I have no statements", "next": "rproof"}]}, "q3": {"question": "Which job and unit were you in at that moment?", "options": [{"label": "Infantry or Special Forces job in an infantry, ranger or Special Forces unit of brigade size or smaller", "next": "rcib"}, {"label": "Medical personnel with a ground combat arms or combat aviation unit of brigade size or smaller", "next": "rcmb"}, {"label": "Any other Army job or unit, including an infantry Soldier on a higher staff", "next": "q4"}, {"label": "Member of another service or a foreign force, assigned to a US Army unit", "next": "q4"}, {"label": "Navy, Marine Corps, Coast Guard, Air Force or Space Force, in my own service's unit", "next": "rother"}]}, "q4": {"question": "Was hostile fire pay or imminent danger pay authorized there, and did you perform satisfactorily within the rules of engagement?", "options": [{"label": "Yes", "next": "rcab"}, {"label": "No, or I am not sure", "next": "rpay"}]}, "qold": {"question": "What was your role in that earlier conflict?", "options": [{"label": "Infantry or Special Forces duty in an infantry-type unit in ground combat", "next": "rcib"}, {"label": "Medical duty with an infantry unit in ground combat", "next": "rcmb"}, {"label": "Any other branch or job", "next": "rold"}]}, "qm": {"question": "Which badges are in your orders?", "options": [{"label": "Combat Action Badge plus an ESB, EIB or EFMB", "next": "rmcab"}, {"label": "Combat Infantryman or Combat Medical Badge plus an ESB, EIB or EFMB", "next": "rmother"}, {"label": "A combat badge but no expert badge", "next": "rnoexp"}]}}, "results": {"rcab": {"badge": "CAB fits", "tone": "yes", "title": "Your answers match the Combat Action Badge", "summary": "Paragraph 8-11 is open to every branch and MOS when these conditions meet. The commander or HRC still decides on the evidence.", "steps": ["Write one page on the event: date, place, distance, what you did.", "Collect two sworn statements from people who were there.", "Attach deployment orders and submit DA Form 4187."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-11 (PDF)"}, "rcib": {"badge": "Look at the CIB", "tone": "maybe", "title": "The Combat Infantryman Badge is the one to check", "summary": "Paragraph 8-9 needs an infantry or Special Forces specialty, such a unit in active ground combat, and personal participation under fire. A Soldier in that kind of unit cannot take the CAB instead.", "steps": ["Check the period in table 8-2.", "For service before the Special Forces dates in paragraph 8-9, read the exceptions first."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-9 (PDF)"}, "rcmb": {"badge": "Look at the CMB", "tone": "maybe", "title": "The Combat Medical Badge is the one to check", "summary": "Paragraph 8-10 covers Army, Navy and Air Force medical personnel of colonel or captain grade and below who did medical duty under fire with a qualifying unit. Special Forces medical sergeants have come under the CIB since June 3, 2005.", "steps": ["Armor and ground cavalry count from January 16, 1991; other ground combat arms and combat aviation from September 2001."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-10 (PDF)"}, "rzone": {"badge": "No CAB", "tone": "no", "title": "Being in the combat zone is not enough", "summary": "Paragraph 8-11b says the badge is not meant for Soldiers who simply serve in a combat zone or imminent danger area. Campaign medals recognize that service.", "steps": ["Check your campaign medal and your unit's awards instead."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-11b (PDF)"}, "rfar": {"badge": "Unlikely", "tone": "no", "title": "Distance usually decides this one", "summary": "Note 2 to table H-1 lets the authority weigh how far you were from the impact and whether you could reasonably have been injured. No fixed number of meters is printed.", "steps": ["If a map or report shows you were closer than you thought, collect it before you apply."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, table H-1 (PDF)"}, "rproof": {"badge": "Proof first", "tone": "maybe", "title": "Find the evidence before you submit", "summary": "Paragraph 8-55j puts the burden of proof on the Soldier, and HRC asks for two sworn statements.", "steps": ["Contact people from your section or convoy.", "Ask for unit reports, logs or a casualty report for that date.", "Write down what each document proves."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-55j (PDF)"}, "rpay": {"badge": "Check first", "tone": "maybe", "title": "The pay area and the rules of engagement are conditions", "summary": "Paragraph 8-11d(2) ties the badge to an area where hostile fire pay or imminent danger pay is authorized.", "steps": ["Look for HFP/IDP on your leave and earnings statement for that month.", "Ask your S-1 or finance office if the area was designated."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-11d (PDF)"}, "rother": {"badge": "Your own service", "tone": "no", "title": "Your service has its own award", "summary": "The CAB reaches other services only when the member is assigned to a US Army unit. The Navy and Marine Corps use the Combat Action Ribbon, the Coast Guard has its own version of that ribbon, and the Air Force and Space Force use the Combat Action Medal.", "steps": ["Navy and Marine Corps: the rule is appendix 2C of SECNAV M-1650.1. It also covers Coast Guard units while they operate under the Navy.", "Air Force, Space Force and Coast Guard: ask your awards office for the current manual."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-11e (PDF)"}, "rold": {"badge": "No CAB", "tone": "no", "title": "The CAB does not reach back before September 18, 2001", "summary": "Paragraph 8-11f rules out earlier conflicts. The CIB and CMB do cover them, for the jobs and periods in paragraphs 8-9, 8-10 and table 8-2.", "steps": ["A veteran who was wounded can still ask about the Purple Heart at any time."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-11f (PDF)"}, "rmcab": {"badge": "Master CAB", "tone": "yes", "title": "You can request the Master Combat Action Badge", "summary": "Paragraph 8-8 asks for the CAB and one expert badge. The badges can come in either order.", "steps": ["Attach both sets of orders to DA Form 4187 or an IPPS-A request.", "A lieutenant colonel in command, or higher, approves it.", "Veterans and retirees write to the HRC Awards and Decorations Branch."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-8 (PDF)"}, "rmother": {"badge": "Master badge", "tone": "yes", "title": "The Master badge follows your combat badge", "summary": "CIB holders get the Master Combat Infantryman Badge and CMB holders the Master Combat Medical Badge. Any of the three expert badges works for either.", "steps": ["Attach both sets of orders.", "A lieutenant colonel in command, or higher, approves it."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 8-6 and 8-7 (PDF)"}, "rnoexp": {"badge": "Not yet", "tone": "no", "title": "The Master version needs an expert badge", "summary": "A combat badge alone does not convert. The Expert Soldier Badge is the route for Soldiers outside the infantry, Special Forces and medical fields.", "steps": ["Ask your unit when the next expert badge test is planned."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraph 8-8b (PDF)"}}, "footnote": "A study aid, not a decision. StudyDex is not a government site; the approval authority decides on the documents."}
faq:
  - q: "Is the Combat Action Badge automatic after a deployment?"
    a: "No. AR 600-8-22 says the award is not automatic, and that serving in a combat zone or receiving battle credit is not sufficient. Someone has to show that you were personally present and under hostile fire, and an approval authority has to sign. Approved combat badges are announced in permanent orders, so if you have no orders, you have no badge yet."
  - q: "Does a Purple Heart mean I also get the CAB?"
    a: "Not by itself. The regulation says the CAB will not be awarded solely on the basis of a Purple Heart. The two awards test different things: the Purple Heart looks at the wound, its cause and the treatment, while the CAB looks at your presence and performance under hostile fire. One event can support both, but each needs its own request and documents."
  - q: "Can an infantryman receive the Combat Action Badge?"
    a: "Sometimes. It depends on the unit, not only the MOS. The regulation gives both examples: an 11B assigned to a corps staff is eligible for the CAB, while an infantryman assigned to an infantry battalion is not, because that unit would qualify the Soldier for the Combat Infantryman Badge."
  - q: "Can you get a second Combat Action Badge?"
    a: "Not today. Only one CAB is allowed per qualifying period, and table 8-2 lists a single period for the CAB: September 18, 2001 to a date still to be determined. Several deployments inside that period do not add up to a second badge. A second one would need a new period in the regulation."
  - q: "Can civilians or other services get the CAB?"
    a: "Department of the Army civilians cannot; table 8-1 marks the badge as not open to them. Members of other US services and foreign military personnel can receive it when they are assigned to a US Army unit and meet the same conditions. Foreign personnel also need their government's consent first."
  - q: "How many promotion points is a Combat Action Badge worth?"
    a: "Thirty points toward sergeant or staff sergeant, the same as the CIB and CMB, inside the cap for awards and badges. The points only count once the badge is in your record, so the orders have to reach your personnel file before the monthly cutoff."
---
## What is the Combat Action Badge, and who qualifies?

**The Combat Action Badge recognizes Soldiers who personally engaged, or were engaged by, the enemy, whatever their branch or job.** The rule in force is paragraph 8-11 of AR 600-8-22, Military Awards, dated May 11, 2026 and effective June 11, 2026. It replaced the July 30, 2025 edition.

The Army Chief of Staff approved the badge on May 2, 2005 as a companion to the older infantry and medical badges, because Soldiers in every kind of unit were ending up in ground combat. Five conditions have to meet in the same event:

| Condition | What the regulation says | Paragraph |
|---|---|---|
| Presence | You were personally present and under hostile fire | 8-11d(2) |
| Conduct | You performed satisfactorily within the rules of engagement | 8-11d(2) |
| Place | Hostile fire pay or imminent danger pay was authorized there | 8-11d(2) |
| Unit | You were not in a unit that would qualify you for the CIB or CMB | 8-11d(3) |
| Date | The event falls on or after September 18, 2001, in an operation listed in table 8-2 | 8-11f |

Branch and MOS do not matter, and neither does the type of unit. In December 2026, for example, Stars and Stripes reported that 16 Soldiers of a quartermaster company at Fort Lee received the badge after a deployment to the Middle East.

## What counts as being engaged by the enemy?

You must have been in the event yourself. Hostile fire at your unit, your base or the next convoy does not carry over to you, and the regulation says battle participation credit alone is not sufficient.

{{figure:diagram}}

There is no printed distance. The note to table H-1 lets the authority weigh how many meters you were from the impact or the small arms fire, and whether you "could have reasonably been injured." That is why statements with a date, a place and a distance do better than statements that only say you were there.

| Situation | Does it support a CAB? | Why |
|---|---|---|
| Your vehicle is hit or fired on while you are in it | Yes, if the other conditions are met | Personally present and under hostile fire |
| An attack lands on your base, far from where you were | Usually no | Proximity and reasonable risk of injury are weighed |
| You were wounded and have a Purple Heart | Not by itself | 8-11c: never awarded solely on that basis |
| You served a full tour in a danger pay area without an attack on you | No | 8-11b: serving in the area is not the purpose of the badge |
| You were flagged when the award came up | Not during the flag | 1-17a: no badge while favorable actions are suspended |

The last row matters after a discharge too: paragraph 1-17d bars a badge for anyone later dismissed, given a punitive discharge or convicted of desertion. The guide to [types of military discharge](/study-guides/military-standards/types-of-military-discharge) explains which ones are punitive.

## CAB vs CIB vs CMB: what is the difference?

The infantry and medical badges depend on your job and your unit. The CAB picks up everyone else. You cannot choose between them: if your unit and job point to the CIB or CMB, the CAB is closed for that event.

| | Combat Infantryman Badge | Combat Medical Badge | Combat Action Badge |
|---|---|---|---|
| Created | October 27, 1943 | March 1, 1945 | May 2, 2005 |
| For | Infantry and Special Forces jobs, colonel and below | Army, Navy and Air Force medical personnel, colonel or captain and below | Any branch or MOS |
| Unit | Infantry, ranger or Special Forces, brigade size or smaller | Infantry units, later also armor, cavalry, other ground combat arms and combat aviation | Any unit outside those two |
| Test | Active part in ground combat under fire | Medical duty while present and under fire | Present and under hostile fire |
| Conflicts | World War II to today | World War II to today | September 18, 2001 to today |
| Paragraph | 8-9 | 8-10 | 8-11 |

Two other awards get mixed up with the CAB. The Combat Action Ribbon belongs to the Navy and Marine Corps under SECNAV M-1650.1, and the Coast Guard has its own version of that ribbon. The Combat Action Medal belongs to the Air Force and Space Force. None of them is an Army badge. If you are sorting a whole rack, the [military ribbons guide](/study-guides/military-standards/military-ribbons) covers ribbons and their order; badges are worn separately.

## Who approves the Combat Action Badge?

In an operation where the Secretary of the Army has delegated wartime award authority, the approval sits at brigade commander level for units of brigade size or smaller. For larger units it is the first general officer in the chain, and a general's own badge goes to the next higher general.

- **Hospital:** commanders of Army medical centers that receive casualties directly from the theater can approve it.
- **No delegated authority:** the request goes through command channels to the Awards and Decorations Branch at Human Resources Command (HRC), Fort Knox.
- **Stability operations:** commanders there have no delegated wartime authority, so paragraph 3-8f sends combat badge requests to HRC, case by case.

## How do you apply for a missing or late CAB?

Submit DA Form 4187 with evidence to your chain of command, or directly to HRC if you are a veteran or retiree. There is no deadline: paragraph 8-55 says Army badges have no statutory or regulatory time limit. There is a high bar, though. Retroactive requests are only considered where evidence of an injustice is presented, and the burden of proof rests with you.

1. **Fill in DA Form 4187.** Mark "Other" in section III, write "Combat Action Badge," and explain the event in section IV.
2. **Write a one-page narrative.** Give the date, the place, your distance and what you did.
3. **Get two sworn statements** from people with direct knowledge.
4. **Attach the records:** deployment orders or roster, your record brief and, for veterans, the DD Form 214.
5. **Send it the right way.** Soldiers go through their unit, and the first general officer in the chain endorses the form or can disapprove it. If you have been home for more than 12 months or have changed commands, the packet continues to HRC. Veterans and retirees mail it to: Commanding General, U.S. Army Human Resources Command (AHRC-PDP-A), 1600 Spearhead Division Avenue, Fort Knox, KY 40122-5408.

Keep the originals of orders, statements and your DD Form 214 at home and send copies. These papers are hard to rebuild twenty years later, so store them where fire and water cannot reach them:

{{product:fireproof-box}}

If HRC says no, the next step is the Army Board for Correction of Military Records, on DD Form 149. Under 32 CFR 581.3 you file within three years of discovering the error, the board can excuse a late filing in the interest of justice, and it decides on the evidence you send. It does not investigate for you.

## What is the Master Combat Action Badge?

It is a separate badge for a Soldier who holds the CAB and one expert badge: the Expert Soldier Badge, the Expert Infantryman Badge or the Expert Field Medical Badge. The Army established it on October 9, 2024 together with the Master Combat Infantryman and Master Combat Medical badges, and it reaches back to September 18, 2001.

You need no new event and no new test. Attach the orders for both badges to a DA Form 4187 or an IPPS-A personnel request; a commander in the grade of lieutenant colonel or above approves it. The name follows the combat badge, so a CAB with an Expert Infantryman Badge still makes a Master Combat Action Badge. Veterans and retirees write to HRC.

Once a badge is approved, check that the permanent orders are in your file. A combat badge is worth 30 points on the [Army promotion points worksheet](/study-guides/military-standards/army-promotion-points), but only when the record shows it. Studying these rules for a board? A card for each badge, with the date and the unit rule on the back, is a quick way to keep the three apart:

{{product:index-cards}}

More rules and calculators are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [AR 600-8-22, Military Awards, May 11, 2026, effective June 11, 2026 (PDF)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf): paragraphs 1-14, 1-17, 3-8, 8-4 to 8-11 and 8-55, tables 8-1, 8-2 and H-1
- [Army Publishing Directorate, record for AR 600-8-22 (status and date)](https://armypubs.army.mil/ProductMaps/PubForm/Details.aspx?PUB_ID=1032924)
- [U.S. Army, Contracting Soldiers receive Master Combat Badge (2025)](https://www.army.mil/article/284481/contracting_soldiers_receive_master_combat_badge)
- [SECNAV M-1650.1, Navy and Marine Corps Awards Manual, August 2019 (PDF)](https://www.manpower.marines.mil/Portals/236/Documents/MM/MMPB/MMPB-31/Navy%20and%20Marine%20Corps%20Awards%20Manual.pdf): appendix 2C, Combat Action Ribbon
- [32 CFR 581.3, Army Board for Correction of Military Records](https://www.ecfr.gov/current/title-32/section-581.3)
- [Warrior Care, Retroactive Army CAB Process (January 19, 2011, background only)](https://warriorcare.dodlive.mil/News/Article-Display/Article/2608059/)
- [Stars and Stripes, report on Soldiers receiving combat awards (December 17, 2026)](https://www.stripes.com/theaters/middle_east/2026-12-17/army-combat-awards-iran-war-23787146.html)

Last checked: January 1, 2027.
