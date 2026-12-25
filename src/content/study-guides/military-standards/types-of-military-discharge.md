---
title: "Types of Military Discharge and What Each One Means for VA Benefits"
slug: "types-of-military-discharge"
subject: "military-standards"
volume: 8100
publishAt: "2027-02-02T14:32:00.000Z"
updated: "2027-02-02"
answer: "The five types of military discharge people usually mean are honorable, general, other than honorable, bad conduct and dishonorable. Commanders give the first three; only a court-martial gives the last two. Entry-level separations are uncharacterized, and officers are dismissed instead. Honorable and general discharges open most VA benefits. A dishonorable discharge closes nearly all of them."
metaTitle: "Types of Military Discharge: What Each One Means"
metaDescription: "Types of military discharge from honorable to dishonorable: who gives each one, which VA benefits it opens, the law behind it, and a decision tool."
products: ["fireproof-box", "index-cards", "highlighters", "cross-cut-shredder"]
figures:
  diagram: {"alt": "Table of seven military discharge types showing who gives each one and what it means for the GI Bill and for VA compensation, health care and home loans: honorable is open to all, general is open except the GI Bill, other than honorable and special court-martial bad conduct are decided by VA, and general court-martial bad conduct, dishonorable and dismissal are barred", "caption": "Who gives each discharge and what it opens at VA. Source: CRS R48907 (April 2026), 38 U.S.C. 3311 and 5303, 38 CFR 3.12.", "width": 1600, "height": 900}
  infographic: {"alt": "Military discharge infographic: how a VA character of discharge decision works in four steps, the bars that can and cannot be lifted by compelling circumstances, the three changes made by the June 2024 rule, care that is open without an honorable discharge, and where to get free help", "caption": "How VA decides, which bars can be lifted, and what help is open in the meantime. Compiled from 38 CFR 3.12, 38 U.S.C. 1720D, 1720I and 1720J, and CRS R48907.", "width": 1200, "height": 3464}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 38 CFR 3.12, 38 U.S.C. 3011, 3311, 3702 and 5303, and CRS report R48907 of April 15, 2026. General information, not legal advice."
  props: {"title": "What does this discharge mean for VA benefits?", "prompt": "Start with the character of service on the DD Form 214, then pick what you want to know.", "start": "q1", "questions": {"q1": {"question": "What is the character of service?", "help": "On a DD Form 214 this is the \"Character of Service\" block.", "options": [{"label": "Honorable", "next": "r_hon"}, {"label": "General (under honorable conditions)", "next": "q_gen"}, {"label": "Under other than honorable conditions", "next": "q_oth"}, {"label": "Bad conduct", "next": "q_bcd"}, {"label": "Dishonorable, or an officer's dismissal", "next": "r_dd"}, {"label": "Uncharacterized or entry-level", "next": "q_unc"}]}, "q_gen": {"question": "Which benefit do you want to know about?", "help": "A general discharge is binding on VA, but the GI Bill has its own rule.", "options": [{"label": "GI Bill education benefits", "next": "r_gen_gi"}, {"label": "Compensation, health care, home loan or burial", "next": "r_gen"}]}, "q_oth": {"question": "Which benefit do you want to know about?", "help": "VA makes its own decision on most of these.", "options": [{"label": "GI Bill education benefits", "next": "r_oth_gi"}, {"label": "Compensation, health care, home loan or burial", "next": "q_why"}, {"label": "Urgent mental health care, or care after sexual trauma", "next": "r_urgent"}]}, "q_why": {"question": "How did the discharge come about?", "help": "The reason decides whether a legal bar applies. Pick \"not sure\" if the papers are unclear.", "options": [{"label": "Accepted instead of trial by general court-martial", "next": "r_lieu"}, {"label": "AWOL for 180 days or more in a row", "next": "r_awol"}, {"label": "Another reason, or not sure", "next": "r_case"}]}, "q_bcd": {"question": "Which court-martial gave the bad conduct discharge?", "help": "The court-martial order names the court.", "options": [{"label": "Special court-martial", "next": "r_spcm"}, {"label": "General court-martial", "next": "r_gcm"}, {"label": "Not sure", "next": "r_unsure"}]}, "q_unc": {"question": "What kind of uncharacterized separation was it?", "help": "VA treats these three groups in two different ways.", "options": [{"label": "Entry-level separation", "next": "r_els"}, {"label": "Void enlistment, or dropped from the rolls", "next": "r_void"}]}}, "results": {"r_hon": {"badge": "Usually yes", "tone": "yes", "title": "Honorable: every VA benefit is open, if you meet its other rules", "summary": "The character of discharge test is met for all VA benefits, including the GI Bill. Length of service and other conditions still apply.", "steps": ["Check the minimum service rule in 38 U.S.C. 5303A.", "Apply for each benefit with a copy of the DD Form 214."], "url": "https://www.everycrsreport.com/reports/R48907.html", "urlLabel": "See the CRS benefit table"}, "r_gen_gi": {"badge": "Usually no", "tone": "no", "title": "General: the GI Bill normally needs an honorable discharge", "summary": "The Post-9/11 GI Bill requires service characterized as honorable under 38 U.S.C. 3311(c), and the Montgomery GI Bill has the same rule in 38 U.S.C. 3011.", "steps": ["If you left because of a service-connected disability, read 38 CFR 21.9520(b), which has a separate rule.", "An upgrade to honorable can open the GI Bill.", "Ask an accredited representative to look at every period of service you have."], "url": "https://www.law.cornell.edu/uscode/text/38/3311", "urlLabel": "Read 38 U.S.C. 3311"}, "r_gen": {"badge": "Usually yes", "tone": "yes", "title": "General: most VA benefits are open", "summary": "A discharge under honorable conditions is binding on VA under 38 CFR 3.12(a). You still have to meet the rules of each benefit.", "steps": ["Apply directly. No character of discharge review is needed.", "For a home loan, apply to VA for the certificate of eligibility under 38 U.S.C. 3702(c)."], "url": "https://www.ecfr.gov/current/title-38/section-3.12", "urlLabel": "Read 38 CFR 3.12"}, "r_oth_gi": {"badge": "No", "tone": "no", "title": "Other than honorable: the GI Bill is closed unless the discharge is upgraded", "summary": "38 U.S.C. 3311 and 3011 ask for honorable service. A favorable VA decision on other benefits does not change that.", "steps": ["An earlier period of service that ended honorably may count on its own.", "Look at a discharge upgrade."], "url": "https://www.law.cornell.edu/uscode/text/38/3311", "urlLabel": "Read 38 U.S.C. 3311"}, "r_lieu": {"badge": "Barred, with an exception for care", "tone": "maybe", "title": "Discharge in place of a general court-martial", "summary": "38 CFR 3.12(d)(1) bars most benefits, and the compelling circumstances exception does not apply here. Care for a disability that began in service can still be open under 38 CFR 3.360.", "steps": ["Apply for health care for the service-connected condition.", "An upgrade from a discharge review board can lift this bar under 38 CFR 3.12(h)."], "url": "https://www.ecfr.gov/current/title-38/section-3.12", "urlLabel": "Read 38 CFR 3.12(d)"}, "r_awol": {"badge": "Barred unless VA finds good reasons", "tone": "maybe", "title": "AWOL for 180 days or more", "summary": "This is a bar in the law itself, 38 U.S.C. 5303(a). VA can set it aside when compelling circumstances explain the absence, such as mental health, combat hardship, sexual assault or family duties.", "steps": ["Write down why the absence happened and collect records.", "Ask VA for a character of discharge decision."], "url": "https://www.ecfr.gov/current/title-38/section-3.12", "urlLabel": "Read 38 CFR 3.12(c) and (e)"}, "r_case": {"badge": "VA decides", "tone": "maybe", "title": "Other than honorable: VA looks at the facts of your case", "summary": "VA decides whether the service was \"other than dishonorable\" for its own purposes. Since June 25, 2024 more people can ask for the compelling circumstances exception.", "steps": ["Apply for the benefit. That starts the review, which can take up to a year.", "Send service records, medical records and statements with the claim.", "Free help: an accredited Veterans Service Organization representative."], "url": "https://www.benefits.va.gov/benefits/character_of_discharge.asp", "urlLabel": "Read the VA page on discharge"}, "r_urgent": {"badge": "Often yes", "tone": "yes", "title": "Mental health and sexual trauma care have their own rules", "summary": "38 U.S.C. 1720I, 1720J and 1720D open some care to former service members without an honorable or general discharge. A dishonorable discharge or a court-martial discharge is excluded from 1720I.", "steps": ["In a crisis, dial 988 and press 1 for the Veterans Crisis Line.", "Go to or call a VA medical center or Vet Center and ask about eligibility."], "url": "https://www.law.cornell.edu/uscode/text/38/1720I", "urlLabel": "Read 38 U.S.C. 1720I"}, "r_spcm": {"badge": "VA decides", "tone": "maybe", "title": "Bad conduct from a special court-martial", "summary": "This one is not automatically barred. VA reviews it like an other than honorable discharge for compensation, pension, health care and home loans. The GI Bill stays closed.", "steps": ["Apply and include the court-martial order.", "Some housing programs for homeless veterans are open under 38 U.S.C. 2002(b)."], "url": "https://www.everycrsreport.com/reports/R48907.html", "urlLabel": "See the CRS benefit table"}, "r_gcm": {"badge": "Barred", "tone": "no", "title": "Bad conduct from a general court-martial", "summary": "A sentence of a general court-martial is a bar in the law, 38 U.S.C. 5303(a). VA can look past it only if it finds the person was insane at the time of the offense.", "steps": ["An earlier honorable period of service may still carry its own benefits.", "A correction board can set the bar aside under 38 CFR 3.12(f)."], "url": "https://www.law.cornell.edu/uscode/text/38/5303", "urlLabel": "Read 38 U.S.C. 5303"}, "r_unsure": {"badge": "Find out first", "tone": "maybe", "title": "The court matters more than the discharge", "summary": "A special court-martial leaves the case to VA. A general court-martial closes it. The court-martial order shows which one it was.", "steps": ["Ask the National Archives for your personnel file.", "Bring the order to an accredited representative."], "url": "https://www.va.gov/get-help-from-accredited-representative/", "urlLabel": "Find an accredited representative"}, "r_dd": {"badge": "Barred", "tone": "no", "title": "Dishonorable discharge or dismissal", "summary": "Both come only from a general court-martial, and 38 U.S.C. 5303(a) bars VA benefits based on that service.", "steps": ["An earlier honorable period of service may still carry its own benefits.", "VA can give emergency care on humanitarian grounds under 38 U.S.C. 1784. It may bill for it."], "url": "https://www.law.cornell.edu/uscode/text/38/5303", "urlLabel": "Read 38 U.S.C. 5303"}, "r_els": {"badge": "Not barred by the discharge", "tone": "maybe", "title": "Entry-level separation", "summary": "VA treats this type as \"other than dishonorable\" under 38 CFR 3.12(l)(1). The short time in service is the real limit, because many benefits need a minimum period.", "steps": ["For an injury or illness from training, file a disability claim.", "Check the minimum service rule and its exceptions in 38 U.S.C. 5303A."], "url": "https://www.ecfr.gov/current/title-38/section-3.12", "urlLabel": "Read 38 CFR 3.12(l)"}, "r_void": {"badge": "VA decides", "tone": "maybe", "title": "Void enlistment or dropped from the rolls", "summary": "VA looks at the facts around the separation under 38 CFR 3.12(l)(2) and (3).", "steps": ["Apply, and send the separation papers with the claim."], "url": "https://www.ecfr.gov/current/title-38/section-3.12", "urlLabel": "Read 38 CFR 3.12(l)"}}, "footnote": "General information, not legal advice. StudyDex is not a government site, and VA or the service makes the decision. Read from the law on December 25, 2026."}
