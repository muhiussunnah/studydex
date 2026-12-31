---
title: "Which of the Following Is Required to Access Classified Information?"
slug: "required-to-access-classified-information"
subject: "dod-security-training"
volume: 2900
publishAt: "2027-03-11T16:29:00.000Z"
updated: "2027-03-11"
answer: "Three things are required to access classified information: a favorable determination of eligibility at the right level (a clearance), a signed SF 312 nondisclosure agreement, and a need-to-know. All three must be true at the same time. A supervisor's approval, approval by an original classification authority, or a clearance alone is not enough."
metaTitle: "Required to Access Classified Information: 3 Conditions"
metaDescription: "Eligibility at the right level, a signed SF 312 and a need-to-know: the correct answer, why the other options are wrong, and a check before you share."
products: ["index-cards", "highlighters", "fireproof-box", "cross-cut-shredder"]
figures:
  diagram: {"alt": "Three conditions lead to access: eligibility at the right level, a signed SF 312 and a need-to-know. A table shows who settles each one. A Government agency decides eligibility, you sign the SF 312 and the Government accepts it, and the person who holds the information checks the need-to-know every time it is shared.", "caption": "Three conditions, and who settles each one.", "width": 1600, "height": 900}
  infographic: {"alt": "What is needed for access to classified information: eligibility, a signed SF 312 and a need-to-know, all at the same time. Rank, a supervisor's approval or a clearance alone is not enough. Also five checks before sharing, extra steps for NATO, COMSEC, cryptographic, CNWDI and special access material, and the emergency exception.", "caption": "The rule, the wrong answers, the checks and the exception on one page.", "width": 1200, "height": 3175}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from E.O. 13526 sections 4.1 and 4.2, E.O. 12968 sections 2.5, 2.6 and 3.1, 32 CFR part 2001 and 32 CFR part 117."
  props: {"title": "Can I share this with them?", "prompt": "Think of one person and one piece of classified information. Answer in general terms only. Do not type or describe classified details anywhere on this site.", "start": "q_id", "questions": {"q_id": {"question": "Have you confirmed who the person is?", "help": "For visits, contractors must positively identify visitors before any disclosure.", "options": [{"label": "Yes, I know them or checked their identification", "next": "q_elig"}, {"label": "No, or only by phone or email", "next": "r_id"}, {"label": "This is an emergency with an imminent threat to life", "next": "r_emerg"}]}, "q_elig": {"question": "What do you know about their eligibility?", "help": "Eligibility must cover the level of the information. The security office can check the system of record.", "options": [{"label": "Confirmed at this level or higher", "next": "q_nda"}, {"label": "Confirmed, but at a lower level", "next": "r_level"}, {"label": "Temporary (interim) eligibility", "next": "r_interim"}, {"label": "They told me they are cleared, or I saw a badge", "next": "r_verify"}, {"label": "They are not a U.S. citizen", "next": "r_foreign"}, {"label": "They have no eligibility", "next": "r_none"}]}, "q_nda": {"question": "Have they signed an SF 312?", "help": "The signed nondisclosure agreement comes before the first access.", "options": [{"label": "Yes, it is on file", "next": "q_ntk"}, {"label": "No, or they refused", "next": "r_nda"}, {"label": "I am not sure", "next": "r_verify"}]}, "q_ntk": {"question": "Why do they need this information?", "help": "You hold it, so you must make sure that a need-to-know exists.", "options": [{"label": "For an assigned official task that requires it", "next": "q_special"}, {"label": "They work on the same team or project, but not on this", "next": "r_ntk"}, {"label": "They outrank me or asked me to hurry", "next": "r_rank"}, {"label": "They are curious, or it might help them later", "next": "r_ntk"}, {"label": "I cannot tell", "next": "r_ask"}]}, "q_special": {"question": "Does the material carry a special control?", "help": "Examples: SCI, special access program, NATO, COMSEC, CNWDI, Restricted Data, or a mark that the originator must approve release.", "options": [{"label": "No", "next": "q_place"}, {"label": "Yes, and they are briefed or approved for it", "next": "q_place"}, {"label": "Yes, and I do not know if they are approved", "next": "r_special"}]}, "q_place": {"question": "How will you share it?", "help": "The room or system must be right too.", "options": [{"label": "In a room approved for this level, with only authorized people", "next": "r_yes"}, {"label": "On a system approved for this level", "next": "r_yes"}, {"label": "By ordinary phone, email, text or chat", "next": "r_place"}, {"label": "In a corridor, car, restaurant or other public place", "next": "r_place"}]}}, "results": {"r_yes": {"badge": "Conditions met", "tone": "yes", "title": "The access conditions are met", "summary": "Eligibility, a signed SF 312 and a need-to-know are all there, and the place is right.", "steps": ["Share only what the task needs", "Keep the material under your control or in approved storage", "Follow your local rules for markings, copies and records"], "url": "https://www.archives.gov/isoo/policy-documents/cnsi-eo.html", "urlLabel": "E.O. 13526, section 4.1"}, "r_id": {"badge": "Stop", "tone": "no", "title": "Confirm the identity first", "summary": "You cannot check eligibility or need-to-know for a person you have not identified.", "steps": ["Do not confirm or deny anything", "Contact your security office", "Report a request that looks like an attempt to get information"], "url": "https://www.ecfr.gov/current/title-32/section-117.16", "urlLabel": "32 CFR 117.16"}, "r_emerg": {"badge": "Special rule", "tone": "maybe", "title": "Only an agency head or designee can approve this", "summary": "An emergency release is possible for an imminent threat to life or in defense of the homeland, but not on your own decision.", "steps": ["Call your security office or command center", "If approved, release the absolute minimum to as few people as possible", "The recipient is briefed, signs an agreement, and the originator is told. The information stays classified"], "url": "https://www.ecfr.gov/current/title-32/section-2001.52", "urlLabel": "32 CFR 2001.52"}, "r_level": {"badge": "No", "tone": "no", "title": "Their level is too low", "summary": "A Secret decision does not open Top Secret material.", "steps": ["Do not share it", "Ask your security office if a higher level is planned", "Check whether a lower-level or unclassified version answers the question"], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10"}, "r_interim": {"badge": "Check first", "tone": "maybe", "title": "Temporary eligibility has limits", "summary": "It is valid at the level granted. For contractors, temporary Secret does not cover Restricted Data, COMSEC or NATO information.", "steps": ["Ask your security office what it covers", "Check for a special control on the material", "Then test the SF 312 and the need-to-know"], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10(l)"}, "r_verify": {"badge": "Verify first", "tone": "maybe", "title": "Their word is not proof", "summary": "The holder must verify that an authorized official granted the eligibility. A badge or a common access card does not show it.", "steps": ["Ask your security office to check the system of record", "Ask it to confirm the SF 312 as well", "Wait for the answer before you share"], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/html/95-19654.htm", "urlLabel": "E.O. 12968, section 2.5(b)"}, "r_foreign": {"badge": "Stop and ask", "tone": "no", "title": "Special approval is needed", "summary": "Non-U.S. citizens can get limited access in rare cases only, and what may be released depends on their country.", "steps": ["Do not share it on your own decision", "Ask your security office or foreign disclosure officer", "Get the answer in writing"], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/html/95-19654.htm", "urlLabel": "E.O. 12968, section 2.6"}, "r_none": {"badge": "No", "tone": "no", "title": "No eligibility, no access", "summary": "A person without a favorable decision may not see classified information, whatever the job title.", "steps": ["Do not share it", "Send questions about a clearance to the security office", "If something was already said or shown, report it now"], "url": "https://www.archives.gov/isoo/policy-documents/cnsi-eo.html", "urlLabel": "E.O. 13526, section 4.1(a)(1)"}, "r_nda": {"badge": "No", "tone": "no", "title": "The SF 312 comes first", "summary": "Without a signed nondisclosure agreement there is no access, even with a favorable decision.", "steps": ["Do not share it", "Send the person to the security office to sign", "A refusal goes to the security office too"], "url": "https://www.ecfr.gov/current/title-32/section-2001.80", "urlLabel": "32 CFR 2001.80"}, "r_ntk": {"badge": "No", "tone": "no", "title": "A need-to-know is missing", "summary": "Working together or being cleared does not create a need for this specific information.", "steps": ["Do not share it", "Ask what the task is, not only who the person is", "Offer the unclassified part if there is one"], "url": "https://www.archives.gov/isoo/policy-documents/cnsi-eo.html", "urlLabel": "E.O. 13526, sections 4.1(a)(3) and 6.1"}, "r_rank": {"badge": "No", "tone": "no", "title": "Rank does not open classified information", "summary": "No title, rank or position gives a right to access. You are expected to challenge a request that is not well founded.", "steps": ["Ask politely which official task needs it", "Bring in your security office if the pressure continues", "Share only when the need is clear"], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/html/95-19654.htm", "urlLabel": "E.O. 12968, sections 2.5(b) and 3.1(a)"}, "r_ask": {"badge": "Stop and ask", "tone": "maybe", "title": "Doubt means no for now", "summary": "A delay can be fixed. A disclosure cannot be taken back.", "steps": ["Ask the person which task needs the information", "Ask your supervisor or security office", "Share only after the need is clear"], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/html/95-19654.htm", "urlLabel": "E.O. 12968, section 2.5(b)"}, "r_special": {"badge": "Stop and ask", "tone": "maybe", "title": "The three conditions may not be enough", "summary": "Some categories need an extra briefing, a program approval or the originator's consent.", "steps": ["Do not share it yet", "Ask the program or security officer about the control", "Confirm that the person is briefed for it"], "url": "https://www.ecfr.gov/current/title-32/section-117.23", "urlLabel": "32 CFR 117.23"}, "r_place": {"badge": "No", "tone": "no", "title": "Right person, wrong place", "summary": "Classified information may not go over unsecured voice or data circuits or be discussed in public places.", "steps": ["Move to an approved room or system", "If it was already said or sent that way, stop and report it", "Do not delete or forward the message"], "url": "https://www.ecfr.gov/current/title-32/section-2001.41", "urlLabel": "32 CFR 2001.41"}}, "footnote": "A study aid for the general rule. Your component, contract or program can be stricter, and your security office has the final word."}
