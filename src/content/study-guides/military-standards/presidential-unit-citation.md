---
title: "Presidential Unit Citation: What It Is, Who May Wear It, and How Unit Awards Rank"
slug: "presidential-unit-citation"
subject: "military-standards"
volume: 18100
publishAt: "2027-02-17T14:32:00.000Z"
updated: "2027-02-17"
answer: "The Presidential Unit Citation is the highest award a U.S. military unit can receive. It is given for extraordinary heroism in combat, at a level that would earn one person the Distinguished Service Cross or Navy Cross. People who were in the unit during the action wear the ribbon for good; Soldiers who join later may wear it only while assigned."
metaTitle: "Presidential Unit Citation (PUC): Ribbon, Rank, Who Wears It"
metaDescription: "The Presidential Unit Citation is the top unit award for heroism in combat. Check if you may wear it for good, and see how all 18 unit awards rank."
products: ["fireproof-box", "index-cards", "highlighters"]
figures:
  diagram: {alt: "Top: the Army Presidential Unit Citation is solid blue in a gold frame on the right chest, with oak leaf clusters; the Navy and Marine Corps version has blue, gold and red bands in the left rack, with bronze stars. Bottom: Soldier A was in the unit during the cited action and keeps the award, Soldier B joined later and wears it only while assigned, Soldier C left before and never wears it", caption: "The two main ribbon versions and the Army rule for three Soldiers. Sources: DA PAM 670-1, table 22-1, AR 600-8-22 and SECNAV M-1650.1.", width: 1600, height: 900}
  infographic: {alt: "Presidential Unit Citation infographic: first of all unit awards, the personal award that each unit award equals, permanent wear for people who were there against temporary wear for people who joined later, four steps to prove it, the dates 1942, 1957 and 1966, and a note on foreign citations with the same name", caption: "What each unit award equals, who keeps it, and how to prove it.", width: 1200, height: 3580}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from DA PAM 670-1, table 22-1, AR 670-1, paragraph 22-10, AR 600-8-22, chapter 7, SECNAV M-1650.1, chapter 3, DAFMAN 36-2806, chapter 3, and the Coast Guard awards manual."
  props: {"title": "Unit award wear checker", "prompt": "Take one unit award and answer for the dates in its citation, not for today.", "start": "q1", "questions": {"q1": {"question": "Which uniform do you wear?", "options": [{"label": "Army", "next": "qa"}, {"label": "Navy or Marine Corps", "next": "qn"}, {"label": "Air Force or Space Force", "next": "qf"}, {"label": "Coast Guard", "next": "qc"}, {"label": "None, I am a civilian employee", "next": "qv"}]}, "qa": {"question": "Which unit award is it?", "options": [{"label": "Army: Presidential Unit Citation, Valorous, Meritorious or Superior Unit Award", "next": "qa1"}, {"label": "Navy, Marine Corps or Air Force unit award", "next": "qa2"}, {"label": "Joint Meritorious Unit Award, or a Coast Guard unit award", "next": "qa3"}, {"label": "Korean, Philippine or Vietnam unit citation", "next": "qa4"}]}, "qa1": {"question": "Where were you during the cited period?", "options": [{"label": "Assigned to the unit and present, even for part of it", "next": "raperm"}, {"label": "Attached on orders for 30 days in a row, or for the whole period", "next": "raperm"}, {"label": "Attached for a shorter time", "next": "rashort"}, {"label": "I left the unit before it", "next": "rno"}, {"label": "I joined the unit after it", "next": "qa1b"}]}, "qa1b": {"question": "Are you assigned to that unit today?", "options": [{"label": "Yes", "next": "ratemp"}, {"label": "No, I have moved on", "next": "rtempend"}]}, "qa2": {"question": "Were you assigned or attached, and present, during the cited period?", "options": [{"label": "Yes", "next": "raother"}, {"label": "No, I joined later or left before", "next": "raotherno"}]}, "qa3": {"question": "Where were you during the cited period?", "options": [{"label": "Assigned or attached to the cited unit, and present", "next": "rajoint"}, {"label": "I joined later or left before", "next": "raotherno"}]}, "qa4": {"question": "What fits you?", "options": [{"label": "I was with the unit during the cited period", "next": "raforeign"}, {"label": "I serve in Korea with a unit that holds the Korean citation", "next": "rakorea"}, {"label": "I joined the unit later, outside Korea", "next": "raotherno"}]}, "qn": {"question": "Where were you during the award period?", "help": "The approval comes with a list of participating units. Being on that list counts like the decorated unit itself.", "options": [{"label": "Permanently assigned to the decorated or a listed unit, and present", "next": "rnyes"}, {"label": "Temporarily assigned or attached for 30 days or more, or for the whole shorter period", "next": "rnyes"}, {"label": "Reservist with orders to the unit and at least 14 days with it", "next": "rnyes"}, {"label": "There for fewer days than that", "next": "rnco"}, {"label": "A student at the decorated school", "next": "rnstudent"}, {"label": "I joined the unit after the period", "next": "rnno"}]}, "qf": {"question": "How were you with the unit during the award period?", "options": [{"label": "Assigned or attached for at least one day, and I contributed", "next": "rfyes"}, {"label": "Only there on temporary duty", "next": "rftdy"}, {"label": "I joined later", "next": "rfno"}]}, "qc": {"question": "How much of the award period were you present with the unit?", "help": "Leave and temporary duty elsewhere are taken off. Normal liberty is not.", "options": [{"label": "At least 50 percent", "next": "rcyes"}, {"label": "Less, but I helped the unit directly", "next": "rcco"}, {"label": "None, I joined later", "next": "rcno"}]}, "qv": {"question": "Which unit gave you the award?", "options": [{"label": "Army unit with a Superior Unit Award, and I worked there in the cited period", "next": "rvperm"}, {"label": "Army unit with a Superior Unit Award, and I started later", "next": "rvtemp"}, {"label": "Navy or Marine Corps unit, and I took part", "next": "rvnavy"}, {"label": "Air Force or Space Force unit, and I worked there in the award period", "next": "rvaf"}]}}, "results": {"raperm": {"badge": "Permanent", "tone": "yes", "title": "Wear it for the rest of your service", "summary": "You were there, so the emblem stays on your uniform when you change units.", "steps": ["Right chest, gold frame, laurel leaves pointing up.", "Second award of the same kind: one oak leaf cluster, not a second emblem.", "Keep the order and your assignment orders together."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "rashort": {"badge": "Not enough days", "tone": "no", "title": "Attached time was too short", "summary": "Attached Soldiers need the whole cited period or 30 days in a row.", "steps": ["Check whether you were assigned rather than attached. For assigned Soldiers any day of the period is enough."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "ratemp": {"badge": "Temporary", "tone": "maybe", "title": "Wear it while you are assigned there", "summary": "The Army allows this for its own Presidential Unit Citation, Valorous Unit Award, Meritorious Unit Commendation and Superior Unit Award.", "steps": ["Take it off for official photos and for promotion or selection boards.", "Already earned the same award elsewhere? Wear your permanent one instead.", "Remove it when you leave the unit."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "rtempend": {"badge": "Take it off", "tone": "no", "title": "The temporary wear has ended", "summary": "The emblem belonged to your time in the unit. It does not move with you and does not go into your list of awards.", "steps": ["Remove it from the uniform before the next inspection."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "rno": {"badge": "No", "tone": "no", "title": "Your time ended too early", "summary": "Service before the cited period does not count, however long it was.", "steps": ["Compare the exact dates in the order with your transfer orders once more."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "raother": {"badge": "Permanent", "tone": "yes", "title": "Wear it on the right side of the Army uniform", "summary": "Soldiers may wear unit awards of other services. The Army table does not apply its 30-day rule for attached people to Navy and Air Force awards.", "steps": ["Air Force awards take an oak leaf cluster, Navy awards a bronze star.", "The Navy has its own 30-day rule for attached people, so keep the page of the approval that names your unit.", "No frame on the original? Wear it without one."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "raotherno": {"badge": "No", "tone": "no", "title": "No temporary wear for this award", "summary": "Temporary wear exists only for four Army unit awards and, in a narrow case, for the Korean citation. For all others you had to be there.", "steps": ["Look for an Army unit award in the honors of your unit; that one may be allowed."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "rajoint": {"badge": "Permanent", "tone": "yes", "title": "Yes, if the order covers you", "summary": "The table lists permanent wear only. Attached people need the whole period or 30 days in a row for the Joint Meritorious Unit Award.", "steps": ["The joint award has a gold frame and takes an oak leaf cluster. Coast Guard awards take a star.", "The joint award stands fourth in the Army order, after the three Presidential Unit Citations."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf", "urlLabel": "DA PAM 670-1, table 22-1 (PDF)"}, "raforeign": {"badge": "Permanent", "tone": "yes", "title": "Wear it after all U.S. unit awards", "summary": "The citation has to be on the list that the Army accepts, and you need at least one U.S. decoration, service medal or unit award next to it.", "steps": ["One of each citation only, without clusters or stars on the Korean and Philippine ones.", "These emblems are not issued by the Army. You buy them."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 7 (PDF)"}, "rakorea": {"badge": "Temporary", "tone": "maybe", "title": "Temporary wear while you serve in Korea", "summary": "The awards regulation allows it only while assigned to units in Korea. The uniform regulation names the 2d Infantry Division.", "steps": ["Ask your S-1 whether your unit is covered.", "Take it off when you leave Korea."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 7 (PDF)"}, "rnyes": {"badge": "Yes", "tone": "yes", "title": "You meet the eligibility rule", "summary": "You also need to have been physically present and to have taken part. Then the ribbon is yours for good.", "steps": ["Wear it on the left with your other ribbons: Presidential Unit Citation, Joint Meritorious Unit Award, Navy Unit Commendation, Meritorious Unit Commendation.", "Another award of the same kind: a 3/16-inch bronze star. One silver star stands for five.", "Check the entry in your official record."], "url": "https://www.scribd.com/document/640279150/SECNAV-M-1650-1", "urlLabel": "SECNAV M-1650.1, chapter 3 (public copy)"}, "rnco": {"badge": "Only with a statement", "tone": "maybe", "title": "The commanding officer has to certify it", "summary": "Short stays do not qualify unless the commanding officer of the decorated unit confirms a significant contribution.", "steps": ["Ask for the statement in writing and keep it with the citation."], "url": "https://www.scribd.com/document/640279150/SECNAV-M-1650-1", "urlLabel": "SECNAV M-1650.1, chapter 3 (public copy)"}, "rnstudent": {"badge": "No", "tone": "no", "title": "School awards are for the staff", "summary": "Students of a decorated school, college or academy are not eligible. Only the Secretary of the Navy can make an exception.", "steps": ["Time on the staff of the school counts like any other assignment."], "url": "https://www.scribd.com/document/640279150/SECNAV-M-1650-1", "urlLabel": "SECNAV M-1650.1, chapter 3 (public copy)"}, "rnno": {"badge": "No", "tone": "no", "title": "Joining later does not earn the ribbon", "summary": "The Navy and Marine Corps manual lists only people who were present in the award period.", "steps": ["One exception looks similar: Marines of the 5th and 6th Regiments wear the French fourragere while they serve there."], "url": "https://www.scribd.com/document/640279150/SECNAV-M-1650-1", "urlLabel": "SECNAV M-1650.1, chapter 3 (public copy)"}, "rfyes": {"badge": "Yes, with one check", "tone": "yes", "title": "You meet the Air Force rule for most unit awards", "summary": "One day in the award period is enough if you contributed. The Presidential Unit Citation and the Gallant Unit Citation also ask for hostile fire or imminent danger pay in that period, unless the unit commander approves you.", "steps": ["The commander of the unit confirms it on DAF Form 104.", "Order: Presidential Unit Citation, Joint Meritorious Unit Award, Gallant Unit Citation, Meritorious Unit Award, Air and Space Outstanding Unit Award, Air and Space Organizational Excellence Award.", "A further award is shown by an oak leaf cluster."], "url": "https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf", "urlLabel": "DAFMAN 36-2806, chapter 3 (PDF)"}, "rfno": {"badge": "No", "tone": "no", "title": "You had to be there in the award period", "summary": "The Air Force awards manual ties every unit award to service in the award period. It lists no temporary wear for U.S. unit awards.", "steps": ["Look at the next award period of your unit; that one can include you."], "url": "https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf", "urlLabel": "DAFMAN 36-2806, chapter 3 (PDF)"}, "rcyes": {"badge": "Yes", "tone": "yes", "title": "You meet the Coast Guard time rule", "summary": "Half of the award period is the line for Coast Guard unit awards approved since January 31, 1983.", "steps": ["Rule: COMDTINST M1650.25E, chapter 3.", "Your name has to be on the list that goes with the award.", "Behavior that hurt the unit can cost you the ribbon even with enough time."]}, "rcco": {"badge": "Only if named", "tone": "maybe", "title": "The command can still put you on the list", "summary": "Commanding officers may recommend people below 50 percent who helped directly. The awarding authority decides.", "steps": ["Ask your former command for the list of eligible people."]}, "rcno": {"badge": "No", "tone": "no", "title": "You had to be present", "summary": "The Coast Guard manual counts presence during the award period and lists no temporary wear.", "steps": ["Look at the next award period of your unit; that one can include you."]}, "rvperm": {"badge": "Lapel pin", "tone": "yes", "title": "Wear the lapel pin permanently", "summary": "Army civilians get the Superior Unit Award as a pin. Work in the unit during the cited period makes it yours.", "steps": ["Keep the order and a personnel form that shows your dates."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 7 (PDF)"}, "rvtemp": {"badge": "Lapel pin", "tone": "maybe", "title": "Wear the pin while you work there", "summary": "Civilians who started after the cited period may wear the Superior Unit Award pin on a temporary basis.", "steps": ["Take it off when you leave the unit."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 7 (PDF)"}, "rvnavy": {"badge": "Lapel pin", "tone": "yes", "title": "Defense Department civilians can qualify", "summary": "The Navy manual gives eligible civilians a lapel pin instead of a ribbon. Contractors are not eligible.", "steps": ["Your command issues the pin and records it in your personnel file."], "url": "https://www.scribd.com/document/640279150/SECNAV-M-1650-1", "urlLabel": "SECNAV M-1650.1, chapter 3 (public copy)"}, "rftdy": {"badge": "Only with approval", "tone": "maybe", "title": "Temporary duty does not count by itself", "summary": "People on temporary duty share the award only if the authority that approved it says so. For the Presidential Unit Citation and the Gallant Unit Citation the unit commander can approve people who contributed directly.", "steps": ["Was it an expeditionary, contingency or provisional unit? Then one day is enough if you contributed directly.", "Ask the unit for DAF Form 104 with your name on it."], "url": "https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf", "urlLabel": "DAFMAN 36-2806, chapter 3 (PDF)"}, "rvaf": {"badge": "Lapel button", "tone": "yes", "title": "Civilian employees of the unit can qualify", "summary": "The Air Force manual gives civilian employees a lapel button instead of a ribbon. They need at least one day in the award period and a direct contribution.", "steps": ["The unit commander confirms it in a memorandum."], "url": "https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf", "urlLabel": "DAFMAN 36-2806, chapter 3 (PDF)"}}, "footnote": "This is a study tool, not a decision about your record. StudyDex is not a government site. Your S-1, administration section or personnel office decides."}
faq:
  - q: "Is there a Presidential Unit Citation medal?"
    a: "No. The unit receives a streamer or pennant, a certificate and a citation, and its people receive a ribbon or a framed emblem. The Navy manual says plainly that no medal exists for the Presidential Unit Citation, the Navy Unit Commendation or the Meritorious Unit Commendation. Coins or medals with that name are souvenirs."
  - q: "What does an oak leaf cluster on the Presidential Unit Citation mean?"
    a: "One bronze oak leaf cluster means the person has earned the award twice. The Army and Air Force versions count together: a Soldier with one of each wears a single emblem with one cluster. A silver cluster stands for five bronze ones. The Navy and Marine Corps version uses a 3/16-inch bronze star instead."
  - q: "What is the difference between a unit citation and a unit commendation?"
    a: "A citation is mainly for heroism in action, a commendation mainly for excellent service. The names are not a safe guide, though. The Navy Unit Commendation can also reward heroism that falls short of the Presidential Unit Citation, and the Army calls its second combat award the Valorous Unit Award."
  - q: "Can a unit get two awards for the same battle?"
    a: "No. The Army allows one unit decoration for the same act of heroism or the same period of service, and the Navy and Marine Corps manual says the same. A long deployment can still bring two awards when a valor award covers a few days and the service award leaves those days out of its text."
  - q: "Can civilians receive the Presidential Unit Citation?"
    a: "Yes, as part of a cited unit. In July 2026 the oiler USNS Kanawha, which has a crew of civil service mariners, became the first Military Sealift Command ship to receive it. Defense Department civilians who qualify wear a lapel pin instead of a ribbon. Contractors are not eligible under the Navy manual."
  - q: "Can you wear unit awards with miniature medals?"
    a: "Not in the Army. Unit award emblems go with full-sized medals or with service ribbons, but not with the miniature medals of the mess uniform. Marines handle it by side: on the blue dress A coat, large medals go on the left and ribbons that have no medal go on the right."
---
## What is a Presidential Unit Citation?

**It is a valor award for a whole unit, given in the name of the President for extraordinary heroism against an armed enemy.** The Army text sets four limits. The bravery must reach the level of a Distinguished Service Cross. The unit must stand out from others in the same campaign. The action normally lasts no more than five days. A unit larger than a battalion qualifies only on rare occasions. This is paragraph 7-11 of AR 600-8-22, dated May 11, 2026 and in force since June 11, 2026; it replaced the edition of July 30, 2025.

| Question | Army | Navy and Marine Corps |
|---|---|---|
| Actions since | December 7, 1941 | October 16, 1941 |
| Same level as | Distinguished Service Cross | Navy Cross |
| Who approves it | Secretary of the Army, for the President | Secretary of the Navy |
| Second award | Oak leaf cluster | 3/16-inch bronze star |
| What the unit shows | Streamer | Pennant or streamer |

The rules come from Executive Order 10694 of January 10, 1957, which an order of October 3, 2022 extended to the Space Force. The 1957 text replaced a Navy order of February 6, 1942 and a 1943 Army order that had followed the first one of February 26, 1942. The Army called its version the Distinguished Unit Citation until November 3, 1966, so both names on a veteran's papers mean the same award.

## What does the Presidential Unit Citation ribbon look like?

The Army and Air Force version is plain blue in a gold frame. The Navy and Marine Corps version has three level bands, blue on top, then gold and red. The Coast Guard has its own version in orange, white and blue. The Army wears it on the right chest; Marines and Sailors wear it on the left with their other ribbons.

{{figure:diagram}}

The gold frame has laurel leaves, and they point up. On the Army uniform, emblems go in rows of three, from the wearer's right to left. For the ribbons that share the rack with it, use the sorter in the [military ribbons guide](/study-guides/military-standards/military-ribbons).

## Who may wear the Presidential Unit Citation?

Everyone who was with the unit in the cited action wears it permanently. In the Army, Soldiers who are assigned later may wear it too, but they take it off when they leave. The Navy and Marine Corps manual lists no such temporary wear.

| Your situation | Army | Navy and Marine Corps |
|---|---|---|
| Assigned and present in the cited period | Permanent, even for one day of it | Permanent |
| Attached or temporarily assigned | Permanent with the whole period or 30 days in a row | Permanent with 30 days, or the whole period if it was shorter |
| There for fewer days | No | Only if the commanding officer certifies a significant contribution |
| Joined after the action | Temporary, while assigned | No |
| Left before the action | No | No |

The Air Force and Space Force ask for at least one day with the unit in the award period and a direct contribution. For the Presidential Unit Citation they also look for hostile fire or imminent danger pay in that period, unless the unit commander approves you. Their awards manual lists no temporary wear for U.S. unit awards.

In the Army, temporary emblems stay off official photos and away from promotion boards. A Soldier who already earned the same award with another unit wears the permanent one instead.

## How do the unit awards rank?

The Presidential Unit Citation is first in every service. After it, each service puts the joint award next and then its own awards. The Army prints one order that mixes the awards of all services, because Soldiers often serve beside other branches. This is that list, with the wear rule for people who joined later and the sign for a second award:

| Army order | Unit award | Joined later? | Second award |
|---|---|---|---|
| 1 | Presidential Unit Citation (Army, Air Force) | Yes, Army award only | Oak leaf cluster |
| 2 | Presidential Unit Citation (Navy, Marine Corps) | No | Star |
| 3 | Presidential Unit Citation (Coast Guard) | No | Star |
| 4 | Joint Meritorious Unit Award | No | Oak leaf cluster |
| 5 | Valorous Unit Award (Army) | Yes | Oak leaf cluster |
| 6 | Navy Unit Commendation | No | Star |
| 7 | Gallant Unit Citation (Air Force) | No | Oak leaf cluster |
| 8 | Coast Guard Unit Commendation | No | Star |
| 9 | Meritorious Unit Commendation (Army) | Yes | Oak leaf cluster |
| 10 | Meritorious Unit Commendation (Navy) | No | Star |
| 11 | Meritorious Unit Award (Air Force) | No | Oak leaf cluster |
| 12 | Coast Guard Meritorious Unit Commendation | No | Star |
| 13 | Army Superior Unit Award | Yes | Oak leaf cluster |
| 14 | Air and Space Outstanding Unit Award (Air Force) | No | Oak leaf cluster |
| 15 | Coast Guard Meritorious Team Commendation | No | Star |
| 16 | Navy "E" Ribbon | No | Another E |
| 17 | Air and Space Organizational Excellence Award (Air Force) | No | Oak leaf cluster |
| 18 | Coast Guard "E" Ribbon | No | Another E |

Four lines out of 18 allow temporary wear, and all four are Army awards. For a board, learn the Army and joint lines first: 1, 4, 5, 9 and 13. One card per award, with the level on the back, is enough:

{{product:index-cards}}

## What is the Army Superior Unit Award?

It is the Army's peacetime unit award, created on April 8, 1985. It rewards a difficult mission under extraordinary circumstances in an area where wartime awards are not authorized. The period is normally no longer than 24 months, and the unit is normally a battalion or smaller. The ribbon is red with a green center and thin yellow lines, in a gold frame.

Two details are easy to miss. Humanitarian missions of up to 30 days can earn it. Army civilians in the unit receive a lapel pin: permanent if they worked there in the cited period, temporary if they started later.

## Valorous Unit Award or Meritorious Unit Commendation: what is the difference?

The Valorous Unit Award is for heroism in combat, one step below the Presidential Unit Citation. The Meritorious Unit Commendation is for at least six months in a row of outstanding service during military operations. The Navy has a commendation with the same name but other rules.

| Award | For what | Level of one person's award | Actions since |
|---|---|---|---|
| Valorous Unit Award | Heroism, normally up to five days | Silver Star | August 3, 1963 |
| Navy Unit Commendation | Heroism, or service in support of operations | Silver Star or Legion of Merit | December 7, 1941 |
| Meritorious Unit Commendation (Army) | Six months of service near the fight, not from a U.S. base | Legion of Merit | January 1, 1944 |
| Meritorious Unit Commendation (Navy) | Valor or service, in combat or not | Bronze Star or Meritorious Service Medal | July 17, 1967 |

The Joint Meritorious Unit Award stands apart. The Secretary of Defense gives it to joint commands and task forces, so people of all services can hold it. Often quoted as a "joint unit citation", it is worn right after the Presidential Unit Citations. A combat unit award says nothing about one Soldier's own contact with the enemy; that is what the [Combat Action Badge](/study-guides/military-standards/combat-action-badge) is for.

## Is the Korean Presidential Unit Citation the same award?

No. The Republic of Korea, the Philippines and the former South Vietnam gave their own presidential unit citations to U.S. units. They are foreign awards and go after all U.S. unit awards. The Korean and Philippine ones are worn once, without clusters or stars.

The Army is strict here: you need at least one U.S. award beside them, and you had to be with the unit in the cited period. The one opening is Korea, where Soldiers may wear the Korean citation while assigned to units there; the uniform regulation names the 2d Infantry Division.

## Which units received it most recently?

The award was rare for years, and 2026 changed that. We found these in news reports. It is not a full list:

| Unit | Cited for | Presented or announced |
|---|---|---|
| Gerald R. Ford Carrier Strike Group | Operation Epic Fury, February 28 to May 1, 2026 | May 16, 2026 |
| 66th and 58th Rescue Squadrons | Withdrawal from Afghanistan, 2021 | May 2026 |
| USNS Kanawha | Supplying the Ford group | July 17, 2026 |
| Company D (Ranger), 151st Infantry, Indiana National Guard | Operation Toan Thang, Vietnam, July 3 to 14, 1969 | August 29, 2026 |
| USNS William McLean | Supplying the Ford group | September 2, 2026 |
| Abraham Lincoln Carrier Strike Group | Middle East deployment, 2026 | October 7, 2026 |
| 509th and 131st Bomb Wings | Operation Midnight Hammer, June 2025 | November 20, 2026 |
| USNS Henry J. Kaiser | Support of Operation Epic Fury | December 15, 2026 |

The Indiana company waited more than 50 years, which shows that old actions can still be recognized.

## How do you prove a Presidential Unit Citation?

With two papers: the order that names the unit and dates, and your own orders that put you there. The certificate and the original citation stay with the unit. Army unit awards are confirmed in Army General Orders, which are public on the Army Publishing Directorate site. Navy commands may place a copy of the citation in each service record, but they do not have to.

Families often find only a photo with a blue framed ribbon. For a veteran, look for the entry on the DD Form 214 first; the [military discharge guide](/study-guides/military-standards/types-of-military-discharge) explains what else that form decides. Store the order, the transfer orders and the discharge form together, because a later correction needs all three:

{{product:fireproof-box}}

More rank, uniform and award rules are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [AR 600-8-22, Military Awards, May 11, 2026: chapter 7 and paragraphs 9-21 to 9-24](<https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf>)
- [DA PAM 670-1, January 26, 2021: paragraphs 22-5 and 22-10, table 22-1](<https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf>)
- [Executive Order 10694, January 10, 1957](<https://www.archives.gov/federal-register/codification/executive-order/10694.html>), and [Executive Order 9075, February 26, 1942](https://www.presidency.ucsb.edu/documents/executive-order-9075-authorizing-and-directing-the-secretary-war-issue-citations-the-name)
- [SECNAV M-1650.1, Navy and Marine Corps Awards Manual, August 16, 2019: chapter 3](<https://www.scribd.com/document/640279150/SECNAV-M-1650-1>). The Navy site blocks automated reading, so we read this public copy.
- [Executive Order 14085, October 3, 2022: Space Force added](https://www.federalregister.gov/documents/2022/10/06/2022-21911/expanding-eligibility-for-certain-military-decorations-and-awards)
- [DAFMAN 36-2806, Military Awards, October 27, 2022, change 3 of August 13, 2025: paragraphs 3.7, A9.1 to A9.5 and A12.3.2](<https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf>)
- MCO 1020.34H, Marine Corps Uniform Regulations, May 1, 2018: paragraphs 5301 and 5302
- Coast Guard Medals and Awards Manual, COMDTINST M1650.25E, August 15, 2016: chapter 3
- 2026 awards: [Task & Purpose, Ford strike group](https://taskandpurpose.com/news/ford-carrier-group-presidential-unit-citation/), [Military Times, Lincoln strike group](https://www.militarytimes.com/news/your-navy/2026/10/08/uss-abraham-lincoln-strike-group-receives-presidential-unit-citation/), [National Guard Association, Indiana Rangers](https://www.ngaus.org/magazine/history-has-caught), and Stars and Stripes on the [bomb wings](https://www.stripes.com/branches/air_force/2026-11-22/131st-bomb-wing-presidential-unit-citation-23543361.html), [Kanawha](https://www.stripes.com/branches/navy/2026-07-17/usns-kanawha-presidential-unit-citation-22293470.html), [William McLean](https://www.stripes.com/branches/navy/2026-09-03/usns-william-mclean-presidential-unit-citation-22742202.html) and [Henry J. Kaiser](https://www.stripes.com/branches/navy/2026-12-16/henry-j-kaiser-presidential-unit-citation-23778028.html)

Last checked: January 1, 2027.
