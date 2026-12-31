---
title: "Article 15 in the Military: What It Is, Maximum Punishments and How to Appeal"
slug: "article-15"
subject: "military-standards"
volume: 4400
publishAt: "2027-03-18T13:42:00.000Z"
updated: "2027-03-18"
answer: "An Article 15 is nonjudicial punishment: a commander, not a court, decides a minor offense under Article 15 of the UCMJ. It is not a criminal conviction. The most a field grade commander can order for enlisted members is 45 days of extra duty, 60 days of restriction, half a month's pay for two months and a reduction in grade."
metaTitle: "Article 15 Military: Meaning, Punishments and Appeal"
metaDescription: "What an Article 15 is, the most a company or field grade commander can impose, your right to counsel or trial, where it is filed and how to appeal in time."
products: ["index-cards", "fireproof-box", "highlighters", "privacy-screen"]
figures:
  diagram: {alt: "Table of Army Article 15 maximum punishments for enlisted Soldiers by level. Summarized: 14 days extra duty, 14 days restriction, no loss of pay or grade. Company grade: 14 days extra duty, 14 days restriction, 7 days' pay, one grade for E-4 and below. Field grade: 45 days extra duty, 60 days restriction, half a month's pay for two months, down to E-1 for E-4 and below, one grade for E-5 and E-6.", caption: "What each level of Army Article 15 can cost an enlisted Soldier. Source: Army Regulation 27-10 (January 8, 2025), paragraph 3-16 and Table 3-1.", width: 1600, height: 900}
  infographic: {alt: "Infographic on Article 15: five days to appeal; at most 700 dollars forfeited at company grade and 3,000 dollars over two months at field grade for a member with 3,000 dollars of basic pay; the six steps from notice to appeal; accepting compared with demanding a court-martial; the names, rules and appeal times of each service.", caption: "The money, the steps, the choice and the names by service. Based on the Manual for Courts-Martial, AR 27-10 and JAGINST 5800.7G.", width: 1200, height: 3306}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Manual for Courts-Martial (2024 edition), Part V, Army Regulation 27-10 (January 8, 2025), Table 3-1, and the Navy and Marine Corps JAGINST 5800.7G, Change 2, section 0111."
  props: {"title": "Article 15 maximum punishment calculator", "prompt": "For enlisted members. Pick the service, the grade and who holds the hearing. Add basic pay to see the forfeiture in dollars.", "unitSwitch": false, "inputs": [{"id": "svc", "label": "Service", "options": [{"label": "Army", "value": "ARM"}, {"label": "Navy", "value": "NAV"}, {"label": "Marine Corps", "value": "MAR"}, {"label": "Air Force, Space Force or Coast Guard (Manual limits)", "value": "OTH"}], "default": "ARM"}, {"id": "grade", "label": "Pay grade now", "options": [{"label": "E-1", "value": 1}, {"label": "E-2", "value": 2}, {"label": "E-3", "value": 3}, {"label": "E-4", "value": 4}, {"label": "E-5", "value": 5}, {"label": "E-6", "value": 6}, {"label": "E-7", "value": 7}, {"label": "E-8", "value": 8}, {"label": "E-9", "value": 9}], "default": 4}, {"id": "level", "label": "Who holds the hearing", "options": [{"label": "Summarized Article 15 (Army only)", "value": "sum"}, {"label": "Company grade: commander O-3 or below", "value": "co"}, {"label": "Field grade: commander O-4 or above", "value": "fld"}], "default": "co"}, {"id": "pay", "label": "Monthly basic pay now, in dollars", "min": 1000, "max": 12000, "optional": true, "help": "From the LES, without allowances."}, {"id": "low", "label": "Monthly basic pay at the lower grade, in dollars", "min": 1000, "max": 12000, "optional": true, "help": "Only if a reduction is possible. The forfeiture is then figured on this amount."}], "tables": {"bottom": {"columns": ["co ARM", "fld ARM", "co NAV", "fld NAV", "co MAR", "fld MAR", "co OTH", "fld OTH"], "rows": ["1 1 1 1 1 1 1 1 1", "2 1 1 1 1 1 1 1 1", "3 2 1 2 2 2 2 2 1", "4 3 1 3 3 3 3 3 1", "5 5 4 4 4 4 4 4 4", "6 6 5 5 5 6 6 5 5", "7 7 7 7 7 7 7 6 6", "8 8 8 8 8 8 8 7 7", "9 9 9 9 9 9 9 8 8"]}, "days": {"columns": ["extra", "limits", "custody"], "rows": ["sum 14 14 0", "co 14 14 7", "fld 45 60 30"]}, "appealby": {"columns": ["t"], "rows": [["ARM", "5 calendar days"], ["NAV", "5 working days"], ["MAR", "5 working days"], ["OTH", "5 calendar days"]]}}, "checks": [{"when": "level == \"sum\" and svc != \"ARM\"", "text": "A summarized Article 15 is an Army procedure. Pick company grade or field grade for the other services."}], "results": [{"id": "extra", "label": "Extra duty, most days", "formula": "days(level, \"extra\")", "decimals": 0, "unit": "days"}, {"id": "limits", "label": "Restriction, most days", "formula": "days(level, \"limits\")", "decimals": 0, "unit": "days", "note": "Ordered together with extra duty, both run at the same time and may not go past {extra}."}, {"id": "floorgrade", "label": "Lowest grade after a reduction", "formula": "bottom(grade, level, svc)", "prefix": "E-", "decimals": 0, "showIf": "level != \"sum\"", "bands": [{"when": "grade == 1", "badge": "Already the lowest grade", "tone": "yes"}, {"when": "value == grade", "badge": "No reduction", "tone": "yes", "text": "This level of commander, or this service, does not reduce the grade at an Article 15."}, {"when": "svc == \"OTH\" and grade >= 7", "badge": "Service rule decides", "tone": "maybe", "text": "The Manual allows one grade if the commander can promote to it. The Coast Guard's own rights form rules a reduction out above E-6, and the Air Force has its own table."}, {"when": "svc == \"ARM\" and level == \"fld\" and grade >= 5", "badge": "One grade", "tone": "maybe", "text": "Only if the unit is authorized a commander in the grade of O-5 or higher."}, {"when": "grade - value > 1", "badge": "More than one grade", "tone": "no", "text": "The commander may stop at any grade in between."}, {"badge": "One grade", "tone": "maybe", "text": "Only if promotion to the current grade is within the commander's authority."}]}, {"id": "custody", "label": "Correctional custody, most days", "formula": "if(level == \"sum\", 0, if(svc != \"OTH\" and floorgrade > 3, 0, days(level, \"custody\")))", "decimals": 0, "unit": "days", "showIf": "level != \"sum\"", "bands": [{"when": "value == 0", "badge": "Not for this grade", "tone": "yes", "text": "The Army, Navy and Marine Corps keep it to E-3 and below."}, {"when": "svc == \"OTH\"", "badge": "Manual limit", "tone": "maybe", "text": "The service instruction may keep it to lower grades. It cannot be combined with extra duty or restriction."}, {"when": "grade >= 4", "badge": "Only with a reduction", "tone": "maybe", "text": "Possible only if the same punishment also reduces the member to E-3 or below, not suspended. It cannot be combined with extra duty or restriction."}, {"badge": "If a facility exists", "tone": "maybe", "text": "It cannot be combined with extra duty or restriction."}]}, {"id": "money", "label": "Forfeiture per month if the grade stays", "formula": "if(level == \"co\", floor(pay * 7 / 30), floor(pay / 2))", "prefix": "$", "decimals": 0, "showIf": "level != \"sum\"", "bands": [{"when": "level == \"co\"", "badge": "7 days' pay, one month", "tone": "maybe"}, {"badge": "Half a month's pay, two months", "tone": "maybe", "text": "Together at most {both}."}]}, {"id": "both", "label": "Two months", "formula": "money * 2", "prefix": "$", "decimals": 0, "hidden": true, "showIf": "level == \"fld\""}, {"id": "money2", "label": "Forfeiture per month if the grade is reduced too", "formula": "if(level == \"co\", floor(low * 7 / 30), floor(low / 2))", "prefix": "$", "decimals": 0, "showIf": "level != \"sum\"", "note": "Figured on the pay of the lower grade, even if the reduction is suspended."}, {"id": "untouched", "label": "Pay and grade", "formula": "\"Not touched\"", "showIf": "level == \"sum\"", "note": "A summarized Article 15 stops at extra duty, restriction and an oral reprimand or admonition."}, {"id": "appeal", "label": "Time to appeal", "formula": "appealby(svc)", "note": "Counted from the day the punishment is imposed. Ask for more time in writing if you have a good reason."}, {"id": "kept", "label": "Where the Army keeps the record", "formula": "if(level == \"sum\" or grade <= 4, \"Unit file, up to 2 years\", \"Permanent file (AMHRR)\")", "showIf": "svc == \"ARM\"", "bands": [{"when": "level == \"sum\" or grade <= 4", "badge": "Local", "tone": "yes", "text": "Destroyed after 2 years, or earlier on a transfer. A finding for a sex-related offense always goes to the permanent file."}, {"badge": "Performance or restricted part", "tone": "no", "text": "The commander chooses the part. Promotion boards normally see only the performance part."}]}], "url": "https://www.law.cornell.edu/uscode/text/10/815", "urlLabel": "10 U.S.C. 815, Article 15", "footnote": "These are ceilings, not forecasts, and every limit applies only if the commander has the authority for it. Members attached to or embarked in a vessel can also face up to 3 days of confinement. Study aid, not legal advice. StudyDex is not a government site."}
