---
title: "Court-Martial: What It Means, the 3 Types and the Most Each Can Impose"
slug: "court-martial"
subject: "military-standards"
volume: 18100
publishAt: "2027-02-11T16:02:00.000Z"
updated: "2027-02-11"
answer: "A court-martial is a military trial for offenses under the Uniform Code of Military Justice (UCMJ). There are three types. A summary court-martial is one officer and at most one month of confinement. A special court-martial is a judge and four members, up to one year. A general court-martial is a judge and eight members, up to the offense's own maximum."
metaTitle: "Court-Martial Meaning, 3 Types and Maximum Punishments"
metaDescription: "A court-martial is a military trial under the UCMJ. See the three types, who decides, the most each can impose, the steps and what counts as a conviction."
products: ["index-cards", "fireproof-box", "highlighters", "privacy-screen"]
figures:
  diagram: {alt: "Table comparing the three types of court-martial. Summary: one officer, enlisted members only, up to 1 month of confinement, no punitive discharge. Special: a military judge and four members, anyone under the UCMJ, up to 1 year, bad-conduct discharge. General: a military judge and eight members, anyone under the UCMJ, up to the offense's maximum, dishonorable discharge or dismissal.", caption: "The three levels side by side. Sources: 10 U.S.C. 816 to 820, 829 and 852; R.C.M. 1003 and 1301, Manual for Courts-Martial (2024 edition).", width: 1600, height: 900}
  infographic: {alt: "Infographic on the court-martial process: confinement caps of 1, 12 and 60 months when the same false official statement goes to a summary, special or general court-martial; five steps from investigation to review, with the 120-day and 90-day clocks; what is and is not a criminal conviction; and three rules that changed since 2023.", caption: "One offense in three courts, the steps and the clocks. Based on the UCMJ, the Manual for Courts-Martial (2024 edition) and Executive Order 14130.", width: 1200, height: 3156}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Manual for Courts-Martial (2024 edition): R.C.M. 201, 1003 and 1301, the Part IV maximums (Appendix 12) and the offense categories in Appendices 12B and 12C, with UCMJ Articles 16 to 20."
  props: {"title": "Court-martial ceiling finder", "prompt": "Pick a rank group, a court and one offense. The finder shows the most that court could impose, and whether the court or the offense sets the limit.", "unitSwitch": false, "inputs": [{"id": "who", "label": "Rank of the accused", "options": [{"label": "Enlisted, E-1 to E-4", "value": "low"}, {"label": "Enlisted, E-5 to E-9", "value": "nco"}, {"label": "Commissioned officer, cadet or midshipman", "value": "off"}, {"label": "Warrant officer", "value": "wo"}], "default": "low"}, {"id": "court", "label": "Type of court-martial", "options": [{"label": "Summary court-martial", "value": "sum"}, {"label": "Special court-martial", "value": "spc"}, {"label": "Special court-martial sent to a judge alone", "value": "ref"}, {"label": "General court-martial", "value": "gen"}], "default": "spc"}, {"id": "offense", "label": "Offense", "options": [{"label": "Failure to go, or AWOL of 3 days or less (Art. 86)", "value": "a86a"}, {"label": "AWOL of more than 3 and up to 30 days (Art. 86)", "value": "a86b"}, {"label": "AWOL of more than 30 days, not ended by apprehension (Art. 86)", "value": "a86c"}, {"label": "AWOL of more than 30 days, ended by apprehension (Art. 86)", "value": "a86d"}, {"label": "Missing movement by design (Art. 87)", "value": "a87"}, {"label": "Breaking restriction (Art. 87b)", "value": "a87b"}, {"label": "Disrespect toward a superior commissioned officer in command (Art. 89)", "value": "a89"}, {"label": "Willfully disobeying a superior commissioned officer, not in time of war (Art. 90)", "value": "a90"}, {"label": "Violating a general order or regulation (Art. 92)", "value": "a92g"}, {"label": "Failing to obey another lawful order (Art. 92)", "value": "a92o"}, {"label": "Dereliction of duty through neglect (Art. 92)", "value": "a92n"}, {"label": "Cruelty and maltreatment (Art. 93)", "value": "a93"}, {"label": "Sleeping on post, not in time of war or a special pay area (Art. 95)", "value": "a95"}, {"label": "False official statement (Art. 107)", "value": "a107"}, {"label": "Willful damage of more than $1,000 to military property (Art. 108)", "value": "a108"}, {"label": "Larceny of property worth $1,000 or less (Art. 121)", "value": "a121a"}, {"label": "Larceny of military property worth more than $1,000 (Art. 121)", "value": "a121b"}, {"label": "Simple assault, no weapon (Art. 128)", "value": "a128a"}, {"label": "Assault consummated by a battery, basic form (Art. 128)", "value": "a128b"}], "default": "a86c"}, {"id": "pay", "label": "Monthly basic pay in dollars", "min": 1000, "max": 20000, "optional": true, "help": "From the LES. Leave it empty to skip the pay line."}], "tables": {"cap": {"columns": ["low", "nco", "off", "wo"], "rows": ["sum 1 0 0 0", "spc 12 12 12 12", "ref 6 6 6 6", "gen 9999 9999 9999 9999"]}, "crime": {"columns": ["most", "sep", "fmonths", "cat"], "rows": ["a86a 1 0 1 1", "a86b 6 0 6 1", "a86c 12 2 0 1", "a86d 18 2 0 1", "a87 24 2 0 2", "a87b 1 0 1 1", "a89 12 1 0 1", "a90 60 2 0 2", "a92g 24 2 0 1", "a92o 6 1 0 1", "a92n 3 0 3 1", "a93 36 2 0 1", "a95 12 2 0 1", "a107 60 2 0 2", "a108 120 2 0 2", "a121a 12 1 0 1", "a121b 120 2 0 2", "a128a 3 0 3 1", "a128b 6 1 0 1"]}, "judge": {"columns": ["who"], "rows": [["sum", "One commissioned officer"], ["spc", "3 of 4 members, or a judge alone if the accused asks"], ["ref", "A military judge alone"], ["gen", "6 of 8 members, or a judge alone if the accused asks"]]}, "review": {"columns": ["who"], "rows": [["sum", "Judge advocate review, then an application to the Judge Advocate General within 1 year"], ["spc", "Court of Criminal Appeals"], ["ref", "Court of Criminal Appeals, if the accused appeals within 90 days"], ["gen", "Court of Criminal Appeals"]]}}, "checks": [{"when": "court == \"sum\" and (who == \"off\" or who == \"wo\")", "text": "A summary court-martial can try enlisted members only (UCMJ Article 20). Pick a special or general court-martial."}], "results": [{"id": "offcap", "label": "Offense maximum", "formula": "crime(offense, \"most\")", "decimals": 0, "unit": "mo", "hidden": true}, {"id": "courtcap", "label": "Court maximum", "formula": "cap(court, who)", "decimals": 0, "hidden": true}, {"id": "conf", "label": "Most confinement for this one offense", "formula": "min(courtcap, offcap)", "decimals": 0, "unit": "mo", "bands": [{"when": "value == 0", "badge": "No confinement", "tone": "yes", "text": "Above E-4, a summary court-martial cannot order confinement or hard labor (R.C.M. 1301(d)(2))."}, {"when": "courtcap < offcap", "badge": "The court sets the limit", "tone": "maybe", "text": "The offense itself allows up to {offcap}. This court has to stop earlier."}, {"when": "courtcap > offcap", "badge": "The offense sets the limit", "tone": "maybe", "text": "This court could go higher for a more serious offense. For this one, the Manual stops at {offcap}."}, {"badge": "Same limit", "tone": "maybe", "text": "The court and the offense stop at the same point."}]}, {"id": "range", "label": "Top of the judge's sentencing range, offense after December 27, 2023", "formula": "min(conf, if(crime(offense, \"cat\") == 1, 12, 36))", "decimals": 0, "unit": "mo", "showIf": "court != \"sum\"", "bands": [{"when": "crime(offense, \"cat\") == 1", "badge": "Category 1", "text": "The range starts at 0 months. The judge needs specific, written facts to go outside it."}, {"badge": "Category 2", "text": "The range starts at 1 month. The judge needs specific, written facts to go outside it."}]}, {"id": "sepa", "label": "Punitive separation", "formula": "if(court == \"sum\" or court == \"ref\", \"None, this court cannot give one\", if(who == \"off\", if(court == \"gen\", \"Dismissal\", \"None, only a general court-martial can dismiss an officer\"), if(who == \"wo\", if(court == \"gen\", \"Dismissal if commissioned, otherwise a dishonorable discharge\", \"None, only a general court-martial can separate a warrant officer\"), if(crime(offense, \"sep\") == 0, \"None for this offense\", if(crime(offense, \"sep\") == 1 or court == \"spc\", \"Bad-conduct discharge\", \"Dishonorable or bad-conduct discharge\")))))"}, {"id": "grade", "label": "Reduction in pay grade", "formula": "if(who == \"off\" or who == \"wo\", \"None, a court-martial cannot reduce an officer\", if(who == \"nco\" and court == \"sum\", \"One pay grade\", \"Down to E-1\"))"}, {"id": "total", "label": "Total forfeiture", "formula": "if(court == \"gen\" and crime(offense, \"fmonths\") == 0, 1, 0)", "hidden": true}, {"id": "fm", "label": "Months of forfeiture", "formula": "min(if(crime(offense, \"fmonths\") == 0, 12, crime(offense, \"fmonths\")), if(court == \"ref\", 6, if(court == \"sum\", 1, 12)))", "decimals": 0, "unit": "mo", "hidden": true}, {"id": "money", "label": "Most basic pay that can be taken each month", "formula": "if(total == 1, pay, floor(pay * 2 / 3))", "prefix": "$", "decimals": 0, "bands": [{"when": "total == 1", "badge": "All pay and allowances", "tone": "no", "text": "A general court-martial can take everything for this offense, allowances included."}, {"badge": "Two-thirds of basic pay", "tone": "maybe", "text": "For up to {fm}. If the sentence also reduces the grade, the two-thirds are taken from the lower pay."}]}, {"id": "verdict", "label": "Who decides on guilt", "formula": "judge(court)", "bands": [{"when": "court == \"ref\" and offcap > 24", "badge": "The accused can object", "tone": "maybe", "text": "This offense allows more than 2 years, so an objection before arraignment sends the case to an ordinary special or a general court-martial (R.C.M. 201(f)(2)(E))."}, {"badge": "Beyond a reasonable doubt", "tone": "maybe", "text": "Every type of court-martial uses this standard of proof."}]}, {"id": "appeal", "label": "First review after a conviction", "formula": "review(court)", "bands": [{"when": "court == \"spc\" or court == \"gen\"", "badge": "Automatic or on request", "text": "Automatic if the sentence includes a dismissal, a dishonorable or bad-conduct discharge, or 2 years or more of confinement. Otherwise the accused has 90 days to appeal."}, {"badge": "On request", "text": "The accused has to ask for this review."}]}], "url": "https://www.law.cornell.edu/uscode/text/10/subtitle-A/part-II/chapter-47", "urlLabel": "UCMJ, 10 U.S.C. chapter 47", "footnote": "One offense, no earlier convictions. Several offenses can add up, but never past the court's own cap. This is a study aid, not legal advice, and StudyDex is not a government site. A defense counsel can tell you what applies to a real case."}
