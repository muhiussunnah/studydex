---
title: "GWOT Service Medal: Who Still Qualifies, and How It Differs From the Expeditionary Medal"
slug: "gwot-service-medal"
subject: "military-standards"
volume: 9900
publishAt: "2027-02-19T12:27:00.000Z"
updated: "2027-02-19"
answer: "The GWOT Service Medal goes to service members who serve directly in a designated counterterrorism operation for at least 30 days. That strict rule began on September 11, 2022; before it, almost everyone with 30 straight days of active duty after training received the medal. The GWOT Expeditionary Medal is a separate award for people deployed abroad."
metaTitle: "GWOT Service Medal: Who Qualifies Now, GWOT-SM vs GWOT-EM"
metaDescription: "The GWOT Service Medal now needs 30 days of direct service in a designated operation. Check your dates and see how it differs from the GWOT-EM."
products: ["fireproof-box", "index-cards", "desk-lamp"]
figures:
  diagram: {alt: "Comparison of two ribbons. GWOT Service Medal: dark blue with two groups of yellow and red; direct work for a designated operation, 30 days, one award only, worn after the Expeditionary Medal. GWOT Expeditionary Medal: light blue with a red center; deployed abroad in an approved area, 30 days in a row or 60 in total, a bronze star for each further operation, worn before the Service Medal", caption: "The two GWOT medals side by side. Stripes simplified. Sources: AR 600-8-22, May 11, 2026, and ALCOAST 484/22.", width: 1600, height: 900}
  infographic: {alt: "GWOT Service Medal infographic: 30 days of direct service since September 11, 2022, the old rule against the new one, four steps to check a claim, which medal fits Afghanistan, Iraq, Syria and other areas, key dates 2003, 2005 and 2022, and a note that New Jersey has its own state medal", caption: "The 2022 change, the right medal for each place, and how to check a claim.", width: 1200, height: 3614}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from AR 600-8-22, paragraphs 2-16 to 2-20, May 11, 2026, and ALCOAST 484/22."
  props: {"title": "GWOT medal checker", "prompt": "Answer for one period of service. Run it again for the next period.", "start": "q1", "questions": {"q1": {"question": "Where did you serve in this period?", "help": "A permanent move with your family counts as a normal station, not as a deployment.", "options": [{"label": "Deployed or on temporary orders abroad", "next": "qarea"}, {"label": "At a normal duty station, in the United States or overseas", "next": "qhome"}, {"label": "Only in basic training, AIT or another entry course", "next": "rtrain"}, {"label": "Abroad only for a school, such as an NCO course", "next": "rschool"}]}, "qarea": {"question": "In which area?", "options": [{"label": "Afghanistan", "next": "qafg"}, {"label": "Iraq", "next": "qirq"}, {"label": "Syria, since June 15, 2014", "next": "qsyr"}, {"label": "Red Sea, Gulf of Aden or Bab el-Mandeb since December 18, 2023", "next": "qdays"}, {"label": "Another country or sea area", "next": "qop"}]}, "qafg": {"question": "When were you in Afghanistan?", "options": [{"label": "September 11, 2001 to April 30, 2005", "next": "rchoice"}, {"label": "May 1, 2005 to August 31, 2021", "next": "racm"}, {"label": "From September 1, 2021", "next": "qdays"}]}, "qirq": {"question": "When were you there?", "options": [{"label": "March 19, 2003 to April 30, 2005", "next": "rchoice"}, {"label": "May 1, 2005 to December 31, 2011", "next": "ricm"}, {"label": "June 15, 2014 to March 30, 2016", "next": "rirc1"}, {"label": "March 31, 2016 to December 31, 2024", "next": "rirc2"}, {"label": "From January 1, 2025", "next": "qdays"}, {"label": "Another date", "next": "rnone"}]}, "qsyr": {"question": "When were you in Syria?", "options": [{"label": "June 15, 2014 to March 30, 2016", "next": "rirc1"}, {"label": "From March 31, 2016", "next": "rirc2"}]}, "qop": {"question": "Was your unit there for a designated counterterrorism operation?", "help": "Your orders name the operation. Examples are Enduring Freedom, Nomad Shadow and the Africa Command counterterrorism order.", "options": [{"label": "Yes, the operation is in my orders", "next": "qdays"}, {"label": "No, or it was an exercise or another mission", "next": "rother"}]}, "qdays": {"question": "How long were you inside the approved area?", "options": [{"label": "At least 30 days in a row, or 60 days in total", "next": "rem"}, {"label": "Less, but I was in combat, wounded or medically evacuated", "next": "rem"}, {"label": "Less than that", "next": "rshort"}]}, "qhome": {"question": "When did this service take place?", "options": [{"label": "September 11, 2001 to September 10, 2022", "next": "qold"}, {"label": "On or after September 11, 2022", "next": "qnew"}]}, "qold": {"question": "Did you have 30 days in a row, or 60 in total, of active duty after initial training?", "options": [{"label": "Yes", "next": "rsmold"}, {"label": "No, but I was in actual combat or wounded", "next": "rsmold"}, {"label": "No", "next": "rshort"}]}, "qnew": {"question": "Did you work full-time and directly for a designated counterterrorism operation for 30 days?", "help": "The days may be spread out. Your organization has to be the one that conducts the operation.", "options": [{"label": "Yes", "next": "rsmnew"}, {"label": "I fought a foreign terrorist or an attacker inspired by one", "next": "rsmnew"}, {"label": "I supported the force in general", "next": "rgeneral"}]}}, "results": {"rsmold": {"badge": "GWOT-SM", "tone": "yes", "title": "The Service Medal fits this period", "summary": "Until September 10, 2022 the rule counted active duty in support of approved operations, at home or overseas.", "steps": ["Check that your record shows it once; there is no second award.", "Veterans: compare it with the awards block of the DD Form 214."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rsmnew": {"badge": "GWOT-SM", "tone": "yes", "title": "The Service Medal can fit, if the operation is designated", "summary": "Since September 11, 2022 it needs direct service in a designated operation for 30 days, or physical combat with a terrorist while on active duty.", "steps": ["Find the operation on the approved list.", "Ask your commander to validate it. In the Army that is the battalion commander."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rgeneral": {"badge": "No GWOT medal", "tone": "no", "title": "General support no longer counts", "summary": "The 2022 change removed the wide support rule. Time at home station without direct work for an operation earns no GWOT medal.", "steps": ["Look at other awards in your unit's program."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rem": {"badge": "GWOT-EM", "tone": "yes", "title": "The Expeditionary Medal is the one to check", "summary": "Deployed service of this length inside an approved area points to the Expeditionary Medal. These days cannot also count for the Service Medal.", "steps": ["Compare the operation and the area with the approved list.", "A further operation adds a bronze star."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "racm": {"badge": "Campaign medal", "tone": "maybe", "title": "Afghanistan Campaign Medal", "summary": "From May 1, 2005 to August 31, 2021 service in Afghanistan counts for the campaign medal, not for the Expeditionary Medal.", "steps": ["Check the 30-day rule and the campaign phases for your stars."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 2 (PDF)"}, "ricm": {"badge": "Campaign medal", "tone": "maybe", "title": "Iraq Campaign Medal", "summary": "From May 1, 2005 to December 31, 2011 service in Iraq counts for the campaign medal, not for the Expeditionary Medal.", "steps": ["Check the 30-day rule and the campaign phases for your stars."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 2 (PDF)"}, "rchoice": {"badge": "One of two", "tone": "maybe", "title": "Expeditionary Medal or campaign medal, your choice", "summary": "For this early period you may keep the Expeditionary Medal or take the Afghanistan or Iraq Campaign Medal instead. The choice is final and covers the whole period.", "steps": ["Look at what your record already shows before you ask for a change."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rirc1": {"badge": "One of two", "tone": "maybe", "title": "Inherent Resolve Campaign Medal, or the Expeditionary Medal you already have", "summary": "Service in this first period could be recognized with the Expeditionary Medal. You may keep it or choose the campaign medal, but not both.", "steps": ["Check which one is in your record."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 2 (PDF)"}, "rirc2": {"badge": "Campaign medal", "tone": "maybe", "title": "Inherent Resolve Campaign Medal", "summary": "This is the medal for Iraq until December 31, 2024 and for Syria until a closing date that is still open. It needs 30 days, in a row or not, inside the country, its waters or its airspace.", "steps": ["Got the Expeditionary Medal for January 1 to August 24, 2023? The Army lets you keep it or ask for the campaign medal.", "Support from Kuwait does not count unless you were in Iraq or Syria for 30 days."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 2 (PDF)"}, "rtrain": {"badge": "Not yet", "tone": "no", "title": "Entry training does not count", "summary": "Trainees are not eligible before they reach their first duty station.", "steps": ["Run the checker again for your first unit."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rschool": {"badge": "No GWOT medal", "tone": "no", "title": "A course abroad does not count", "summary": "The regulation says that travel to an approved area only for professional military education gives no Expeditionary Medal.", "steps": ["Service with a unit in the area before or after the course counts on its own."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rshort": {"badge": "Not yet", "tone": "no", "title": "Not enough days", "summary": "The time rule is not met, and no exception for combat or wounds applies.", "steps": ["Add up separate trips for the same operation; the 60-day total may still be reached."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}, "rother": {"badge": "Another award", "tone": "maybe", "title": "Look at a different service medal", "summary": "Exercises, disaster relief and other missions are not counterterrorism operations. They can lead to the Armed Forces Service Medal, the Humanitarian Service Medal or an overseas ribbon.", "steps": ["Check the name of the operation in your orders."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, chapter 2 (PDF)"}, "rnone": {"badge": "Check the date", "tone": "maybe", "title": "No campaign medal period matches", "summary": "Iraq from January 2012 to June 14, 2014 lies outside both campaign medals. An approved operation in the region may still count for the Expeditionary Medal.", "steps": ["Look for the operation name in your orders and use the option for another country."], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf", "urlLabel": "AR 600-8-22, paragraphs 2-19 and 2-20 (PDF)"}}, "footnote": "This is a study tool, not a decision. It uses the Army wording of May 2026; the other services apply the same Defense Department rules with their own offices. StudyDex is not a government site."}
faq:
  - q: "What does GWOT stand for?"
    a: "GWOT stands for Global War on Terrorism, the name for the military operations that followed the attacks of September 11, 2001. In the awards system it names two medals, the Service Medal (GWOT-SM or GWOTSM) and the Expeditionary Medal (GWOT-EM or GWOTEM). Executive Order 13289 created both on March 12, 2003."
  - q: "Do you still get the GWOT ribbon after basic training?"
    a: "No. Trainees were never eligible before their first duty station, although many units handed the ribbon out soon after arrival. Since September 11, 2022 even that has stopped. A new service member needs 30 days of direct service in a designated counterterrorism operation, or physical combat with a terrorist while on active duty."
  - q: "Can you wear both GWOT medals?"
    a: "Yes, if separate periods earned them. A deployment abroad can earn the Expeditionary Medal and other qualifying service can earn the Service Medal. The same days cannot be used twice. The Expeditionary Medal is worn first and the Service Medal directly after it."
  - q: "Can you get a second GWOT Service Medal?"
    a: "No. One award is the limit for every service member, no matter how many operations or years are involved, and no star is worn for a repeat. The Expeditionary Medal is different: each further named operation adds a 3/16-inch bronze star, and one silver star stands for five bronze ones."
  - q: "Is the New Jersey GWOT medal the same award?"
    a: "No. New Jersey created its own Global War on Terrorism Medal by a law signed on January 4, 2021. It is a state award with a residency rule and an application at the state Department of Military Affairs. It does not replace the federal medals, and it is not in the federal order of precedence."
  - q: "Is the GWOT Service Medal the same as the National Defense Service Medal?"
    a: "No. The National Defense Service Medal is red with a yellow center and was given for honorable service in a national emergency period; the last period closed at the end of 2022. The GWOT Service Medal is dark blue with yellow and red stripes. It still exists, but only for direct service in an operation."
---
## Who gets the GWOT Service Medal now?

**Since September 11, 2022 the medal needs direct service in a designated counterterrorism operation for at least 30 days, in a row or spread out.** That means you deployed on orders for the operation, or you worked for it full-time in an organization that conducts it. The Army prints the rule in paragraph 2-20 of AR 600-8-22, dated May 11, 2026. The Coast Guard announced the same change in ALCOAST 484/22.

| Question | September 11, 2001 to September 10, 2022 | Since September 11, 2022 |
|---|---|---|
| What counts | Active duty that supports approved operations, at home or overseas | Direct service in a designated operation |
| Time | 30 days in a row or 60 in total, after initial training | 30 days, in a row or not |
| No minimum time | Actual combat; killed or wounded | Physical combat with a foreign terrorist or someone inspired by one |
| Typical result | Almost every service member after some weeks at the first unit | Only people who work for the operation |
| Who confirms it in the Army | The commander | The battalion commander or the commander of a separate unit |

The old medal stays valid. If your record shows 30 days of active duty after training before the cut-off, the new rule takes nothing away.

## What is the difference between the GWOT Service and Expeditionary Medal?

The Expeditionary Medal is for people who deploy abroad into an approved area. The Service Medal is for direct work that is not covered by it, for example from a base in the United States. You can hold both, but one period of service can only earn one of them.

{{figure:diagram}}

A permanent move overseas is not a deployment. The Army text names it: people who support the effort from a normal station, at home or abroad, can only look at the Service Medal. A trip into the area for school does not count either.

## Which medal is right for Afghanistan, Iraq or Syria?

For most dates it is the campaign medal, not a GWOT medal. The Expeditionary Medal covered Afghanistan and Iraq only until April 30, 2005. After that, each country had its own campaign medal. These are the periods we compared in the Army regulation and the Navy and Marine Corps awards manual:

| Place | Dates | Medal |
|---|---|---|
| Afghanistan | September 11, 2001 to April 30, 2005 | Choice: Expeditionary Medal or Afghanistan Campaign Medal |
| Afghanistan | May 1, 2005 to August 31, 2021 | Afghanistan Campaign Medal |
| Afghanistan area, Enduring Sentinel | From September 1, 2021 | Expeditionary Medal |
| Iraq | March 19, 2003 to April 30, 2005 | Choice: Expeditionary Medal or Iraq Campaign Medal |
| Iraq | May 1, 2005 to December 31, 2011 | Iraq Campaign Medal |
| Iraq and Syria | June 15, 2014 to March 30, 2016 | Choice: Expeditionary Medal or Inherent Resolve Campaign Medal |
| Iraq | March 31, 2016 to December 31, 2024 | Inherent Resolve Campaign Medal |
| Iraq | From January 1, 2025 | Expeditionary Medal, if the operation and area are approved |
| Syria | From March 31, 2016, no end date yet | Inherent Resolve Campaign Medal |

The choice for the early years is final. One detail is easy to miss: the Inherent Resolve Campaign Medal closed for Iraq on December 31, 2024, almost two years before the U.S. mission there ended on September 30, 2026. Many older pages still show it as open for both countries.

## Which operations count for the GWOT medals?

Only operations on the Defense Department list. The newest list we could find is dated March 18, 2025. It keeps several old names open, and it includes the Red Sea operations against Houthi attacks.

| Operation | Start | End | Service | Expeditionary |
|---|---|---|---|---|
| Noble Eagle | September 11, 2001 | Open | Yes | No |
| Enduring Freedom | September 11, 2001 | Open | Yes | Yes |
| Iraqi Freedom | March 19, 2003 | August 31, 2010 | Yes | Yes |
| Nomad Shadow | November 5, 2007 | Open | No | Yes |
| New Dawn | September 1, 2010 | December 31, 2011 | Yes | Yes |
| Africa Command counterterrorism order | September 6, 2012 | Open | Yes | Yes |
| Inherent Resolve | June 15, 2014 | Open on that list | Yes | Yes |
| Freedom's Sentinel | January 1, 2015 | August 2021 | Yes | Yes |
| Pacific Eagle | October 5, 2017 | Open | Yes | Yes |
| Enduring Sentinel | September 1, 2021 | Open | Yes | Yes |
| Prosperity Guardian | December 18, 2023 | Open | Yes | Yes |
| Poseidon Archer | January 11, 2024 (Expeditionary: January 18) | Open | Yes | Yes |
| Pandora Throttle | May 13, 2024 | Open | Yes | Yes |

Three closed operations are left out: Airport Security, Observant Compass and Odyssey Lightning. The Defense Department site refuses automated reading, so we took the dates from public summaries of the two lists. Open the linked lists before you rely on a date.

## Where does the GWOT ribbon go on a rack?

It goes after the Expeditionary Medal and before the Korea Defense Service Medal, in every service. The Service ribbon is dark blue with a yellow and red group on each side. The Expeditionary ribbon is light blue with a red center. Both look the same from left and right, so they cannot be put on backward.

Unit awards are a different group with their own side of the Army coat; the [Presidential Unit Citation guide](/study-guides/military-standards/presidential-unit-citation) covers them. A fight during the same deployment can also lead to a badge, which the [Combat Action Badge guide](/study-guides/military-standards/combat-action-badge) explains. To sort the whole rack, use the [military ribbons chart](/study-guides/military-standards/military-ribbons).

Studying the order for a board? Put a ribbon on one side of a card and its two neighbors on the other:

{{product:index-cards}}

## How do you get a missing GWOT medal on your record?

Serving members ask the personnel office of the unit, with orders that name the operation and the dates. These medals are approved by an administrative check and are not published in orders. There is no deadline, but the regulation puts the burden of proof on you.

Veterans start with the DD Form 214. If it leaves the medal out, the National Personnel Records Center can check the file. For more recent Army discharges the regulation names the Human Resources Command at Fort Knox instead. The [guide to discharge types](/study-guides/military-standards/types-of-military-discharge) helps with the other blocks of that form. Send copies, never originals, and keep deployment orders where a move or a leak cannot destroy them:

{{product:fireproof-box}}

More guides to ranks, uniforms and service rules are in the [military standards section](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [AR 600-8-22, Military Awards, May 11, 2026: paragraphs 2-10 and 2-16 to 2-21](<https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46390-AR_600-8-22-000-WEB-1.pdf>)
- [ALCOAST 484/22, December 7, 2022: new criteria for the GWOT Service Medal](https://content.govdelivery.com/accounts/USDHSCG/bulletins/33c046a)
- [SECNAV M-1650.1, August 16, 2019: appendix 4A, public copy](https://www.scribd.com/document/640279150/SECNAV-M-1650-1)
- [Defense Department: approved operations for the Service Medal, March 18, 2025](<https://prhome.defense.gov/Portals/52/GWOT-SM%20-%20Approved%20Ops%20-%202025%2003%2018.pdf>) and [for the Expeditionary Medal](<https://prhome.defense.gov/Portals/52/GWOT-EM%20Approved%20Ops%20-%202025%2003%2018.pdf>)
- Wikipedia: summaries of the approved operations for the [Service Medal](https://en.wikipedia.org/wiki/Global_War_on_Terrorism_Service_Medal) and the [Expeditionary Medal](https://en.wikipedia.org/wiki/Global_War_on_Terrorism_Expeditionary_Medal)
- [Military Times, July 29, 2022: no more automatic GWOT service medals](https://www.militarytimes.com/news/2022/07/29/no-more-automatic-gwot-service-medals-dod-says/)
- [Task & Purpose: GWOT medals for the operations against the Houthis](https://taskandpurpose.com/news/global-war-on-terrorism-houthis/)
- [American Legion, September 30, 2026: end of the mission in Iraq](https://www.legion.org/information-center/news/security/2026/september/us-ends-military-mission-in-iraq-closing-another-chapter-in-decades-of-war)
- [New Jersey: state Global War on Terrorism Medal](https://www.nj.gov/dma/community/public-access/awards/gwot.shtml)
- [DAFMAN 36-2806, Military Awards, change 3, August 13, 2025: paragraphs A13.9 to A13.11, the same dates for the Air Force and Space Force](<https://static.e-publishing.af.mil/production/1/af_a1/publication/dafman36-2806/dafman36_2806.pdf>)
- [National Archives: replace military service medals, page reviewed September 22, 2026](https://www.archives.gov/veterans/replace-medals)

Last checked: January 1, 2027.
