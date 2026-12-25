---
title: "How Do Insider Threat Programs Defend Against Insider Threats?"
slug: "how-do-insider-threat-programs-defend-against-insider-threats"
subject: "dod-security-training"
volume: 6600
answer: "By intervening early to help individuals with issues. That is the correct option in the 2026 DoD Cyber Awareness Challenge. Insider threat programs exist to deter, detect and mitigate: they pull together security, HR, IT and counterintelligence information, look for risk indicators, and respond with steps such as counseling referrals and security training, not automatic firing or arrest."
updated: "2026-12-27"
publishAt: "2026-12-27T20:15:00.000Z"
metaTitle: "How Do Insider Threat Programs Defend Against Insider Threats?"
metaDescription: "Insider threat programs defend by intervening early to help individuals with issues. Why the other options fail, how a program works and who to report to."
products: ["privacy-screen", "index-cards", "webcam-cover", "security-plus-book"]
figures:
  diagram: {alt: "Five steps of an insider threat program (gather, integrate, review, assess, respond) above a table of the four Cyber Awareness Challenge options, with only 'intervening early to help individuals with issues' marked correct", caption: "What a program does with information, and how the 2026 course options compare. Sources: National Insider Threat Minimum Standards, Section E.1; DISA Cyber Awareness Challenge 2026, Insider Threat.", width: 1600, height: 900}
  infographic: {alt: "Infographic on insider threats: 80% of known U.S. spies in one report showed behavior of security concern, 70% volunteered and 25% had a life crisis; which signs are on the indicator list; eight things SEAD 3 tells cleared people to report about each other; and who to tell in an emergency, in DoD, at a contractor or in another agency", caption: "Warning signs, information sources, reportable actions and reporting routes from the DISA course, the National Insider Threat Policy, SEAD 3 and 32 CFR part 117.", width: 1200, height: 3828}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "You noticed something about a coworker: who do you tell?", "prompt": "Answer 2 to 4 questions. You get the office to contact, what to say and what to leave alone.", "start": "notice", "questions": {"notice": {"question": "What did you notice?", "help": "Pick the closest match. If two fit, take the more urgent one.", "options": [{"label": "A weapon, a threat, or violence that is happening or about to happen", "next": "r911"}, {"label": "Someone talking about suicide or hurting themselves", "next": "selfharm"}, {"label": "Classified or controlled information taken, left out, or asked for without a need-to-know", "next": "info"}, {"label": "Unexplained money, hidden foreign contacts or travel, or hostility toward the U.S.", "next": "employer"}, {"label": "Divorce, debt, heavy drinking or a sudden change in behavior", "next": "stress"}, {"label": "My organization itself seems to be breaking the rules", "next": "rig"}]}, "selfharm": {"question": "Is the person in immediate danger?", "options": [{"label": "Yes, or I can't tell", "next": "r911"}, {"label": "No, but I am worried about them", "next": "r988"}]}, "info": {"question": "Is the information exposed right now?", "help": "For example, a classified page on a printer, or a file sitting on the wrong network.", "options": [{"label": "Yes, it is exposed now", "next": "rspill"}, {"label": "No, it already happened or keeps happening", "next": "employer"}]}, "stress": {"question": "Does the person hold a clearance, and could the problem affect how they protect information?", "help": "SEAD 3 makes some of these signs reportable when they involve another cleared person.", "options": [{"label": "Yes, or I think so", "next": "employer"}, {"label": "No, it looks like a personal hardship with no security sign", "next": "rsupport"}]}, "employer": {"question": "Who do you work for?", "options": [{"label": "DoD, as military or civilian", "next": "rdod"}, {"label": "A cleared contractor", "next": "rcontractor"}, {"label": "Another federal agency", "next": "ragency"}]}}, "results": {"r911": {"badge": "Call 911 now", "tone": "no", "title": "Emergency services or installation security forces", "summary": "Danger to people comes before any insider threat report. DHS says to call 9-1-1 in an emergency.", "steps": ["Get to safety, then call 911 or your installation's emergency number.", "Say who or what you saw, when, where, and why it worries you.", "Tell your supervisor and security office once you are safe.", "Do not try to disarm, detain or question the person."], "url": "https://www.dhs.gov/see-something-say-something/how-to-report-suspicious-activity", "urlLabel": "DHS: how to report suspicious activity"}, "r988": {"badge": "Get help today", "tone": "maybe", "title": "988 Suicide and Crisis Lifeline, then your chain or employee assistance program", "summary": "The lifeline is free and confidential by phone, text or chat. Service members, veterans and their families can press 1 for the Veterans Crisis Line.", "steps": ["Call or text 988 with the person, or on your own to ask how to help.", "Stay with them or keep in contact until someone else is with them.", "Bring in a chaplain, a supervisor you trust or the employee assistance program.", "If danger becomes immediate, call 911."], "url": "https://988lifeline.org/get-help/what-to-expect/", "urlLabel": "988 Lifeline: what to expect"}, "rspill": {"badge": "Secure it first", "tone": "no", "title": "Your security point of contact, immediately", "summary": "Exposed information is a security incident as well as a possible insider threat sign. Contain it first; motive can wait.", "steps": ["Keep other people away from the document or screen.", "Notify your security point of contact right away.", "Do not delete, forward or keep reading a file on the wrong system.", "Describe what you saw without repeating the classified content."], "url": "https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf", "urlLabel": "DISA course: responding to spillage"}, "rdod": {"badge": "Report", "tone": "yes", "title": "Your security office or component insider threat hub", "summary": "DCSA's 2026 guidance for the defense workforce also names your leadership, local law enforcement and the FBI. The hub decides whether the case meets the thresholds for the DoD-wide center, DITMAC.", "steps": ["Write down dates, places and what you saw or heard yourself.", "Tell your security office, supervisor or hub, following your component's policy.", "Report it even if you think someone else already has.", "Do not investigate, follow or search the person, and do not tell them you reported."], "url": "https://www.dcsa.mil/CI-Insider-Threat/DITMAC/", "urlLabel": "DCSA: DITMAC"}, "rcontractor": {"badge": "Report", "tone": "yes", "title": "Your ITPSO or facility security officer (FSO)", "summary": "Every cleared company must have an Insider Threat Program Senior Official. The company passes adverse information to its government security agency, and possible espionage, sabotage or terrorism to the FBI in writing.", "steps": ["Tell the ITPSO or FSO what you observed, with dates.", "Stick to facts: 32 CFR 117.8 says contractors do not report rumor or innuendo.", "If you sit at a government site, ask the FSO whether the host security office needs it too.", "Reports still count after the employee has left the company."], "url": "https://www.ecfr.gov/current/title-32/section-117.8", "urlLabel": "32 CFR 117.8, reporting requirements"}, "ragency": {"badge": "Report", "tone": "yes", "title": "Your agency's insider threat program or security office", "summary": "The national minimum standards tell every agency to run an internal site for cleared employees with reporting instructions and a secure electronic way to report.", "steps": ["Search your intranet for the insider threat program page.", "Report what you saw, when and where.", "If you both hold clearances, check the SEAD 3 list of reportable actions by others.", "Do not look for more evidence on your own."], "url": "https://archive.dni.gov/files/NCSC/documents/Regulations/SEAD-3-Reporting-U.pdf", "urlLabel": "SEAD 3, Section F.3"}, "rsupport": {"badge": "Support first", "tone": "maybe", "title": "The person, their supervisor or the employee assistance program", "summary": "Hardship alone does not make someone a threat. Getting help early is what insider threat programs are meant to achieve, so pointing a coworker to support fits the goal.", "steps": ["Ask how they are doing and mention the assistance program.", "Tell a supervisor if the problem is affecting safety or work.", "Report it if security signs appear, such as mishandled information or unexplained money.", "Keep it private: do not share it around the office."], "url": "https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InsiderThreat.pdf", "urlLabel": "DISA course: Insider Threat"}, "rig": {"badge": "Different channel", "tone": "maybe", "title": "Your Inspector General", "summary": "Waste, fraud, abuse or lawbreaking by an organization is a whistleblower matter, not an insider threat report. The national policy requires programs to respect whistleblower protections.", "steps": ["Contact your agency or component Inspector General.", "Ask how to submit anything classified before you send it.", "Never give classified information to the media or post it online, even to expose wrongdoing."], "url": "https://archive.dni.gov/files/NCSC/documents/nittf/National_Insider_Threat_Policy.pdf", "urlLabel": "National Insider Threat Policy and Minimum Standards"}}, "footnote": "Built by StudyDex from the National Insider Threat Policy and Minimum Standards (2012), SEAD 3 Section F.3, 32 CFR 117.7 and 117.8, the DISA Cyber Awareness Challenge 2026, and DHS, DCSA and 988 Lifeline guidance. It is a study aid. Your organization's own reporting policy comes first."}