faq:
  - q: "Is an Article 15 a criminal conviction?"
    a: "No. The Manual for Courts-Martial describes it as a way to keep discipline without the stigma of a court-martial conviction. There is no judge and no trial, and the commander uses a lower standard of proof. It is still punishment, though. It goes on record, and the same facts can be used in a later decision about promotion, reenlistment or separation."
  - q: "Can you refuse an Article 15?"
    a: "Yes, unless you are attached to or embarked in a vessel. You refuse by demanding trial by court-martial before the hearing starts. The commander must then stop the Article 15 for that offense and decide what comes next: drop the matter, use administrative measures or send it toward a court-martial. A court-martial can impose more, and at a special or general one the result is a conviction."
  - q: "Can officers get an Article 15?"
    a: "Yes, with other limits. Any commanding officer can restrict an officer for up to 30 days, but a Navy or Marine Corps commander below O-4 stops at 15. Only a general or flag officer in command, or an officer with general court-martial authority, can go further: 60 days of restriction or 30 days of arrest in quarters, plus half a month's pay for two months. Officers cannot be reduced in grade, and a reprimand must be in writing."
  - q: "How long after an offense can a commander give an Article 15?"
    a: "Two years. Article 43 of the UCMJ bars nonjudicial punishment for an offense committed more than two years earlier. Time spent absent without authority or fleeing from justice does not count. A Soldier may also waive the limit knowingly and voluntarily under the Army regulation."
  - q: "Can an Article 15 get you discharged?"
    a: "Not by itself. A discharge is not on the list of Article 15 punishments. But the misconduct behind it can be used in a separate administrative separation, and several Article 15s can support a case for a pattern of misconduct. That process has its own notice and its own rights, so ask a defense counsel about both at the same time."
  - q: "What is the difference between captain's mast and office hours?"
    a: "Only the name and the service. Captain's mast is the Navy and Coast Guard term for the hearing, office hours is the Marine Corps term, and the Army and Air Force usually say Article 15. All of them are nonjudicial punishment (NJP) under the same law, 10 U.S.C. 815, with somewhat different service rules."
