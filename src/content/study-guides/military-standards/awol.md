---
title: "AWOL Meaning: What It Stands For, Article 86 Punishments and When It Becomes Desertion"
slug: "awol"
subject: "military-standards"
volume: 1900
publishAt: "2027-03-31T22:00:00.000Z"
updated: "2027-03-31"
answer: "AWOL stands for absent without leave. In the military it means being away from your unit or place of duty without permission, an offense under Article 86 of the UCMJ. The maximum runs from one month of confinement for up to three days away to a dishonorable discharge and 18 months for more than 30 days ended by apprehension."
metaTitle: "AWOL Meaning, Article 86 Punishment and the 30-Day Line"
metaDescription: "AWOL stands for absent without leave. See the Article 86 limits by days away, when it is desertion, what it costs in pay and VA benefits, and who helps."
products: ["index-cards", "fireproof-box", "highlighters", "privacy-screen"]
figures:
  diagram: {alt: "Bar chart of the most confinement for AWOL under Article 86: 1 month for up to 3 days away, 3 months for leaving a guard or watch, 6 months for more than 3 and up to 30 days, 12 months for more than 30 days, and 18 months for more than 30 days ended by apprehension.", caption: "Maximum confinement for one Article 86 offense. Source: Manual for Courts-Martial (2024), Part IV, paragraph 10.d.", width: 1600, height: 900}
  infographic: {alt: "Infographic on AWOL: what the letters mean, the Army reporting clock from 3 hours to 30 days, unauthorized absence compared with desertion, the maximum confinement for each offense and three costs outside the courtroom, which are lost pay, extra service time and the VA 180-day bar.", caption: "The clock, the limits and the costs outside court. Based on Army Directive 2025-20, the Manual for Courts-Martial and federal law.", width: 1200, height: 3506}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Manual for Courts-Martial (2024 edition), Part IV, paragraph 10, 10 U.S.C. 972, 37 U.S.C. 503, 38 U.S.C. 5303 and Army Regulation 630-10."
  props: {"title": "AWOL consequence calculator", "prompt": "Enter how long the absence lasted and how it ended. The tool shows the Article 86 maximum, the 30-day line, the lost pay and the VA line.", "unitSwitch": false, "inputs": [{"id": "days", "label": "Full days away", "min": 0, "max": 3650, "default": 4}, {"id": "hours", "label": "Extra hours on top", "min": 0, "max": 23, "default": 4}, {"id": "duty", "label": "What the member left", "options": [{"label": "Unit or normal place of duty", "value": "unit"}, {"label": "Guard, watch or duty section", "value": "guard"}, {"label": "Guard, watch or duty section, meaning to abandon it", "value": "abandon"}, {"label": "A field exercise or maneuver, to avoid it", "value": "field"}], "default": "unit"}, {"id": "how", "label": "How it ended", "options": [{"label": "Came back or surrendered", "value": "back"}, {"label": "Was apprehended", "value": "caught"}, {"label": "Still away", "value": "away"}], "default": "back"}, {"id": "pay", "label": "Monthly basic pay, in dollars", "min": 1000, "max": 20000, "optional": true}], "tables": {"dutymax": {"columns": ["months", "level"], "rows": ["unit 0 0", "guard 3 0", "abandon 6 1", "field 6 1"]}}, "checks": [{"when": "days * 24 + hours == 0", "text": "Enter at least one hour. An absence is counted from the moment the member is missing without authority."}], "results": [{"id": "counted", "label": "Days that count at a court-martial", "formula": "max(1, ceil((days * 24 + hours) / 24))", "decimals": 0, "note": "Every started block of 24 hours counts as a full day.", "bands": [{"upTo": 3, "badge": "Up to 3 days", "tone": "maybe"}, {"upTo": 30, "badge": "More than 3 days", "tone": "maybe"}, {"badge": "More than 30 days", "tone": "no"}]}, {"id": "base", "label": "Base", "formula": "if(counted <= 3, 1, if(counted <= 30, 6, if(how == \"caught\", 18, 12)))", "decimals": 0, "hidden": true}, {"id": "jail", "label": "Most confinement under Article 86", "formula": "max(base, dutymax(duty, \"months\"))", "decimals": 0, "unit": "mo", "bands": [{"when": "counted > 30 and how == \"away\"", "badge": "12 now, 18 if apprehended", "tone": "no", "text": "The higher limit applies when apprehension ended the absence and that is proven."}, {"when": "counted > 30", "badge": "Highest tier", "tone": "no", "text": "A judge sentences this offense in the range of 0 to 12 months unless specific facts justify more."}, {"when": "value > base", "badge": "Raised by the type of duty", "tone": "maybe", "text": "The type of duty, not the length, sets this limit."}, {"badge": "Set by the length", "tone": "maybe"}]}, {"id": "punitive", "label": "Punitive discharge possible", "formula": "if(counted > 30, \"Dishonorable\", if(dutymax(duty, \"level\") == 1, \"Bad-conduct\", \"None\"))", "note": "For this offense alone. Several offenses together can change the answer."}, {"id": "forfeit", "label": "Most forfeiture", "formula": "if(counted > 30 or dutymax(duty, \"level\") == 1, \"All pay and allowances\", \"Two-thirds pay per month\")", "bands": [{"when": "counted > 30 or dutymax(duty, \"level\") == 1", "badge": "Total forfeiture", "tone": "no"}, {"badge": "Partial", "tone": "maybe", "text": "It can run for as many months as the confinement limit above."}]}, {"id": "status", "label": "Status in the Army", "formula": "if(days >= 30, \"Deserter status\", if(days * 24 + hours > 24, \"AWOL\", \"Absent, 24 hours or less\"))", "bands": [{"when": "days >= 30", "badge": "Dropped from the rolls", "tone": "no", "text": "After 30 consecutive days the unit reports a deserter on DD Form 553. This is an administrative label, not a finding of guilt for desertion."}, {"when": "days * 24 + hours > 24", "badge": "Reported AWOL", "tone": "maybe", "text": "The commander can report desertion earlier if the facts point to it."}, {"badge": "Not in AWOL status yet", "tone": "yes", "text": "Article 86 can still apply. Failing to go to a formation is already an offense."}]}, {"id": "lost", "label": "Basic pay lost for the absence, about", "formula": "pay / 30 * (days + hours / 24)", "prefix": "$", "decimals": 0, "note": "Our estimate, one thirtieth of the monthly amount per day. Allowances stop too, unless the absence is excused as unavoidable."}, {"id": "owed", "label": "Time an enlisted member may have to make up", "formula": "counted", "decimals": 0, "unit": "days", "showIf": "days * 24 + hours > 24", "note": "The law adds an absence of more than one day to the enlistment."}, {"id": "va", "label": "VA 180-day line", "formula": "if(days >= 180, \"Reached\", \"Not reached\")", "bands": [{"when": "days >= 180", "badge": "Bar to VA benefits possible", "tone": "no", "text": "It applies if the discharge was under other than honorable conditions because of the absence. The VA must still weigh compelling circumstances."}, {"badge": "This bar does not apply", "tone": "yes", "text": "The type of discharge can still limit benefits."}]}], "url": "https://www.law.cornell.edu/uscode/text/10/886", "urlLabel": "10 U.S.C. 886, Article 86", "footnote": "These are ceilings in peacetime, not forecasts. Many short absences never reach a court-martial. Study aid, not legal advice. StudyDex is not a government site."}