faq:
  - q: "What is the difference between a court-martial and an Article 15?"
    a: "A court-martial is a trial. An Article 15 is nonjudicial punishment: the commander decides, there is no judge, and the result is not a conviction. Most members can turn down an Article 15 and demand trial instead; those attached to or embarked in a vessel cannot. Turning it down does not guarantee a trial. The command decides what comes next."
  - q: "Can you refuse a court-martial?"
    a: "Only a summary one. Article 20 says nobody can be tried by summary court-martial over their objection. The case can then go to a special or general court-martial, where the possible sentence is higher, so this is a decision to make with a defense counsel. A special or general court-martial cannot be refused, but the accused can choose trial by judge alone in most cases."
  - q: "Does a court-martial have a jury?"
    a: "It has members, often called the panel. The convening authority details a longer list of service members and, since December 2024, the military judge puts it in random order. Four end up sitting in a special and eight in a noncapital general court-martial. Conviction takes at least three-fourths of the members, not all of them; only a death sentence needs a unanimous finding and vote. An enlisted accused can ask for a panel that is at least one-third enlisted, or for officers only."
  - q: "How long after an offense can a court-martial start?"
    a: "Five years is the general limit under Article 43, counted to the day sworn charges reach the officer with summary court-martial authority. Murder, rape, sexual assault and AWOL in time of war have no limit, and child abuse offenses have a longer one. Time spent absent without authority or fleeing from justice does not count toward the five years."
  - q: "Can a civilian be court-martialed?"
    a: "Rarely. Article 2 covers civilians who serve with or accompany the armed forces in the field, and only during a declared war or a contingency operation. A family member, a contractor at a base in the United States or a federal employee in an office is normally outside it. Crimes by civilians on a base go to federal or state courts."
  - q: "Can a retired service member be court-martialed?"
    a: "Yes, if the person retired from a regular component and is entitled to retired pay. Article 2 still lists that group as subject to the UCMJ, so an offense after retirement can be tried. Someone who left the service at the end of an enlistment, without retired pay, is in a different position, because the UCMJ normally stops applying at discharge."