faq:
  - q: "What is the difference between a general and an honorable discharge?"
    a: "Both are given by a command and both count as honorable conditions for VA. An honorable discharge says the service met the standards. A general discharge says it was honest and faithful, with some negative points. The biggest practical difference is education: the Post-9/11 and Montgomery GI Bills normally need an honorable discharge."
  - q: "Is a dishonorable discharge the same as a bad conduct discharge?"
    a: "No. A dishonorable discharge can come only from a general court-martial. A bad conduct discharge can come from a special or a general court-martial and is the less severe of the two. For VA the court decides: a bad conduct discharge from a general court-martial is barred in the same way as a dishonorable one."
  - q: "Can an officer get a dishonorable discharge?"
    a: "An officer is dismissed instead. A dismissal is adjudged by a general court-martial and is treated as the equivalent of a dishonorable discharge, including for VA benefits and for the federal firearms rule. An officer who resigns for the good of the service to avoid trial is also barred from VA benefits by 38 U.S.C. 5303(a)."
  - q: "Does a VA decision change your discharge?"
    a: "No. When VA finds that a discharge was other than dishonorable for its purposes, that opens VA benefits only. The DD Form 214 stays as it is, and the armed forces do not have to follow the decision. Changing the discharge itself needs a request to the discharge review board or correction board of your service."
  - q: "Do bad conduct discharges turn into general discharges after six months?"
    a: "No rule does that. A discharge does not improve with time. It changes only when a review board or correction board grants a request, and a discharge review board cannot review a sentence of a general court-martial. Requests to a review board must be made within 15 years of the discharge."
  - q: "What does character of service mean on a DD Form 214?"
    a: "It is the block that records how the service judged your conduct during that period: honorable, under honorable conditions (general), under other than honorable conditions, bad conduct, dishonorable or uncharacterized. VA, schools and employers read that line, so check it for errors before you leave the service."
