---
title: "The HIPAA Security Rule Applies to Which of the Following?"
slug: "the-hipaa-security-rule-applies-to-which-of-the-following"
subject: "health-medicine"
volume: 1800
answer: "PHI transmitted electronically. The HIPAA Security Rule, 45 CFR Part 164 Subpart C, protects only electronic protected health information (ePHI): PHI transmitted by or kept in electronic media. Spoken and paper PHI fall under the Privacy Rule alone. Covered entities and business associates must protect the confidentiality, integrity and availability of ePHI with administrative, physical and technical safeguards."
updated: "2026-12-15"
publishAt: "2026-07-26T11:00:18.454Z"
metaTitle: "The HIPAA Security Rule Applies to Which of the Following?"
metaDescription: "PHI transmitted electronically: the HIPAA Security Rule covers only ePHI (45 CFR 164.302). The 3 safeguard types, required vs addressable, faxes."
products: ["privacy-screen", "yubikey", "index-cards"]
figures:
  diagram: {alt: "Diagram showing oral and paper PHI fall under the Privacy Rule only while electronic PHI falls under both the Privacy and Security Rules, with a table of the administrative (164.308), physical (164.310) and technical (164.312) safeguards", caption: "The Security Rule's scope and its three safeguard types (45 CFR 160.103, 164.302-164.312).", width: 1600, height: 900}
  infographic: {alt: "Infographic of the HIPAA Security Rule: the three goals of confidentiality, integrity and availability, required versus addressable specifications, three tests for whether information is ePHI including the paper fax and phone rule, six areas where OCR found gaps in 2022, and six-year documentation retention", caption: "How the Security Rule is built, from 45 CFR 160.103 and 164.302-164.318 and the HHS breach report for 2022.", width: 1200, height: 3800}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "The HIPAA Security Rule applies to which of the following?", "options": ["PHI transmitted orally", "PHI on paper", "PHI transmitted electronically", "All of the above"], "correct": [2], "explanation": "45 CFR 164.302 limits the Security Rule to electronic protected health information, defined in 160.103 as PHI transmitted by or maintained in electronic media. Oral and paper PHI are protected by the Privacy Rule, which is why \"All of the above\" is the answer to the Privacy Rule version of this question, not this one."}
faq:
  - q: "What is ePHI?"
    a: "Electronic protected health information is PHI that is transmitted by electronic media or maintained in electronic media (45 CFR 160.103). Electronic media include hard drives, removable memory such as USB drives and memory cards, and transmission over the internet, intranets, private networks or the physical movement of removable media."
  - q: "Is a fax covered by the HIPAA Security Rule?"
    a: "Usually not, if the information was on paper. The definition of electronic media in 45 CFR 160.103 says paper sent by fax and voice sent by telephone are not transmissions via electronic media if the information did not exist in electronic form immediately before the transmission. The Privacy Rule still protects it."
  - q: "What are the three types of safeguards in the Security Rule?"
    a: "Administrative safeguards (45 CFR 164.308), such as risk analysis, a security official and workforce training; physical safeguards (164.310), such as facility access controls and workstation security; and technical safeguards (164.312), such as unique user IDs, audit controls and transmission security."
  - q: "What does addressable mean in the HIPAA Security Rule?"
    a: "It does not mean optional. Under 45 CFR 164.306(d)(3), the entity must assess whether an addressable specification is reasonable and appropriate. If it is, the entity implements it. If not, the entity documents why and adopts an equivalent alternative measure when that is reasonable and appropriate."
  - q: "Is encryption required under the HIPAA Security Rule?"
    a: "In the current text it is addressable, both for stored ePHI (164.312(a)(2)(iv)) and for ePHI in transit (164.312(e)(2)(ii)). The entity must assess it and document its decision. Separately, HHS guidance (74 FR 42740) treats ePHI encrypted to its standard as secured, which affects whether a lost device triggers breach notification."
  - q: "When did covered entities have to comply with the Security Rule?"
    a: "Most covered entities had to comply by April 20, 2005, and small health plans by April 20, 2006 (45 CFR 164.318). Today 164.302 applies the rule to both covered entities and business associates, for the ePHI of a covered entity."