faq:
  - q: "Is a security clearance enough to access classified information?"
    a: "No. A clearance shows that you are eligible up to a certain level. You also need a signed SF 312 and a need-to-know for the specific information. A person with a Top Secret clearance has no right to open a Confidential file that is unrelated to the job."
  - q: "Who decides if someone has a need-to-know?"
    a: "In daily work, the person who holds the information. Executive Order 12968 tells authorized holders to make sure that a need-to-know exists before they allow access. The agency sets the wider frame by deciding which missions and jobs require classified access. When you are unsure, ask your supervisor or security office."
  - q: "Does the original classification authority have to approve access?"
    a: "Not as a general condition. An original classification authority decides what is classified, at which level and for how long. The exception is material marked so that the originating agency must approve further release. Then you need that consent as well as the three normal conditions."
  - q: "Can you get access with an interim clearance?"
    a: "Often yes, up to the level granted. The rules now call it temporary eligibility. For contractors, temporary Secret or Confidential eligibility does not cover Restricted Data, COMSEC or NATO information, which need a final decision. Access to SCI or special access programs is decided by the authority in charge of them."
  - q: "Can a non-U.S. citizen access classified information?"
    a: "Only in rare cases. Executive Order 12968 allows limited access for special expertise, and never above what the Government may release to the person's country. For contractors, this is called a limited access authorization, and it does not cover Top Secret, COMSEC or intelligence information. It is not a normal clearance."
  - q: "Is need-to-know the same as lawful government purpose?"
    a: "No. Need-to-know belongs to classified information. Lawful government purpose is the test for sharing controlled unclassified information (CUI), and it is broader. You need no clearance and no SF 312 for CUI in general. If a test question says classified, think need-to-know. If it says CUI, think lawful government purpose."