---

Military discharges fall into two groups: administrative ones, which a commander approves, and punitive ones, which only a court-martial can give. VA then applies its own rule, 38 CFR 3.12, in the form that has been in force since June 25, 2024. That version replaced a stricter one and opened the door for more people with an other than honorable discharge.

This page is general information, not legal advice. Help from an accredited Veterans Service Organization (VSO) is free, and the link is at the end.

## What are the types of military discharge?

There are five characterizations that people usually mean: honorable, general, other than honorable, bad conduct and dishonorable. Two more are often forgotten. An entry-level separation carries no characterization at all, and an officer cannot get a dishonorable discharge but can be dismissed by a general court-martial.

| Type | Who gives it | What it says about the service |
|---|---|---|
| Honorable | Command (administrative) | Service generally met the standards of conduct and performance |
| General (under honorable conditions) | Command (administrative) | Service was honest and faithful, and the positive side outweighs the negative |
| Other than honorable (OTH) | Command (administrative) | Conduct departed significantly from what is expected. The member can normally ask for a board first. |
| Uncharacterized, entry-level separation | Command (administrative) | The process began during entry-level status, so no judgment is made |
| Bad conduct (BCD) | Special or general court-martial | A punishment for an enlisted member after a conviction |
| Dishonorable (DD) | General court-martial only | The most severe discharge for an enlisted member |
| Dismissal | General court-martial only | The officer's counterpart of a dishonorable discharge |