faq:
  - q: "Can you go to jail for being AWOL?"
    a: "Yes, but the law sets a ceiling, not a fixed sentence. For up to three days away the most is one month of confinement. For more than 30 days it is a year, or 18 months if apprehension ended the absence. Many short absences are handled with counseling or an Article 15, which cannot send a member on shore to confinement at all."
  - q: "Is being late the same as being AWOL?"
    a: "It can be the same article. Article 86 covers failing to go to an appointed place of duty at the prescribed time, and leaving it early. The government must prove that the member actually knew the time and place. The maximum is one month of confinement and two-thirds pay for one month, and commanders usually have milder tools."
  - q: "Will civilian police arrest someone who is AWOL?"
    a: "They can. Article 8 of the UCMJ lets civil officers apprehend a deserter and hand the person over to the military. The Army enters an absent Soldier into the national crime database (NCIC) as a missing person within hours. Once the unit reports desertion on DD Form 553, a warrant goes in, and a traffic stop can be enough."
  - q: "Is there a time limit for charging AWOL?"
    a: "Normally five years for a court-martial and two years for nonjudicial punishment. But the clock does not run while the member is absent without authority, so waiting it out does not work. In time of war, absence without leave can be tried at any time."
  - q: "Is it AWOL if my flight home from leave was canceled?"
    a: "Usually not, if it truly was not your fault. The Manual says a person on authorized leave who, without fault, cannot return on time has not committed the offense. Call your unit before the leave runs out, ask for an extension and keep the airline messages. If the absence had already begun, a later obstacle does not erase it, but it counts in your favor."
  - q: "Can you get VA benefits after being AWOL?"
    a: "Often yes, but 180 continuous days is a line in the law. A discharge under other than honorable conditions because of an absence that long bars VA benefits unless compelling circumstances explain it. The VA lists mental health conditions, sexual assault, combat hardship and family obligations among the factors it weighs."