---

## Which answers are correct on the test?

**Select three: the signed SF 312, eligibility at the appropriate level, and need-to-know.** The question appears in study sets for the DoD Annual Security Awareness Refresher, usually with "select all that apply". The wording changes between versions, but the rule behind it does not.

| Option you may see | Correct? | Why |
|---|---|---|
| Signed SF 312, or "signed nondisclosure agreement" | **Yes** | Executive Order (E.O.) 13526, section 4.1(a)(2) |
| Security eligibility, or clearance, at the appropriate level | **Yes** | Section 4.1(a)(1) |
| Need-to-know | **Yes** | Section 4.1(a)(3) |
| Approval from your supervisor | No | A supervisor can explain your tasks, but cannot replace any of the three |
| Approval from the original classification authority (OCA) | No | An OCA decides what is classified, not who may read it in general |
| Rank, position or job title | No | E.O. 12968, section 3.1(a), rules this out by name |
| A common access card (CAC) | No | It proves identity, not eligibility for classified information |

The first five rows are options found in published study sets. We added the last two ourselves, because they come up in the same discussion.

## What are the three requirements to access classified information?

**Eligibility, a signed nondisclosure agreement and a need-to-know.** They come from section 4.1(a) of E.O. 13526, the order that runs the classification system. Contractors have the same three in 32 CFR 117.10.