The first four come from DoD Instruction 1332.14, which covers enlisted separations. Officers are separated under DoD Instruction 1332.30. The court-martial limits are in the UCMJ: Article 19 says that a special court-martial may not give a dishonorable discharge or a dismissal.

## Which VA benefits does each type of discharge open?

An honorable discharge opens every VA benefit whose other rules you meet. A general discharge opens almost all of them except the GI Bill. An OTH discharge and a bad conduct discharge from a special court-martial go to VA for a decision. A dishonorable discharge, and any discharge from a general court-martial, closes nearly everything.

{{figure:diagram}}

"VA decides" below means that VA makes a character of discharge determination on the facts of the case.

| Benefit | Honorable | General | OTH | BCD, special court-martial | BCD (general court-martial) or DD | Rule |
|---|---|---|---|---|---|---|
| Disability compensation | Yes | Yes | VA decides | VA decides | No | 38 U.S.C. 101(2); 38 CFR 3.12 |
| VA health care | Yes | Yes | VA decides | VA decides | No | 38 U.S.C. 101(2); 38 CFR 3.12 |
| Care for a service-connected condition only | Yes | Yes | Yes, unless a bar in 3.12(c) applies | Not under this rule | No | 38 CFR 3.360 |
| Post-9/11 GI Bill | Yes | No | No | No | No | 38 U.S.C. 3311(c) |
| Montgomery GI Bill | Yes | No | No | No | No | 38 U.S.C. 3011(a)(3) |
| Home loan | Yes | Yes | VA decides | VA decides | No | 38 U.S.C. 3702(c) |
| Burial in a national cemetery | Yes | Yes | VA decides | VA decides | No | 38 U.S.C. 2402; 38 CFR 38.620 |
| Homeless veteran housing programs | Yes | Yes | Yes | Yes | No | 38 U.S.C. 2002(b) |