---
## Which PHI does the HIPAA Security Rule apply to?

**PHI transmitted electronically.** On the DHA HIPAA and Privacy Act Training (DHA-US001), the options are PHI transmitted orally, PHI on paper, PHI transmitted electronically, and All of the above. The Security Rule covers only the electronic option. 45 CFR 164.302 applies it to "electronic protected health information," which 160.103 defines as PHI transmitted by electronic media or maintained in electronic media.

Why the other options are wrong:

- **PHI transmitted orally** is protected by the Privacy Rule, not the Security Rule. A conversation is not electronic media.
- **PHI on paper** is also Privacy Rule territory. The Security Rule has no paper requirements.
- **All of the above** is the answer to the twin question about the *Privacy* Rule, which covers PHI in any form. See [what the HIPAA Privacy Rule applies to](/study-guides/health-medicine/the-hipaa-privacy-rule-applies-to-which-of-the-following).

| Version | Correct answer | Rule |
|---|---|---|
| Security Rule applies to which PHI? | PHI transmitted electronically | 45 CFR 164.302; 160.103 |
| Privacy Rule applies to which PHI? | All of the above | 160.103 |
| Who must follow the Security Rule? | Covered entities and business associates | 164.302 |

## What does the Security Rule require?

The Security Rule requires covered entities and business associates to ensure the confidentiality, integrity and availability of all ePHI they create, receive, maintain or transmit (164.306(a)). They must protect against reasonably anticipated threats and impermissible uses or disclosures, and make sure their workforce complies. The rule sorts its standards into three safeguard types.

{{figure:diagram}}

| Safeguard type | Section | Standards |
|---|---|---|
| Administrative | 164.308 | Security management process (risk analysis, risk management, sanction policy, activity review); assigned security official; workforce security; information access management; security awareness and training; security incident procedures; contingency plan; evaluation; business associate contracts |
| Physical | 164.310 | Facility access controls; workstation use; workstation security; device and media controls |
| Technical | 164.312 | Access control; audit controls; integrity; person or entity authentication; transmission security |
| Organizational | 164.314 | Business associate contracts; group health plan requirements |
| Documentation | 164.316 | Written policies and procedures, kept six years |

The rule is flexible about how. Under 164.306(b), an entity picks security measures based on its size, complexity and capabilities, its technical infrastructure, the cost of the measures, and the probability and criticality of risks to ePHI.

## What is the difference between required and addressable?

A required implementation specification must be implemented. An addressable one must be assessed: if it is reasonable and appropriate, the entity implements it; if not, it documents why and implements an equivalent alternative when reasonable and appropriate (164.306(d)(3)). Addressable does not mean optional.

| Specification | Status | Rule |
|---|---|---|
| Risk analysis | Required | 164.308(a)(1)(ii)(A) |
| Risk management | Required | 164.308(a)(1)(ii)(B) |
| Unique user identification | Required | 164.312(a)(2)(i) |
| Emergency access procedure | Required | 164.312(a)(2)(ii) |
| Disposal and media re-use | Required | 164.310(d)(2)(i)-(ii) |
| Automatic logoff | Addressable | 164.312(a)(2)(iii) |
| Encryption of stored ePHI | Addressable | 164.312(a)(2)(iv) |
| Encryption in transmission | Addressable | 164.312(e)(2)(ii) |
| Password management | Addressable | 164.308(a)(5)(ii)(D) |

The text above is the version on eCFR as of December 2026. Check the current rule before you rely on the status of any one specification, because HHS can amend it.

## Why does the Security Rule start with a risk analysis?