---
An Article 15 is nonjudicial punishment: a commander decides a minor offense without a court-martial and can order extra duty, restriction, a loss of pay or a reduction in grade. It takes its name from Article 15 of the Uniform Code of Military Justice (10 U.S.C. 815). The limits below come from the Manual for Courts-Martial, 2024 edition, with the right to counsel that Executive Order 14130 added on December 20, 2024.

This page is general information, not legal advice. A military defense counsel is free, and you should talk to one before you sign anything.

## What is an Article 15 in the military?

**It is the step between a counseling statement and a trial.** The commander hears the case personally, looks at the evidence, listens to the member and decides. The Manual limits it to minor offenses. As a rule of thumb, that means offenses whose maximum does not include a dishonorable discharge or more than a year of confinement.

The law is the same everywhere. The name, the form and the clock are not:

| Service | Usual name | Rule to read | Time to decide | Time to appeal | Grades that cannot be reduced |
|---|---|---|---|---|---|
| Army | Article 15 | AR 27-10, chapter 3 | Normally 48 hours; 24 if summarized | 5 calendar days | E-7 and above |
| Navy | Captain's mast | JAGINST 5800.7G | No fixed number | 5 working days | E-7 and above |
| Marine Corps | Office hours, NJP | JAGINST 5800.7G | No fixed number | 5 working days | E-6 and above |
| Air Force, Space Force | Article 15, NJP | DAFI 51-202 | 3 duty days | 5 calendar days | Own table in the instruction |
| Coast Guard | Mast, NJP | Military Justice Manual | Written on the rights form | 5 calendar days | E-7 and above |