Two cautions. Most benefits also ask for a minimum period of service under 38 U.S.C. 5303A. And there is one narrow GI Bill route for a person released because of a service-connected disability, in 38 CFR 21.9520(b), so ask before you assume a general discharge closes that door.

People who served more than once should look at each period separately. A period that ended honorably can carry its own benefits even if a later one ended badly.

Keep the original DD Form 214 and any court-martial order somewhere fire and water cannot reach. Every one of these decisions starts with those papers.

{{product:fireproof-box}}

## What is a dishonorable discharge?

A dishonorable discharge is a punishment that only a general court-martial can give, after a conviction for a serious offense. It bars VA benefits based on that period of service under 38 U.S.C. 5303(a). For officers, a dismissal by a general court-martial has the same effect.

It also has a consequence outside VA. Federal law, 18 U.S.C. 922(g)(6), bars firearm possession by anyone discharged under dishonorable conditions. The definition in 27 CFR 478.11 limits that to a dishonorable discharge or a dismissal adjudged by a general court-martial, and says that a bad conduct discharge is not included.

A bad conduct discharge is a step below. It can come from either court, and the court is what matters for VA. From a special court-martial the case is open for VA to review. From a general court-martial it is barred, exactly like a dishonorable discharge. Offenses differ too: failure to obey an order under [UCMJ Article 92](/study-guides/dod-security-training/ucmj-article-92) has its own maximum punishments, and a discharge is possible for only some of them.

## Can you get VA benefits with an other than honorable discharge?

Often, yes. VA reported in April 2024 that over ten years it had approved care or benefits for 75 percent of the former service members in this group who applied, more than 57,000 people. VA first checks for a bar in the law, then for a bar in its own regulation, then for reasons that outweigh the bar.

- **Bars in the law:** desertion, a general court-martial sentence, an officer's resignation for the good of the service, AWOL for 180 days or more in a row, and two rarer cases (a conscientious objector who refused duty, and an alien who asked for release in wartime).
- **Bars in the regulation:** a discharge accepted in place of a general court-martial, mutiny or spying, an offense involving moral turpitude, and willful and persistent misconduct.
- **Compelling circumstances:** VA weighs the length and quality of service, mental and physical health, combat hardship, sexual assault, duress, family duties and age. This can lift the AWOL, moral turpitude and persistent misconduct bars.

The 2024 rule made three changes. It extended the compelling circumstances exception to misconduct, it defined "persistent" with time limits (two years for minor misconduct, five years for more serious misconduct), and it removed an old bar based on homosexual acts. A VA decision is for benefits only and never changes the DD Form 214.

## What help is open without a good discharge?

Some care does not wait for a character of discharge decision. Emergency suicide care and mental health care have their own laws, and so does care after military sexual trauma.

| Help | Who can use it | Rule |
|---|---|---|
| Mental health care | Discharge that was not honorable, but not dishonorable and not by court-martial, with more than 100 days of service and a combat or contingency deployment, or military sexual trauma | 38 U.S.C. 1720I |
| Emergency suicide care | The same group, and all veterans: up to 30 days inpatient or 90 days outpatient, at no cost | 38 U.S.C. 1720J |
| Care after military sexual trauma | Veterans and the group in the first row, whatever their duty status was at the time | 38 U.S.C. 1720D |

If you or someone near you is in crisis, dial 988 and press 1 for the Veterans Crisis Line. You do not have to be enrolled in VA health care.