---
AWOL stands for absent without leave: a service member is away from the unit, organization or place of duty without permission. It is an offense under Article 86 of the UCMJ, and the maximum punishment depends mostly on how long the absence lasted and how it ended.

The limits below come from the Manual for Courts-Martial, 2024 edition, which was still in force on January 1, 2027. This page is general information, not legal advice. If you or someone in your family is absent right now, start with the section on getting help.

## What does AWOL stand for?

**Absent without leave, or absence without leave when it names the offense.** "Leave" is the military word for approved time off. VA rules write it out as absence without official leave. In daily speech people also say AWOL about anyone who disappears without telling others, but only the military meaning has legal weight.

The Navy and Marine Corps usually say unauthorized absence, or UA. The law is the same. Article 86 covers three things:

- not going to the appointed place of duty at the prescribed time
- leaving that place without authority
- being absent, or staying absent, from the unit, organization or place of duty

So a missed formation and a missing year fall under the same article. What changes is the maximum punishment.

## What is the punishment for AWOL under Article 86?

**One month of confinement at the low end, 18 months and a dishonorable discharge at the high end.** These are ceilings for a court-martial, not the usual result.

{{figure:diagram}}

| Absence | Most confinement | Most forfeiture | Punitive discharge |
|---|---|---|---|
| Missed or left a place of duty | 1 month | Two-thirds pay for 1 month | None |
| Up to 3 days | 1 month | Two-thirds pay for 1 month | None |
| More than 3, up to 30 days | 6 months | Two-thirds pay for 6 months | None |
| More than 30 days | 1 year | All pay and allowances | Dishonorable |
| More than 30 days, ended by apprehension | 18 months | All pay and allowances | Dishonorable |
| From guard or watch | 3 months | Two-thirds pay for 3 months | None |
| From guard or watch, meaning to abandon it | 6 months | All pay and allowances | Bad-conduct |
| To avoid a field exercise | 6 months | All pay and allowances | Bad-conduct |

Two rules decide which row applies. First, every started block of 24 hours counts as a day. The Manual's own example is 76 hours, which counts as four days and moves the case into the six-month row. Second, surrender and apprehension are not the same. After more than 30 days, a member who walks up to any military authority and reports the absence stays in the one-year row.

A short absence often ends with counseling, extra duty or an [Article 15](/study-guides/military-standards/article-15). For a trial, the type of court sets its own cap, as our [court-martial guide](/study-guides/military-standards/court-martial) explains.

## When does AWOL become desertion?

**When the member intends to stay away for good, or quits to avoid hazardous duty or important service.** That is Article 85. The number of days alone does not prove it.

The confusion comes from the 30-day rule. After 30 consecutive days the unit drops the member from its rolls and reports a deserter. That is a label in the personnel system. A court-martial for desertion still has to prove the intent.

| | AWOL, Article 86 | Deserter status | Desertion, Article 85 |
|---|---|---|---|
| What it is | An offense | An administrative label | An offense |
| What it needs | Absence without authority | 30 days away, or facts that point to desertion | Absence plus intent, both proven |
| Most confinement | 1 to 18 months | None by itself | 2 years; 3 if apprehended; 5 to avoid hazardous duty |
| Discharge | Dishonorable after 30 days | None by itself | Dishonorable |

Only in time of war can desertion carry the death penalty. Missing the movement of a ship, aircraft or unit is a separate offense, Article 87, with up to two years if it was done by design.

## What happens in the first 30 days in the Army?

**The clock starts within three hours.** Army Directive 2025-20, signed on October 28, 2025, sets the steps below. The other services have their own rules.