faq:
  - q: "What is the goal of an insider threat program?"
    a: "To deter, detect and mitigate the risks associated with insider threats. That was the keyed idea in the 2024 Cyber Awareness Challenge, and it matches Executive Order 13587 and the national minimum standards. Programs are not meant to entrap people, compile statistics or get at-risk employees fired."
  - q: "Is DoDD 5205.16 still the DoD insider threat policy?"
    a: "No. DoD Instruction 5205.16, \"The DoD Insider Threat Program,\" took effect on December 20, 2024, and it reissued and canceled DoD Directive 5205.16 from 2014. Older slides, study sets and contractor plans still cite the directive, so check which one your training uses."
  - q: "Can someone be an insider threat by accident?"
    a: "Yes. The national policy and the DISA course both say an insider may cause harm wittingly or unwittingly. A person who carries classified papers home by mistake, or lets an adversary in by clicking a link, can do real damage with no bad intent. Reporting helps contain it early."
  - q: "What is DITMAC?"
    a: "The DoD Insider Threat Management and Analysis Center. A 2019 Federal Register notice says it was set up to consolidate and analyze insider threat information reported by DoD component programs. It is part of the Defense Counterintelligence and Security Agency. You normally report to your own component's hub, and the hub reports qualifying cases to DITMAC."
  - q: "How often is insider threat awareness training required?"
    a: "For cleared federal employees, within 30 days of starting work or being granted access, then every year, under the national minimum standards. Cleared contractor employees must be trained before they get access to classified information and every year after that, under 32 CFR 117.12(g)."
  - q: "Does going to counseling make you an insider threat?"
    a: "No. The course lists untreated mental health issues as a possible indicator, and offers counseling as one of the ways a program helps. Asking for support is the outcome these programs want. Some clearance holders must report alcohol or drug treatment under SEAD 3, so ask your security office."