{{figure:diagram}}

- **Eligibility.** A Government agency looks at your background investigation and makes a favorable decision, up to a level: Confidential, Secret or Top Secret. People call this a clearance. See [how to get a security clearance](/study-guides/dod-security-training/how-to-get-a-security-clearance) for the steps.
- **Signed SF 312.** This is a contract with the United States. You sign it after the decision and before your first access. Our [SF 312 guide](/study-guides/dod-security-training/sf-312) explains every paragraph.
- **Need-to-know.** You must require the specific information to do an official task. It is judged for each piece of information, not once for your whole job.

An easy way to remember it is to match each one with a question. Can we trust you? Did you promise? Do you need it? Three index cards with the question on the front and the rule on the back are enough practice for this topic.

{{product:index-cards}}

## Which elements add up to allow access to classified information?

**Eligibility + SF 312 + need-to-know = access.** If one is missing, the sum is zero. That is the point of the "add up" version of this question.

| Eligibility at the level | Signed SF 312 | Need-to-know | Access? |
|---|---|---|---|
| Yes | Yes | Yes | **Yes** |
| Yes | Yes | No | No |
| Yes | No | Yes | No |
| No | Yes | Yes | No |

The second row is the one that people get wrong at work. Two colleagues can hold the same Top Secret clearance and still have no right to read each other's files.

## Why do some courses list four requirements?

**Because they count the security briefing as its own step.** The Energy Department's headquarters briefing, for example, names four: a clearance, a completed briefing, the SF 312 and need-to-know.

Both versions fit the rules. E.O. 13526 lists three conditions in section 4.1(a). Section 4.1(b) then says that everyone who meets them must also be trained in protecting the information. For contractors, 32 CFR 117.12 puts the first briefing before the first access.

On a test, follow the options. If a completed security briefing is offered next to the other three, check which course you are in. The DoD Cyber Awareness Challenge names three: an appropriate clearance, a signed and approved nondisclosure agreement, and need-to-know.

## Who checks that a person meets the requirements?

**The person who shares the information.** E.O. 12968 says that authorized holders must verify that eligibility was granted by an authorized official, and make sure that a need-to-know exists. They should also challenge requests that do not look well founded.

