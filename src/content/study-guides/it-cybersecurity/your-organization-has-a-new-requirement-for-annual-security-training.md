---
title: "Your Organization Has a New Requirement for Annual Security Training: Is Tracking It by SSN Compliant?"
slug: "your-organization-has-a-new-requirement-for-annual-security-training"
subject: "it-cybersecurity"
volume: 1200
answer: "No, it is not compliant. Using employee Social Security Numbers as record identifiers to track annual security training breaks PII safeguarding procedures. DoDI 1000.30 tells all DoD personnel to reduce or eliminate SSN use wherever possible, and the DoD ID number is the standard substitute. A training log does not need an SSN, so it should not hold one."
updated: "2026-12-15"
publishAt: "2026-07-28T13:18:23.211Z"
metaTitle: "New Requirement for Annual Security Training: No SSNs"
metaDescription: "No. Tracking annual security training by employee SSN is not compliant with PII safeguarding; use the DoD ID number. The rules behind the answer."
products: ["cross-cut-shredder", "privacy-screen", "fireproof-box"]
figures:
  diagram: {alt: "Decision diagram for the annual security training question: tracking completion by SSN is not compliant, with a table comparing identifiers such as the full SSN, a truncated SSN and the DoD ID number", caption: "Why an SSN fails as a training-record identifier and what to use instead. Sources: DoDI 1000.30, DISA Cyber Awareness Challenge 2026, Identifying and Safeguarding PII course.", width: 1600, height: 900}
  infographic: {alt: "Infographic on protecting PII in a training roster: the Privacy Act safeguard duty, the DoD SSN reduction policy, the DoD ID number limit, sharing, email and storage rules, and the most common cause of PII breaches", caption: "Protecting PII in training records, from the Privacy Act, DoDI 1000.30 and the DoD Cyber Awareness Challenge 2026.", width: 1200, height: 2893}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "Your organization has a new requirement for annual security training. To track training completion, it uses employee Social Security Numbers as record identifiers. Is this compliant with PII safeguarding procedures?", "options": ["Yes", "No"], "correct": [1], "explanation": "No. DoDI 1000.30 directs all DoD personnel to reduce or eliminate the use of SSNs wherever possible, and the DoD ID number is the standard substitute in DoD business processes. Confirming that someone finished a course does not require an SSN, so putting one in the tracker only adds risk."}
faq:
  - q: "Why shouldn't SSNs be used as record identifiers?"
    a: "An SSN is permanent, it unlocks financial and benefit records, and the person cannot simply change it after a breach. DoDI 1000.30 therefore tells DoD personnel to reduce or eliminate SSN use wherever possible. Using it only to label who finished a course puts high-risk PII in a file that never needed it."
  - q: "What can replace the SSN in DoD records?"
    a: "The DoD ID number, also called the EDI-PI, is the primary substitute DoD policy names for the SSN in internal business processes. It is not used in place of the SSN where a law requires the SSN. The DoD ID number is still personal information, so it still needs access controls and care."
  - q: "Is the last four of the SSN acceptable instead?"
    a: "No. DoDI 1000.30 counts the SSN in any form as SSN use, including truncated, masked, partially masked, encrypted or disguised SSNs. Swapping the full number for the last four digits does not make a training tracker compliant; replacing it with a non-SSN identifier does."
  - q: "What course has the annual security training SSN question?"
    a: "It comes from the DoD course Identifying and Safeguarding Personally Identifiable Information (PII), which the DoD Cyber Exchange lists as version 6.0, about 60 minutes, hosted on Joint Knowledge Online. Older versions carried the course code DS-IF101.06. The question appears in its check on PII handling."
  - q: "Is a training roster with names PII?"
    a: "Yes. PII is information that can distinguish or trace a person's identity, alone or combined with other linked information. A roster of names plus completion dates is PII, and adding SSNs, birth dates or home addresses raises the harm a breach would cause. The Cyber Awareness Challenge also lists PII as a category of CUI."
  - q: "How should you send a spreadsheet that contains PII?"
    a: "Only between Government email accounts, encrypted and digitally signed when possible, according to the Cyber Awareness Challenge. Never use a personal email account for PII. The course notes that failure to encrypt email containing PII is the most commonly reported cause of PII breaches."
---
## The answer: is tracking annual security training by SSN compliant?

**No.** Using employee Social Security Numbers as record identifiers to track annual security training is not compliant with PII safeguarding procedures. The task, confirming who finished a course, does not need an SSN. DoD policy in DoDI 1000.30 tells all DoD personnel to reduce or eliminate SSN use wherever possible, and the DoD ID number exists to replace it.

This question comes from the DoD course Identifying and Safeguarding Personally Identifiable Information (PII), which the DoD Cyber Exchange lists as version 6.0 on Joint Knowledge Online. Older versions carried the code DS-IF101.06. The options are Yes and No.

Why "Yes" is wrong, even though the organization had a good reason to track training:

- **The purpose does not justify the data.** A training tracker only has to tell one employee from another. An SSN does that, but so does a less sensitive identifier.
- **"Any form" still counts.** DoDI 1000.30 treats truncated, masked, partially masked, encrypted or disguised SSNs as SSN use, so a column of last-four digits is not a fix.
- **The harm is lopsided.** A leaked training list with names and completion dates is a small incident. The same list with SSNs exposes every employee to identity theft.

## Why is an SSN a problem in a training tracker?