---
## How do insider threat programs defend against insider threats?

**By intervening early to help individuals with issues.** That is the option to pick in the 2026 DoD Cyber Awareness Challenge. The course says programs spot people who show risk indicators, then build a response that lowers the risk while reaching a good outcome for the person as well as the organization. Its first example is a referral to counseling.

The other three options sound tough, but none of them describes what a program does:

| 2026 option | Verdict | Why |
|---|---|---|
| Intervening early to help individuals with issues | **Correct** | Matches the course's "holistic mitigation responses," such as counseling referrals and security training |
| Imprisoning anyone who exhibits a threat indicator | Wrong | An indicator is not a crime, and programs refer cases to law enforcement; they do not jail anyone |
| Terminating anyone who exhibits a threat indicator | Wrong | The national standards describe responses such as an inquiry to clarify or resolve the matter |
| Restricting individuals' access to government resources | Wrong | Limiting access can follow in one case, but it is not how a program defends the workforce as a whole |

The question changes between versions. The 2024 course asked for the *goal* of a program, and the answer there was to deter, detect and mitigate the risks associated with insider threats. Both answers describe the same job: the 2024 version names the goal, the 2026 version names the method.

Some study pages answer that programs gather information from many sources and analyze it for indicators. That is accurate, and it is the detection half of the work, but it is not one of the four choices in the 2026 question.