A minor failure to obey an order can be handled this way. The offense has its own page: [UCMJ Article 92](/study-guides/dod-security-training/ucmj-article-92).

## What is the maximum punishment for an Article 15?

**It depends on two grades: the member's and the commander's.** A commander at O-3 or below works with the company grade limits. A commander at O-4 or above works with the field grade limits. The Army adds a lighter version, the summarized Article 15.

{{figure:diagram}}

| Army, enlisted | Summarized | Company grade | Field grade |
|---|---|---|---|
| Extra duty | 14 days | 14 days | 45 days |
| Restriction | 14 days | 14 days | 60 days |
| Forfeiture | None | 7 days' pay | Half a month's pay for 2 months |
| Reduction, E-4 and below | None | One grade | One or more, down to E-1 |
| Reduction, E-5 and E-6 | None | None | One grade |
| Correctional custody, E-3 and below | None | 7 days | 30 days |
| Reprimand or admonition | Oral | Oral or written | Oral or written |

The Navy and Marine Corps use the same day limits and the same pay limits, but a reduction there is never more than one grade, whoever holds the hearing.

Three details change the real result:

- **Extra duty and restriction overlap.** Together they run at the same time and stop at the extra duty limit. The field grade maximum is therefore 45 days of both, not 105.
- **Pay means basic pay**, plus sea duty or hardship duty pay. Housing and food allowances are not touched. With $3,000 of basic pay, the ceiling is $700 at company grade and $1,500 a month for two months at field grade.
- **A reduction lowers the forfeiture.** If the grade goes down too, the amount is figured on the pay of the lower grade. You can look up both amounts with the [military pay calculator](/study-guides/military-standards/military-pay-calculator).

Confinement is possible only for a member attached to or embarked in a vessel, for at most three days, and the Navy and Marine Corps keep it to E-3 and below. Their rule also says that bread and water is no longer authorized.

## What happens at an Article 15, step by step?

**Six steps, and the first decision is yours.**

1. **Notice.** You are told the offense, the evidence and the maximum punishment, usually on DA Form 2627 in the Army.
2. **Counsel.** You may consult a military defense counsel before you decide, unless military needs make it impossible. This is a right in the Manual since December 2024. Army Regulation 27-10 still says that a summarized Article 15 comes without a right to counsel. The Manual makes no such exception, so ask anyway.
3. **Decision.** You accept the process or demand trial by court-martial. Accepting is not an admission of guilt.
4. **Hearing.** You may stay silent, see the evidence, ask for witnesses who are reasonably available and present your side. You may bring a spokesperson, unless the punishment will stay within 14 days of extra duty, 14 days of restriction and an oral reprimand.
5. **Finding and punishment.** The commander must be convinced by a preponderance of the evidence, which means more likely than not.
6. **Appeal.** You can appeal once, to the next higher authority.

Ask for a copy of the evidence packet early and mark dates, names and gaps before you meet the lawyer. It makes a short appointment more useful.

{{product:highlighters}}

## Should you accept an Article 15 or demand a trial?

**Nobody can answer that from a web page, but the trade is easy to describe.** Accepting keeps the case away from a conviction. Demanding trial gives you a judge or a panel and a higher standard of proof, at a higher price if you lose.

| | Accept the Article 15 | Demand trial by court-martial |
|---|---|---|
| Who decides | The commander | One officer, a judge, or a panel |
| Standard of proof | Preponderance of the evidence | Beyond a reasonable doubt |
| Lawyer in the room | A spokesperson; no right to a military lawyer at the hearing | Military defense counsel, free of charge |
| Criminal conviction possible | No | Yes, at a special or general court-martial |
| Discharge possible | No | Yes, at a special or general court-martial |
| What the command may do next | Impose punishment or end the case | Drop it, act administratively, or prefer charges |