---
A court-martial is a military trial for a service member accused of breaking the Uniform Code of Military Justice (UCMJ), the federal law for the armed forces. There are three types, summary, special and general, and the type decides who sits in judgment and how heavy the sentence can be. This page follows the UCMJ and the Manual for Courts-Martial, 2024 edition, as amended by Executive Order 14130 of December 20, 2024, the last amendment found on January 1, 2027.

It explains the system for study. It is general information, not legal advice.

## What does court-martial mean?

**Court-martial means both the court and the trial.** As a verb, "to court-martial" someone is to try that person in one. The plural in the law is *courts-martial*. There is no standing courthouse with a fixed bench: a commander with the legal power, called the convening authority, creates the court for a case or a group of cases.

The people who can be tried are listed in Article 2 of the UCMJ:

- active-duty members of every service, plus cadets and midshipmen;
- reservists during training and duty, and National Guard members while in federal service;
- retired members of a regular component who are entitled to retired pay;
- in a declared war or contingency operation, civilians accompanying the force in the field.

Enlisted members name this law when they join: [the enlistment oath](/study-guides/military-standards/oath-of-enlistment) is a promise to obey orders according to regulations and the UCMJ.

## What are the three types of court-martial?

**Summary, special and general, from the lowest to the highest.** Think of them as three ceilings. The offense stays the same; the court it is sent to decides how high the sentence can go.