Because every other safeguard depends on it. The first implementation specification in the rule, 164.308(a)(1)(ii)(A), requires "an accurate and thorough assessment" of risks and vulnerabilities to the confidentiality, integrity and availability of ePHI. Risk management then requires security measures that bring those risks down to a reasonable and appropriate level.

HHS's report to Congress on breaches in calendar year 2022 shows where entities fall short. OCR listed six Security Rule areas needing improvement in its 2022 breach investigations:

| Area needing improvement | Rule | What OCR found |
|---|---|---|
| Risk analysis | 164.308(a)(1)(ii)(A) | Analyses often built on incomplete inventories of where ePHI lives |
| Risk management | 164.308(a)(1)(ii)(B) | The same risks identified repeatedly without being reduced |
| Information system activity review | 164.308(a)(1)(ii)(D) | No review, or reviews that were ad hoc, reactive or too narrow |
| Audit controls | 164.312(b) | No audit mechanisms, or logging on only some systems |
| Response and reporting | 164.308(a)(6)(ii) | Weak or missing incident response; incidents not documented |
| Person or entity authentication | 164.312(d) | Weak passwords, user IDs used as passwords, shared logins, unchanged default passwords |

The contingency plan standard belongs in the same picture. Under 164.308(a)(7), a data backup plan, a disaster recovery plan and an emergency mode operation plan are all required, so that ePHI stays available after an emergency; the rule's own examples are fire, vandalism, system failure and natural disaster.

## Does the Security Rule cover faxes and phone calls?

Usually not. The definition of electronic media in 45 CFR 160.103 says that paper sent by fax and voice sent by telephone are not transmissions via electronic media if the information did not exist in electronic form immediately before the transmission. A paper record faxed from a machine stays under the Privacy Rule only.

The exception depends on where the information was just before it was sent. A fax generated straight from an electronic health record does not fit it, because the information existed in electronic form immediately before the transmission. When in doubt, ask your security official, the person 164.308(a)(2) requires every entity to name.

## What do the safeguards look like on the job?

For most staff, the Security Rule shows up as a handful of habits: use your own login and never share it, lock the screen when you step away, keep workstations where passers-by cannot read them, report suspected incidents, and follow the rules for removable media. These map directly to the standards for unique user identification, workstation security, security incident procedures and device and media controls.

Workstation security under 164.310(c) asks for physical safeguards on every workstation that accesses ePHI. A privacy filter limits who can read a screen from the side, which helps where monitors face a hallway or waiting area.

{{product:privacy-screen}}

Person or entity authentication under 164.312(d) requires procedures to verify that whoever seeks access to ePHI is who they claim to be. Hardware security keys are one way organizations add a second factor; use one only where your IT or security office supports it.

{{product:yubikey}}

In HHS's report to Congress on breaches in 2022, hacking and IT incidents made up 74% of breaches affecting 500 or more people, which is why the Security Rule matters even to staff who never touch a server. For the numbers, see [the common causes of HIPAA breaches](/study-guides/health-medicine/which-of-the-following-are-common-causes-of-breaches), and for daily habits, [breach prevention best practices](/study-guides/health-medicine/which-of-the-following-are-breach-prevention-best-practices).

{{figure:infographic}}

## Sources

- [45 CFR 164.302-164.318, Security Standards for the Protection of ePHI (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C)
- [45 CFR 160.103, Definitions of electronic media and ePHI (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-160/subpart-A/section-160.103)
- [HHS, The Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html)
- [HHS OCR, Annual Report to Congress on Breaches of Unsecured PHI for Calendar Year 2022 (GovInfo)](https://www.govinfo.gov/content/pkg/CMR-HE1-00196246/pdf/CMR-HE1-00196246.pdf)
- [HHS, Guidance specifying technologies that render PHI unusable, 74 FR 42740 (Aug. 24, 2009)](https://www.govinfo.gov/content/pkg/FR-2009-08-24/pdf/E9-20169.pdf)

Last checked: December 15, 2026.