## What is an insider threat?

An insider threat is the risk that someone with authorized access will use it, wittingly or unwittingly, to harm national security. The person can be an employee, a service member or a contractor. Clearance level does not matter, and neither does intent.

{{figure:diagram}}

Four official definitions agree on access and differ on scope:

| Source | Who counts as an insider | What the harm covers |
|---|---|---|
| National Insider Threat Policy (2012) | Anyone with authorized access to a U.S. Government resource: people, facilities, information, equipment, networks or systems | Espionage, terrorism, unauthorized disclosure, loss of resources or capabilities |
| FY 2017 defense authorization act, Sec. 951 (DoD) | Anyone who has, *or once had*, authorized access to DoD information, facilities, networks, people or resources | Used for DoD component programs |
| DISA Cyber Awareness Challenge 2026 | Someone using authorized access | Adds data modification and kinetic actions, such as violence |
| CISA (2024), for any organization | Someone with access *or special understanding* of the organization | Malicious, complacent and unintentional acts |

The second row matters at work: a former employee can still be an insider. For a course scenario built on the accidental kind, see [whether the sanitation worker's photo is an insider threat](/study-guides/it-cybersecurity/william-is-a-sanitation-worker-at-a-dod-facility).

## How does an insider threat program work?

A program gathers, integrates, reviews, assesses and responds. Those five verbs come from Section E.1 of the national minimum standards. No single office sees the whole picture, so the program, often called a hub, combines small pieces that look harmless apart.

| Source | What it can give the program |
|---|---|
| Security and counterintelligence | Personnel security files, facility access records, security violations, travel and foreign contact reports |
| Information assurance (IT security) | Access levels, audit data, print logs, unauthorized use of removable media |
| Human resources | Disciplinary files, payroll and voucher files, outside work requests |
| User activity monitoring | Unusual activity on classified networks |
| Coworkers | What no log records: stress, hostility, odd questions, rule-breaking |

The same standards set limits. Programs must be built with legal, privacy and civil liberties officials, must respect whistleblower protections, and must restrict who can open the records. Users are told about monitoring through signed agreements and network banners.

In DoD, component hubs send qualifying cases to DITMAC, the department-wide analysis center. That step has been a weak point. In a 2022 audit, the DoD Inspector General found that 85 of 200 incidents that met a reporting threshold had not been sent to DITMAC.

## Which rules require insider threat programs?

Executive Order 13587 is the root. It told agencies that operate or access classified networks to run an insider threat detection and prevention program. The other rules below carry that order into DoD offices and cleared companies.

| Rule | Date | What it does |
|---|---|---|
| Executive Order 13587 | October 7, 2011 | Requires agency programs; creates the national task force |
| National Insider Threat Policy and Minimum Standards | November 21, 2012 | Sets the baseline: senior official, analysis, monitoring, training |
| 32 CFR 117.7(d), the NISPOM rule | In force | Cleared contractors must gather, integrate and report insider threat information |
| SEAD 3 | June 12, 2017 | Lists what cleared people must report about themselves and each other |
| DoDI 5205.16 | December 20, 2024 | Current DoD program policy; replaced DoDD 5205.16 |
| DCSA Industrial Security Letter 2026-01 | May 20, 2026 | Current DCSA guidance for contractor programs |

A contractor program is led by an Insider Threat Program Senior Official (ITPSO). If the ITPSO is not also the facility security officer, 32 CFR 117.7(b)(4) requires the officer to be part of the program.

## What are potential insider threat indicators?

An indicator is a behavior or event worth a report, not proof of anything. The DISA course cites one report on known U.S. spies: 80% had shown behavior of security concern, and 25% had gone through a life crisis. People nearby often had something to notice.

- **Life stress:** divorce or a death, financial trouble, alcohol misuse, *untreated* mental health issues.
- **Behavior:** hostility, constant conflict, abrupt personality changes, criminal conduct.
- **Money and foreign ties:** sudden wealth, *unreported* foreign contact or travel, divided loyalty.
- **Information:** mishandling classified material, asking for things without a need-to-know, taking devices into prohibited areas.

The words in italics decide exam questions. Foreign travel that was reported and treatment that someone sought are not on the list. Cleared people also have to report some of their own life events; see [which information must be reported](/study-guides/government-civics/which-of-the-following-information-must-be-reported).

Many insiders cause harm without meaning to, and a screen left in view is a simple way to do it. When you work with unclassified material in public, a filter narrows who can read it. It does not make a location or device approved for controlled work.

{{product:privacy-screen}}

## Who should you report an insider threat to?

Report to the office your organization's insider threat policy names. For DoD staff that is usually the security office, a supervisor or the component hub. For cleared contractors it is the ITPSO or facility security officer. Call 911 first if anyone is in danger. The tool at the top of this page picks the route for you.

If you hold a clearance, reporting is a duty. SEAD 3, Section F.3 lists eight things you must raise about another cleared person:

1. Unwillingness to follow rules or cooperate with security
2. Unexplained affluence or excessive debt
3. Alcohol abuse
4. Illegal drug use or misuse
5. Apparent mental health issues that may affect protecting information
6. Criminal conduct
7. Activity that raises doubt about continued eligibility
8. Misuse of government property or information systems

Give facts: who, what, when, where and why it concerned you. Then stop. Do not search a desk, follow the person or warn them. If the sign is a file on the wrong network, treat it as [spillage](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-spillage) and secure it first. If it is an unapproved thumb drive, the [removable media rules](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-removable-media-and-portable) explain why it matters.

To prepare for the course, put one indicator on each card, with "report" or "not on the list" on the back. The [DoD security training hub](/study-guides/dod-security-training) has guides for the related topics.

{{product:index-cards}}

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Insider Threat (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InsiderThreat.pdf)
- [DISA, Cyber Awareness Challenge 2026 knowledge check](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pages/disacac01_05.html) and the [2024 version (Internet Archive copy)](https://web.archive.org/web/20240301040750/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2024/pages/disacac01_05.html)
- [Executive Order 13587 (Federal Register, October 13, 2011)](https://www.federalregister.gov/documents/2011/10/13/2011-26729/structural-reforms-to-improve-the-security-of-classified-networks-and-the-responsible-sharing-and)
- [National Insider Threat Policy and Minimum Standards (November 21, 2012)](https://archive.dni.gov/files/NCSC/documents/nittf/National_Insider_Threat_Policy.pdf)
- [Security Executive Agent Directive 3, Section F.3](https://archive.dni.gov/files/NCSC/documents/Regulations/SEAD-3-Reporting-U.pdf)
- [32 CFR 117.7](https://www.ecfr.gov/current/title-32/section-117.7), [117.8](https://www.ecfr.gov/current/title-32/section-117.8) and [117.12](https://www.ecfr.gov/current/title-32/section-117.12), NISPOM rule (eCFR)
- [DoDI 5205.16, The DoD Insider Threat Program (December 20, 2024)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520516p.pdf)
- [DCSA Industrial Security Letter 2026-01, Insider Threat (May 20, 2026)](https://www.dcsa.mil/Portals/128/Documents/CTP/tools/DCSA_ISL_Insider%20Threat%202026-01%20v2.pdf)
- [DoD, DITMAC and Component Insider Threat Records System, 84 FR 10803 (March 22, 2019)](https://www.govinfo.gov/content/pkg/FR-2019-03-22/html/2019-05540.htm)
- [DCSA, DITMAC](https://www.dcsa.mil/CI-Insider-Threat/DITMAC/)
- [DoD Inspector General, DODIG-2022-141, Audit of DoD Component Insider Threat Reporting to DITMAC (September 2022)](https://media.defense.gov/2022/Sep/30/2003088395/-1/-1/1/DODIG-2022-141.PDF)
- [CISA, Insider Threats 101 (July 2024)](https://www.cisa.gov/sites/default/files/2024-07/insider-threat-101-fact-sheet_07-29-2024_508.pdf)

Last checked: December 23, 2026.