| Time | What the Army does |
|---|---|
| Within 3 hours | Changes the status to absent-unknown and tells installation law enforcement |
| Within 8 hours | Notifies the next of kin |
| Within 48 hours at most | Decides, on the evidence, between AWOL and missing |
| 24 hours after an AWOL decision | Sends the status change to law enforcement on DA Form 4187 |
| After 30 days in a row | Drops the Soldier from the rolls and reports a deserter on DD Form 553 |

One detail matters for families. The commander may write AWOL only if the evidence says the absence is voluntary. If there is too little evidence, or any sign of self-harm, the Soldier has to be reported as missing, which starts a search and not a case. Tell the unit what you know, in writing if you can.

## What does AWOL cost outside the courtroom?

**Pay, time and sometimes benefits, even without a trial.**

- **Pay and allowances stop.** Under 37 U.S.C. 503 a member forfeits both for the whole absence, unless it is excused as unavoidable. With $3,000 of basic pay, 12 days away cost about $1,200 before allowances. The [Leave and Earnings Statement](/study-guides/dod-security-training/leave-and-earnings-statement) shows what was taken.
- **The enlistment gets longer.** An enlisted member who was gone more than one day owes that time (10 U.S.C. 972). For officers it does not count as service.
- **The discharge can follow you.** A long absence can end in an administrative discharge under other than honorable conditions. Compare the [types of military discharge](/study-guides/military-standards/types-of-military-discharge) before you accept one.
- **VA benefits have a 180-day line.** An other than honorable discharge for 180 or more continuous days of absence is a bar by law, with an exception for compelling circumstances.

Orders, leave forms, medical papers, tickets and messages can show why an absence happened and when it ended. Collect the originals and keep them together, because you may need them years later.

{{product:fireproof-box}}

## Who can help if you are AWOL right now?

**Talk to a lawyer first, then return by your own choice.** What you say before you have advice can be used, and coming back voluntarily keeps you out of the highest tier.

1. **Military defense counsel.** Free and confidential for service members: Army Trial Defense Service, the Navy's Defense Service Office, Marine Corps Defense Services, or the Area Defense Counsel in the Air Force and Space Force.
2. **GI Rights Hotline, 877-447-4487.** A free, confidential nonprofit line, not part of the military. Trained civilian counselors explain the options.
3. **Military Crisis Line: dial 988, then press 1.** For anyone in danger or thinking about suicide. Families can call too.
4. **A civilian lawyer** with court-martial experience, at your own cost.

Write down the dates, times and names for the lawyer: when you left, whom you told, what went wrong. If others can see your screen while you search for help, a privacy filter keeps it between you and the page.

{{product:privacy-screen}}

More guides on military rules are in [military standards](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [10 U.S.C. 886, Article 86, absence without leave](https://www.law.cornell.edu/uscode/text/10/886) and [10 U.S.C. 885, Article 85, desertion](https://www.law.cornell.edu/uscode/text/10/885)
- [Manual for Courts-Martial, United States (2024 edition, PDF)](https://jsc.defense.gov/Portals/99/2024%20MCM%20files/MCM%20%282024%20ed%29%20%282024_01_02%29%20%28adjusted%20bookmarks%29.pdf), Part IV, paragraphs 9 to 11
- [Army Directive 2025-20 (October 28, 2025, PDF)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN45298-ARMY_DIR_2025-20-000-WEB-1.pdf), missing, absent-unknown and AWOL Soldiers
- [Army Regulation 630-10, Absence Without Leave (January 13, 2006, PDF)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r630_10.pdf)
- [10 U.S.C. 972, time lost](https://www.law.cornell.edu/uscode/text/10/972), [37 U.S.C. 503, pay during absence](https://www.law.cornell.edu/uscode/text/37/503), [10 U.S.C. 843, time limits](https://www.law.cornell.edu/uscode/text/10/843) and [10 U.S.C. 808, apprehension by civil officers](https://www.law.cornell.edu/uscode/text/10/808)
- [38 U.S.C. 5303, bars to VA benefits](https://www.law.cornell.edu/uscode/text/38/5303) and [38 CFR 3.12, character of discharge](https://www.law.cornell.edu/cfr/text/38/3.12)
- [GI Rights Hotline, AWOL or UA from active duty](https://girightshotline.org/en/military-knowledge-base/awol-or-ua-from-active-duty/)
- [Military Crisis Line](https://www.veteranscrisisline.net/get-help-now/military-crisis-line/)

Last checked: January 1, 2027.