{{figure:diagram}}

| | Summary | Special | General |
|---|---|---|---|
| Who can be tried | Enlisted members only | Anyone under the UCMJ | Anyone under the UCMJ |
| Who decides on guilt | One commissioned officer | Judge and 4 members, or judge alone | Judge and 8 members (12 in a capital case), or judge alone |
| Votes to convict | The officer decides | 3 of 4 | 6 of 8 |
| Preliminary hearing first | No | No | Yes, under Article 32, unless waived |
| Can the accused refuse it? | Yes | No | No |
| Criminal conviction? | No, Article 20(b) | Yes | Yes |

There is a fourth variation that many pages miss. A case can be sent to a special court-martial with a judge alone from the start, without asking the accused. In return the law halves the ceiling: no discharge, and no more than six months of confinement or forfeited pay. The accused can object before arraignment if the offense allows more than two years of confinement, apart from drug use or possession, or if it requires sex offender notification.

Only a general court-martial can try rape, sexual assault and the same offenses against a child.

## What is the maximum punishment in each court-martial?

**One month in a summary, one year in a special, and the full maximum for the offense in a general court-martial.** Two limits always run side by side, the court's and the offense's, and the lower one wins.

| Punishment | Summary, E-4 and below | Summary, E-5 and above | Special | General |
|---|---|---|---|---|
| Confinement | 1 month | None | 1 year | Offense maximum |
| Hard labor without confinement | 45 days | None | 3 months, enlisted only | 3 months, enlisted only |
| Forfeited pay | Two-thirds for 1 month | Two-thirds for 1 month | Two-thirds per month for 1 year | All pay and allowances |
| Reduction | To E-1 | One pay grade | To E-1 | To E-1 |
| Punitive discharge | None | None | Bad-conduct | Bad-conduct or dishonorable; dismissal for officers |