Our guide to [the three types of court-martial](/study-guides/military-standards/court-martial) shows the ceiling of each court. One group has no choice: members attached to or embarked in a vessel cannot refuse. The Navy and Marine Corps rule adds a limit to that exception. It may not be used while the ship is not operational, for example during a long shipyard period.

## How do you appeal an Article 15?

**In writing, within five days, through the commander who imposed it.** The Army and Coast Guard count calendar days, the Navy and Marine Corps count working days. You can say that you did not do it, that the punishment is out of proportion, or both.

- The punishment normally starts right away, even if you appeal. If the higher commander has not decided within five days (three for a summarized Article 15), you can ask for extra duty and restriction to be paused.
- The higher commander can lower, suspend or cancel the punishment. It cannot be raised.
- For heavier punishments, such as a reduction from E-4 or above or more than 14 days of extra duty, a judge advocate has to review the case before the appeal is decided.

You also have a right to talk to a defense counsel about the appeal itself.

## Does an Article 15 stay on your record?

**In the Army that depends on your grade.** For E-4 and below, the form stays in a unit file and is destroyed after two years, or earlier when the Soldier moves to a new command. From E-5 up it goes into the permanent file, the AMHRR, and the commander chooses the performance part, which promotion boards see, or the restricted part, which they normally do not. A finding for a sex-related offense always goes into the performance part.

After at least one year, a sergeant or above can ask the Army's suitability board to move the record to the restricted part. Any part of the punishment can also be suspended, for up to six months, or three after a summarized Article 15. It then disappears if nothing else happens in that time.

In the other services the record goes into the service record under that service's own rules. Keep your own full copy. If the case comes up years later, at a board or in a question about [the type of discharge](/study-guides/military-standards/types-of-military-discharge), you will want the papers and not a memory of them.

{{product:fireproof-box}}

More rules on service life are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [10 U.S.C. 815, Article 15](https://www.law.cornell.edu/uscode/text/10/815) and [10 U.S.C. 843, Article 43, time limits](https://www.law.cornell.edu/uscode/text/10/843)
- [Manual for Courts-Martial, United States (2024 edition, PDF)](https://jsc.defense.gov/Portals/99/2024%20MCM%20files/MCM%20%282024%20ed%29%20%282024_01_02%29%20%28adjusted%20bookmarks%29.pdf), Part V
- [Executive Order 14130 (December 20, 2024, PDF)](https://www.govinfo.gov/content/pkg/FR-2024-12-27/pdf/2024-31354.pdf), section 4, new paragraph 2A of Part V
- [Army Regulation 27-10, Military Justice (January 8, 2025, administrative revision May 8, 2025, PDF)](https://www.jagcnet.army.mil/Home/assets/pdf/trial-judiciary/AR%2027-10,%20Military%20Justice,%20eff%208%20Jan%202025,%20rev%208%20May%202025.pdf), chapter 3 and Table 3-1
- [Commander's Legal Handbook 2025, The Judge Advocate General's Legal Center and School (PDF)](https://tjaglcs.army.mil/Portals/0/Publications/Deskbooks%20and%20Handbooks/Command%20HB%202025%20-%20Final%20for%20Pub%20-%2020250728.pdf), chapter on nonjudicial punishment
- [JAGINST 5800.7G, Change 2, Manual of the Judge Advocate General (December 1, 2023, PDF)](https://www.secnav.navy.mil/doni/SECNAV%20Manuals1/5800.7G_CH-2.pdf), sections 0108, 0109, 0111 and 0116
- [Navy and Marine Corps nonjudicial punishment guide, OJAG Code 20 (PDF)](https://stjececmsdusgva001.blob.core.usgovcloudapi.net/public/documents/Nonjudicial_Punishment.pdf)
- [Coast Guard form CG-5810A, Acknowledgment of Rights, Acceptance of NJP (PDF)](https://d2l2jhoszs7d12.cloudfront.net/state/Federal/Coast%20Guard/httpswww.dcms.uscg.mil/Forms/CG_5810A.pdf)
- [Dyess Air Force Base, Area Defense Counsel, Article 15 fact sheet (PDF)](https://www.dyess.af.mil/Portals/145/Docs/Helping%20Agencies/ADC/Article%2015%20Fact%20Sheet.pdf)

Last checked: January 1, 2027.