An SSN is the most sensitive identifier most employees have, and the Cyber Awareness Challenge lists it first among its examples of PII. The Privacy Act, 5 U.S.C. 552a(e)(10), requires agencies to keep administrative, technical and physical safeguards that protect records from threats that could cause substantial harm, embarrassment, inconvenience or unfairness to the people in them.

{{figure:diagram}}

Compare the identifiers an organization could use for the same tracker:

| Identifier in the tracker | Compliant? | Rule behind it |
|---|---|---|
| Full SSN | No | DoDI 1000.30: reduce or eliminate SSN use wherever possible |
| Last four digits, masked or encrypted SSN | No | DoDI 1000.30 counts the SSN in any form as SSN use |
| DoD ID number (EDI-PI) | Yes, with protection | DoD policy names it as the primary substitute for the SSN; it is still personal data |
| Name or account already in the training system | Yes, with access controls | Cyber Awareness Challenge: limit stored PII to people with an official need to know |

There is a fair distinction to keep in mind. Some official systems of record do carry SSNs because a law or Government-wide reporting rule requires them; OPM's training FAQ explains that agencies submit the SSN with training data so employees can be identified in its central records. That is an approved system with a legal basis. A local tracker built for a new annual requirement is not. Under DoD policy, the DoD ID number replaces the SSN except where a law requires the SSN itself.

## What should the organization use instead?

The DoD ID number, also called the EDI-PI, is the identifier DoD policy names as the primary substitute for the SSN in internal business processes. Better still, many training platforms already identify each learner by account, so the tracker may not need a separate ID column at all. Collect the least sensitive identifier that still does the job.

A practical sequence for the person building the tracker:

1. **Start from the training system's own records.** If the learning platform already reports completions by account, use its report instead of building a new file.
2. **If you need a key, use the DoD ID number or an internal employee number.** Never the SSN, in any form.
3. **Store the file only on an authorized information system.** The Cyber Awareness Challenge says to keep CUI, including PII, on authorized systems only.
4. **Limit who can open it.** The course says to avoid storing PII in shared folders or shared applications such as SharePoint unless access controls let only people with an official need to know reach it.
5. **Delete what you no longer need.** A tracker for a one-year requirement should not keep growing for a decade.

## How do you protect a training roster that holds PII?

Treat it like any PII record: authorized systems only, access limited to people with an official need to know, encryption on mobile devices and in email, and Government accounts only. The Cyber Awareness Challenge notes that the most commonly reported cause of PII breaches is failure to encrypt email messages containing PII.

The specific rules the 2026 course gives, and the risk each one answers:

| Rule from the Cyber Awareness Challenge | Risk it answers |
|---|---|
| Only use Government-furnished or Government-approved equipment to process PII | Copies on personal devices outside agency control |
| Encrypt all PII on mobile devices and when emailed | A lost laptop or a misdirected email |
| PII may only be emailed between Government accounts, encrypted and digitally signed when possible | Interception and spoofed senders |
| Never use personal email accounts for PII | Data leaving Government systems entirely |
| Use only mobile devices your organization approves | Unmanaged phones and tablets |

Printed rosters are part of the same problem. Destroy paper copies the way your agency directs, not in a desk-side recycling bin. At home the same instinct protects your own identity: shred old paperwork that shows your SSN rather than throwing it out whole.

{{product:cross-cut-shredder}}

A personnel roster is also the subject of a related knowledge check, see [what type of information a personnel roster represents](/study-guides/it-cybersecurity/what-type-of-information-does-this-personnel-roster-represent).

## Is a training spreadsheet with PII also CUI?

Yes. The Cyber Awareness Challenge lists PII among the kinds of Controlled Unclassified Information, and DoDI 5200.48 governs how DoD marks, stores, shares and destroys CUI. Privacy information falls under the CUI program as a category, so a roster with PII follows the CUI rules in addition to the Privacy Act.

That has two practical effects. First, the file needs the CUI handling your organization applies, including the right markings and storage; see [CUI Basic vs CUI Specified](/study-guides/dod-security-training/cui-basic-vs-cui-specified) for how a category's governing law sets those controls. Second, when the tracker is retired, its disposal follows records rules before anything is destroyed, which is the subject of [which procedures CUI must be reviewed under before destruction](/study-guides/it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures).

When you work on a roster outside the office, keep the screen out of other people's view. A privacy filter narrows the viewing angle of a laptop screen; it does not replace your agency's rules for where PII may be processed.

{{product:privacy-screen}}

For more DoD security course study guides, start at the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DoDI 1000.30, Reduction of Social Security Number (SSN) Use Within DoD](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/100030p.pdf)
- [5 U.S.C. 552a, the Privacy Act of 1974](https://www.govinfo.gov/content/pkg/USCODE-2023-title5/html/USCODE-2023-title5-partI-chap5-subchapII-sec552a.htm), subsection (e)(10)
- [DISA, Cyber Awareness Challenge 2026: Information Security (course text, PDF)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf)
- [DoD Cyber Exchange, Identifying and Safeguarding Personally Identifiable Information (PII) course listing](https://www.cyber.mil/?p=45342)
- [OPM, Why is the SSN required on the SF 182?](https://www.opm.gov/frequently-asked-questions/training-and-development-information-faq/general/why-is-the-ssn-required-on-the-sf-182-isnrsquot-that-pii/)
- [DoDI 5200.48, Controlled Unclassified Information (CUI), March 6, 2020](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF)

Last checked: December 15, 2026.