Here is how the two limits work together for a member at E-4 or below:

| Offense | Offense maximum | In a summary | In a special | In a general |
|---|---|---|---|---|
| AWOL of 4 to 30 days | 6 months, no discharge | 1 month | 6 months | 6 months |
| AWOL of more than 30 days, member returned | 1 year, dishonorable | 1 month | 1 year, bad-conduct | 1 year, dishonorable |
| Violating a general order | 2 years, dishonorable | 1 month | 1 year, bad-conduct | 2 years, dishonorable |
| False official statement | 5 years, dishonorable | 1 month | 1 year, bad-conduct | 5 years, dishonorable |

The third row is explained in our guide to [UCMJ Article 92](/study-guides/dod-security-training/ucmj-article-92). What each discharge does to VA benefits is a separate question, covered under [types of military discharge](/study-guides/military-standards/types-of-military-discharge).

A maximum is not a forecast. For offenses committed after December 27, 2023, the judge also works with a sentencing range. Most offenses have a category from 1 to 6; category 1 is 0 to 12 months and category 2 is 1 to 36 months. A judge who goes outside the range has to write down the specific facts. The members no longer choose the sentence, except in a capital case.

If you are learning this for a board or a class, put one court on each card, with the ceiling on the front and the rule number on the back:

{{product:index-cards}}

## What happens in a court-martial, step by step?

**A case moves from a report to an appeal in seven steps, and some of them have a clock.**

1. **Report and investigation.** The commander or a military investigative agency looks into the allegation.
2. **Charges.** Someone subject to the UCMJ swears to the charges. The Manual calls this preferral. From here the accused should be brought to trial within 120 days, with some periods excluded.
3. **Preliminary hearing.** Only before a general court-martial. A hearing officer checks probable cause and recommends what to do.
4. **Referral.** The convening authority sends the case to one of the three courts. For the most serious offenses, such as murder, sexual assault and domestic violence, an independent special trial counsel makes that decision.
5. **Trial.** The accused enters a plea, then the court hears evidence and decides on guilt beyond a reasonable doubt.
6. **Sentence.** The military judge decides it, in every noncapital special and general court-martial for offenses after December 27, 2023.
7. **Review.** A Court of Criminal Appeals reviews the case automatically if the sentence includes death, a dismissal, a punitive discharge, or two years or more of confinement. In other cases the accused has 90 days to appeal. After that come the Court of Appeals for the Armed Forces and, in some cases, the Supreme Court.

The charge sheet, the record of trial and the entry of judgment matter for years afterward, from a VA claim to an appeal. Keep the originals somewhere safe:

{{product:fireproof-box}}

## Is a court-martial a criminal conviction?

**A guilty finding at a special or general court-martial is a criminal conviction. At a summary court-martial it is not.** Congress wrote that second part into Article 20, which calls the summary court a "non-criminal forum." It is still a finding of guilty, with a sentence that is carried out.

A general court-martial conviction can also have effects outside the service. Army Regulation 27-10 treats one for an offense punishable by more than a year as a felony conviction under the federal firearms ban, whatever sentence was actually given.

## Which court-martial rules have changed?