## What is an uncharacterized discharge?

It is an entry-level separation, given when the separation process starts early in a first enlistment. It is neither good nor bad. DoD Instruction 1332.14, last issued on August 1, 2024, sets entry-level status at the first 365 days of continuous active service. The period was 180 days until December 23, 2022, so older pages still show the shorter number.

For VA, an entry-level separation counts as "other than dishonorable" under 38 CFR 3.12(l). The usual obstacle is time in service, not the label. An injury from training can still support a disability claim.

## What can you do about a bad discharge?

Do two things, and do them side by side. Apply to VA for the benefit you need, because VA makes its own decision and tells people with these discharges to apply. At the same time, look at a discharge upgrade, which is a separate request to your service. Our page on [who approves a discharge upgrade](/study-guides/government-civics/authority-to-upgrade-a-discharge-is-approved-by-what-authority) explains the boards and their deadlines.

An accredited VSO representative works on VA benefit claims for free. Accredited attorneys and claims agents may charge. VA has a search tool for all of them, and you appoint a VSO with VA Form 21-22.

If you are still serving, collect your records before you leave. That includes evaluations, medical records and your last [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement). Other rules on service life are in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [Congressional Research Service, Military Discharges: Character of Service and Eligibility for VA Benefits, R48907 (April 15, 2026)](https://www.everycrsreport.com/reports/R48907.html)
- [38 CFR 3.12, Benefit eligibility based on character of discharge (as amended from June 25, 2024)](https://www.ecfr.gov/current/title-38/section-3.12)
- [VA final rule, Update and Clarify Regulatory Bars to Benefits Based on Character of Discharge, 89 FR 32361 (April 26, 2024)](https://www.federalregister.gov/documents/2024/04/26/2024-09012/update-and-clarify-regulatory-bars-to-benefits-based-on-character-of-discharge)
- [VA, Applying for Benefits and Your Character of Discharge](https://www.benefits.va.gov/benefits/character_of_discharge.asp)
- [VA press release on the 2024 rule (April 25, 2024)](https://news.va.gov/press-room/va-rule-amending-regulations-discharge-determinations/)
- 38 U.S.C. [101](https://www.law.cornell.edu/uscode/text/38/101), [1720D](https://www.law.cornell.edu/uscode/text/38/1720D), [1720I](https://www.law.cornell.edu/uscode/text/38/1720I), [1720J](https://www.law.cornell.edu/uscode/text/38/1720J), [2002](https://www.law.cornell.edu/uscode/text/38/2002), [2402](https://www.law.cornell.edu/uscode/text/38/2402), [3011](https://www.law.cornell.edu/uscode/text/38/3011), [3311](https://www.law.cornell.edu/uscode/text/38/3311), [3702](https://www.law.cornell.edu/uscode/text/38/3702), [5303](https://www.law.cornell.edu/uscode/text/38/5303) and [5303A](https://www.law.cornell.edu/uscode/text/38/5303A)
- [38 CFR 3.360](https://www.ecfr.gov/current/title-38/section-3.360) and [38 CFR 21.9520](https://www.ecfr.gov/current/title-38/section-21.9520)
- [DoD Instruction 1332.14, Enlisted Administrative Separations (August 1, 2024, PDF)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/133214p.pdf)
- [Earlier version of DoD Instruction 1332.14 with the change from 180 to 365 days (Change 7, June 23, 2022, PDF copy)](https://assets.aclu.org/live/uploads/2024/10/DODI-1332.14-2022-v2-1.pdf)
- [10 U.S.C. 819 (UCMJ Article 19), special courts-martial](https://www.law.cornell.edu/uscode/text/10/819)
- [10 U.S.C. 1553, review of discharge or dismissal](https://www.law.cornell.edu/uscode/text/10/1553)
- [18 U.S.C. 922(g)(6)](https://www.law.cornell.edu/uscode/text/18/922) and [27 CFR 478.11, definition of discharged under dishonorable conditions](https://www.law.cornell.edu/cfr/text/27/478.11)
- [VA, Get help from an accredited representative](https://www.va.gov/get-help-from-accredited-representative/)

Last checked: December 25, 2026.