In practice, that means five checks:

1. **Identity.** Know who is in front of you.
2. **Eligibility and level.** Ask the security office. Do not rely on the person's own word.
3. **SF 312.** The same office can confirm it.
4. **Need-to-know.** Ask which task requires this information.
5. **Place.** Use a room or system approved for the level. Ordinary phones, email and public places are out. Our page on [how classified information can be safeguarded](/study-guides/dod-security-training/classified-information-can-be-safeguarded-by-using) covers storage and handling.

The tool at the top of this page walks through the same checks.

## When are the three conditions not enough?

**When the material has a special control.** Then a briefing, a program approval or the originator's consent comes on top. This table collects the extra steps from the rules for contractors in 32 CFR part 117.

| Material | What is added | Rule |
|---|---|---|
| NATO classified | A final eligibility decision and a NATO briefing | 117.19 |
| Communications security (COMSEC) | A final decision as a rule, and a COMSEC briefing | 117.21 |
| U.S. classified cryptographic information | U.S. citizenship, a briefing and a signed SD Form 572 | 117.21 |
| Critical nuclear weapon design information (CNWDI) | A briefing before access | 117.20 |
| Special access programs and SCI | The program's or the intelligence community's own rules | 117.23 |

Some programs also ask for a [polygraph examination](/study-guides/dod-security-training/polygraph-examination). Rooms for sensitive compartmented information follow their own standard, which we explain in [what is a SCIF](/study-guides/dod-security-training/what-is-a-scif).

## Are there exceptions?

**Yes, but they are narrow, and no individual employee can use them alone.**

- **Emergency.** If there is an imminent threat to life, or in defense of the homeland, an agency head or a designee may release classified information to people who are not eligible. Only the minimum may be shared, and it stays classified.
- **Researchers and former officials.** The originating agency can waive the need-to-know for historical researchers and for certain former senior officials. They still need the other two conditions.
- **Temporary eligibility.** An agency can grant it before the investigation is finished. That is an early decision, not a missing one.

A news report is not an exception. Information that leaked to the press stays classified until an authorized official declassifies it.

## How do I remember this for the test?

**Look for the word "all", then pick the three conditions and leave out every kind of approval.** Mark the three in one color and the wrong options in another when you review your notes. A set of highlighters is enough. Use them on study notes only, never on classified material.

{{product:highlighters}}

More answers from the same training are in the [DoD security training hub](/study-guides/dod-security-training). This page explains the general rule for study. It is not legal advice, and your security office has the final word.

{{figure:infographic}}

## Sources

- [Executive Order 13526, Classified National Security Information, sections 4.1, 4.2, 4.4 and 6.1 (National Archives)](https://www.archives.gov/isoo/policy-documents/cnsi-eo.html)
- [Executive Order 12968, Access to Classified Information, sections 1.2, 2.5, 2.6, 3.1 and 3.3](https://www.govinfo.gov/content/pkg/FR-1995-08-07/html/95-19654.htm)
- [32 CFR 117.10, Determination of eligibility for contractor employees](https://www.ecfr.gov/current/title-32/section-117.10), and sections [117.12](https://www.ecfr.gov/current/title-32/section-117.12), [117.16](https://www.ecfr.gov/current/title-32/section-117.16) and [117.19 to 117.23](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-D/part-117)
- [32 CFR part 2001, Classified National Security Information, sections 2001.40, 2001.41, 2001.52 and 2001.80](https://www.ecfr.gov/current/title-32/subtitle-B/chapter-XX/part-2001)
- [Energy Department, HQ-111 Comprehensive Security Briefing (PDF)](https://www.energy.gov/documents/hq-111de-comprehensive-security-briefingpdf)
- [Air Force Hub, Annual Security Awareness Refresher pretest, for the option wording](https://airforcehub.com/annual-security-awareness-refresher-pretest/)

Last checked: January 1, 2027.