Many pages still describe the system as it was. Compare these before you rely on an older guide:

| Older statement | Rule now | Since |
|---|---|---|
| No right to a lawyer at a summary court-martial | A military defense counsel, free of charge, unless waived | Executive Order 14130, December 20, 2024 |
| A special court-martial cannot confine an officer | It can, up to one year | 2023 amendments to R.C.M. 1003 |
| The members set the sentence | The judge does, in noncapital cases | Offenses after December 27, 2023 |
| Commanders decide on every charge | A special trial counsel decides on the covered offenses | Offenses after December 27, 2023 |

More changes have been proposed. A notice of October 14, 2026 asked for public comments on new amendments. They are a draft until the President signs an order.

## Who helps if you face a court-martial?

A military defense counsel, at no cost, whatever your rank. In the Army ask for Trial Defense Service; in the Air Force and Space Force for the Area Defense Counsel; in the Navy for the Defense Service Office; in the Marine Corps for the Defense Services Organization; in the Coast Guard for a detailed military defense counsel. You may also hire a civilian lawyer at your own expense. Do this before you answer questions, and before you agree to or object to a summary court-martial.

Related rules on service life are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- UCMJ, 10 U.S.C.: [802, persons subject](https://www.law.cornell.edu/uscode/text/10/802), [816, kinds of courts-martial](https://www.law.cornell.edu/uscode/text/10/816), [818](https://www.law.cornell.edu/uscode/text/10/818), [819](https://www.law.cornell.edu/uscode/text/10/819) and [820, jurisdiction](https://www.law.cornell.edu/uscode/text/10/820), [824a, special trial counsel](https://www.law.cornell.edu/uscode/text/10/824a), [825](https://www.law.cornell.edu/uscode/text/10/825) and [829, members](https://www.law.cornell.edu/uscode/text/10/829), [832, preliminary hearing](https://www.law.cornell.edu/uscode/text/10/832), [843, time limits](https://www.law.cornell.edu/uscode/text/10/843), [852, votes](https://www.law.cornell.edu/uscode/text/10/852), [856, sentencing](https://www.law.cornell.edu/uscode/text/10/856), [866](https://www.law.cornell.edu/uscode/text/10/866) and [869, review](https://www.law.cornell.edu/uscode/text/10/869)
- [Manual for Courts-Martial, United States (2024 edition, PDF)](https://jsc.defense.gov/Portals/99/2024%20MCM%20files/MCM%20%282024%20ed%29%20%282024_01_02%29%20%28adjusted%20bookmarks%29.pdf), R.C.M. 201, 707, 1002, 1003, 1301 and 1303, Part IV, Appendices 12 to 12C
- [Executive Order 14130, 2024 Amendments to the Manual for Courts-Martial (December 20, 2024, PDF)](https://www.govinfo.gov/content/pkg/FR-2024-12-27/pdf/2024-31354.pdf)
- [Executive Order 14103, 2023 Amendments to the Manual for Courts-Martial (July 28, 2023, PDF)](https://www.govinfo.gov/content/pkg/FR-2023-08-02/pdf/2023-16570.pdf)
- [Proposed amendments to the Manual for Courts-Martial, 91 FR 65199 (October 14, 2026)](https://www.govinfo.gov/content/pkg/FR-2026-10-14/html/2026-20893.htm), not in force
- [Army Regulation 27-10, Military Justice (January 8, 2025, administrative revision May 8, 2025, PDF)](https://www.jagcnet.army.mil/Home/assets/pdf/trial-judiciary/AR%2027-10,%20Military%20Justice,%20eff%208%20Jan%202025,%20rev%208%20May%202025.pdf), paragraphs 5-34 and 31-2
- [Commander's Legal Handbook 2025, The Judge Advocate General's Legal Center and School (PDF)](https://tjaglcs.army.mil/Portals/0/Publications/Deskbooks%20and%20Handbooks/Command%20HB%202025%20-%20Final%20for%20Pub%20-%2020250728.pdf)

Last checked: January 1, 2027.
