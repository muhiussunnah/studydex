---
title: "Which Action Requires an Organization to Carry Out a Privacy Impact Assessment? (Answer)"
slug: "which-action-requires-an-organization-to-carry-out-a-privacy-impact"
subject: "it-cybersecurity"
volume: 3400
answer: "Collecting PII to store in a new information system. Section 208 of the E-Government Act of 2002 requires an agency to conduct a privacy impact assessment (PIA) before it develops or buys IT that collects, maintains or disseminates identifiable information. DoDI 5400.16 applies the rule to DoD systems and electronic collections, including paper records converted to electronic form."
updated: "2026-12-15"
publishAt: "2026-07-22T22:43:39.095Z"
metaTitle: "Which Action Requires a Privacy Impact Assessment (PIA)?"
metaDescription: "Collecting PII to store in a new information system requires a privacy impact assessment. The E-Government Act and DoD triggers, exemptions and form."
products: ["security-plus-book", "privacy-screen", "cross-cut-shredder"]
figures:
  diagram: {alt: "Four-step PIA decision path, PII involved, electronic system, new or changed, PIA first on DD Form 2930, above a table showing that collecting PII to store in a new information system and converting paper records require a PIA while a system with no PII or a national security system does not", caption: "The decision path for a privacy impact assessment and four example actions. Sources: E-Government Act of 2002, Sec. 208; OMB M-03-22; DoDI 5400.16.", width: 1600, height: 900}
  infographic: {alt: "Infographic on privacy impact assessments: identical questions to 10 or more people trigger a PIA for a new collection, the seven things a PIA must address, the DoDI 5400.16 triggers, the E-Government Act compared with DoD policy, and the cases where no PIA is needed", caption: "What a PIA must answer, when DoD requires one, and when it does not, from the E-Government Act, OMB M-03-22 and DoDI 5400.16.", width: 1200, height: 3518}
widget:
  type: "step-flow"
  props: {"mode": "decision", "steps": [{"label": "Does the system or electronic collection collect, maintain, use or share PII?", "detail": "If no PII is collected, DoDI 5400.16 says no PIA is required."}, {"label": "Is it a DoD IT system or electronic collection rather than a National Security System?", "detail": "National Security Systems are excluded from the PIA requirement, though privacy must still be considered."}, {"label": "Is it new, converted from paper, or changed in a way that creates new privacy risk?", "detail": "New systems need a PIA before you develop, purchase or contract for them. Conversions from paper and risk-raising changes also trigger one."}, {"label": "Does an exemption apply?", "detail": "Internal government operations, an unchanged earlier assessment, feedback-only public websites and some matching or statistical agreements do not need a new PIA."}], "outcome": "If PII goes into a new information system and no exemption applies, complete a PIA on DD Form 2930 before the system is built or bought."}
faq:
  - q: "What is a privacy impact assessment?"
    a: "A PIA is an analysis of how an information system or electronic collection handles personally identifiable information. Under Section 208 of the E-Government Act it must address what is collected, why, its intended use, who it is shared with, notice and consent, how it is secured, and whether a Privacy Act system of records is created."
  - q: "When must a PIA be done?"
    a: "Before the system exists. Section 208 requires the PIA before an agency develops or procures IT that handles identifiable information, and DoDI 5400.16 says before developing, purchasing or contracting new information systems or electronic collections. A PIA is also needed when paper records are converted to an electronic system."
  - q: "What form does DoD use for a PIA?"
    a: "DD Form 2930, Privacy Impact Assessment. DoDI 5400.16 also names DD Form 2930A, the adapted PIA, for third-party websites and applications under OMB M-10-23. Only section 1 of DD Form 2930 is published on the Component's public website, and the Component CIO or reviewing official gives final approval."
  - q: "Does a system that only holds employee data need a PIA in DoD?"
    a: "Yes, if it collects PII. DoDI 5400.16 covers PII about members of the public, DoD personnel, contractors and foreign nationals employed at U.S. military facilities internationally, and it names existing systems that collect PII about DoD personnel and contractors. That is broader than the public-focused rule in the E-Government Act."
  - q: "How often is a DoD PIA reviewed?"
    a: "For DoD IT, the review is synchronized with the system's assessment and authorization cycle. For electronic collections, it must be completed within 3 years of the PIA approval date. A review is also required whenever a significant system change or a change in privacy or security posture occurs."
  - q: "When is a PIA not required?"
    a: "DoDI 5400.16 lists cases: no PII is collected; the system is a National Security System; the information relates to internal government operations; it was assessed before with no change in privacy issues; a public website collects contact data only for feedback; or a computer matching or statistical agreement already covers every PIA element."
---
## Which action requires an organization to carry out a privacy impact assessment?

**Collecting personally identifiable information (PII) to store in a new information system** is the action that requires a privacy impact assessment (PIA). Section 208 of the E-Government Act of 2002 requires a federal agency to conduct a PIA before it develops or procures information technology that collects, maintains or disseminates information in identifiable form. A new system built to hold PII is the textbook case.

Other actions in this kind of question fail one of three tests: no PII is involved, nothing new or electronic is being built, or an exemption applies. Use DoDI 5400.16, the DoD PIA instruction, to sort them:

| Action | PIA required? | Basis in DoDI 5400.16 |
|---|---|---|
| Collecting PII to store in a new information system | **Yes, before you develop, purchase or contract for it** | New IT or electronic collections |
| Converting paper-based records to an electronic system | Yes | New IT or electronic collections |
| Changing anonymous information into PII | Yes | New IT or electronic collections |
| Adding health or financial information to a collection | Yes | Alteration in character of data |
| Running a system that collects no PII | No | No PII collected |
| Operating a National Security System | No, but privacy must still be considered | National Security System exclusion |
| Running an unchanged system already assessed | No | Privacy issues unchanged from a previous assessment |

## What does Section 208 of the E-Government Act require?

Section 208 sets two triggers. An agency must conduct a PIA before developing or procuring IT that collects, maintains or disseminates information in identifiable form, and before initiating a new electronic collection of identifiable information that allows contacting a specific person, when identical questions go to 10 or more people other than federal agencies or employees.

{{figure:diagram}}

The agency must have the PIA reviewed by its Chief Information Officer or equivalent and make it public if practicable. The law also lists what the PIA must address:

1. What information is to be collected.
2. Why it is being collected.
3. The intended use of the information.
4. With whom it will be shared.
5. What notice or opportunities for consent individuals get about what is collected and how it is shared.
6. How the information will be secured.
7. Whether a system of records is being created under the Privacy Act.

OMB M-03-22, the guidance that implements Section 208, defines a PIA as an analysis of how information is handled: to make sure the handling meets legal, regulatory and policy requirements, to determine the risks of collecting, keeping and sharing identifiable information in an electronic system, and to weigh protections and alternative processes that reduce those risks. It adds that converting paper-based records to electronic systems also requires a PIA, and that national security systems and internal government operations are outside the requirement.

## How does DoD apply the PIA rule?

DoDI 5400.16 reaches further than the E-Government Act. The program manager or designee reviews each DoD IT system or electronic collection to decide whether it collects, maintains, uses or disseminates PII about members of the public, DoD personnel, contractors, or foreign nationals employed at U.S. military facilities internationally. If it does, a PIA is required, including for existing systems that never had one. That is a real difference from OMB M-03-22, which does not require a PIA for systems that hold identifiable information only about government personnel and contractors rather than the general public.

The instruction then lists changes to an assessed system that create new privacy risk and need a fresh PIA: significant system management changes, significant merging of databases, new public access through user-authenticating technology, systematic use of commercial or public PII sources (ad hoc queries do not count), new interagency uses, and an alteration in the character of data such as adding health or financial information.

## Who completes and approves a DoD PIA?

The PIA is prepared on DD Form 2930. The program manager or designee coordinates it through the information system security manager and the local privacy representative. The Component senior information security officer reviews it for cybersecurity compliance, the Component privacy officer reviews it for privacy compliance, and the Component CIO or reviewing official gives final approval. Each Component publishes section 1 of the form in a central repository on its public website.

| Step | Who | What happens |
|---|---|---|
| Prepare | Program manager or designee | Completes DD Form 2930 with the ISSM and privacy representative |
| Security review | Component senior information security officer | Confirms compliance with DoD cybersecurity policy |
| Privacy review | Component privacy officer | Confirms compliance with DoD privacy policy |
| Approve | Component CIO or reviewing official | Final review and approval |
| Publish | Component | Section 1 only, unless it would reveal sensitive information |
| Review | Program office | With each assessment and authorization cycle for IT; within 3 years for electronic collections; after significant change |

Because the information system security manager signs off on every PIA, privacy work sits close to cybersecurity roles. A Security+ study guide covers the security side of that job.

{{product:security-plus-book}}

## When is a PIA not required?

DoDI 5400.16 lists the exemptions. No PIA is required when no PII is collected; when the system is a National Security System, though privacy implications must still be considered; when the information relates to internal U.S. Government operations; when it was assessed before under a similar evaluation; or when privacy issues are unchanged from a previous assessment.

Three narrower cases also skip the PIA: government-run public websites where visitors can contact the operator only to give feedback or get information, computer matching agreements under the Privacy Act that cover every PIA element, and interagency agreements to merge data strictly for statistics with the results protected. Third-party websites and applications get an adapted PIA on DD Form 2930A instead.

## Which related questions use the same privacy rules?

A PIA only matters when the data is PII, so start with what counts on the [PII question](/study-guides/it-cybersecurity/which-of-the-following-is-not-an-example-of-pii). A list of names and identifiers held in such a system is CUI, which answers the [personnel roster question](/study-guides/it-cybersecurity/what-type-of-information-does-this-personnel-roster-represent). If PII leaks anyway, the breach rules on the [PII data breach question](/study-guides/it-cybersecurity/which-of-the-following-is-responsible-for-most-of-the-recent-pii) apply. The [DoD security training hub](/study-guides/dod-security-training) lists the other privacy and CUI guides.

{{figure:infographic}}

## Sources

- [E-Government Act of 2002, Pub. L. 107-347, Sec. 208 (govinfo)](https://www.govinfo.gov/content/pkg/PLAW-107publ347/html/PLAW-107publ347.htm)
- [OMB M-03-22, Guidance for Implementing the Privacy Provisions of the E-Government Act of 2002 (September 26, 2003)](https://www.whitehouse.gov/wp-content/uploads/2017/11/203-M-03-22-OMB-Guidance-for-Implementing-the-Privacy-Provisions-of-the-E-Government-Act-of-2002-1.pdf)
- [DoDI 5400.16, DoD Privacy Impact Assessment (PIA) Guidance (July 14, 2015, Change 1 August 11, 2017)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/540016p.pdf), Enclosure 3

Last checked: December 15, 2026.
