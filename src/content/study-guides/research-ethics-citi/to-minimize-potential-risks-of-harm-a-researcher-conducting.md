---
title: "To Minimize Potential Risks of Harm, a Researcher Conducting an Online Survey Can:"
slug: "to-minimize-potential-risks-of-harm-a-researcher-conducting"
subject: "research-ethics-citi"
volume: 4600
answer: "Design the survey so that no direct or indirect identifiers are collected. If no response can be linked to a person, a breach, hack or forced disclosure cannot harm anyone through the data. This is the strongest way to meet the 45 CFR 46.111(a)(1) duty to minimize risk, and it can qualify the survey for exemption under 46.104(d)(2)(i)."
updated: "2026-12-15"
metaTitle: "How an Online Survey Researcher Can Minimize Risks of Harm"
metaDescription: "Design the survey so no direct or indirect identifiers, such as names, emails or IP addresses, are collected. See the rules and a safeguard checklist."
publishAt: "2026-07-21T11:17:37.383Z"
figures:
  diagram: {alt: "Comparison of direct identifiers (name, email address, phone number, IP address, web URL, full-face photo) and indirect identifiers (geography smaller than a state such as ZIP code, dates except year such as birth date, ages over 89) from the HIPAA de-identification list, with a table showing that survey research recording no identifiers is exempt under 45 CFR 46.104(d)(2)(i), while identifiable sensitive data need limited IRB review under 46.104(d)(2)(iii)", caption: "Collect no direct or indirect identifiers and disclosure cannot harm a respondent. Sources: 45 CFR 46.102, 46.104, 46.111 and 164.514(b)(2).", width: 1600, height: 900}
widget:
  type: "step-flow"
  props: {"mode": "decision", "steps": [{"label": "Does the survey ask for a name, email or phone number?", "detail": "These are direct identifiers. Drop the fields unless the study truly needs them."}, {"label": "Does the platform log IP addresses or location?", "detail": "IP address numbers are on HIPAA's identifier list (45 CFR 164.514(b)(2)). Turn the logging off if the tool allows it."}, {"label": "Could combined answers point to one person?", "detail": "ZIP code, exact dates and rare traits can identify someone together. Ask for ranges or broad categories instead."}, {"label": "Is any contact list kept apart from the answers?", "detail": "If you pay incentives, collect contact details in a separate form that is not linked to the responses."}], "outcome": "With no direct or indirect identifiers, responses are anonymous and their disclosure cannot harm a participant."}
faq:
  - q: "What is the difference between anonymous and confidential survey data?"
    a: "Anonymous data cannot be linked to the person who gave them, by the researcher or anyone else. Confidential data can be linked, but the researcher limits who sees identities and how they are stored. Anonymity removes the risk of harmful disclosure; confidentiality only reduces it, which is why designing out identifiers is the stronger choice."
  - q: "Is an IP address an identifier?"
    a: "Treat it as one. HIPAA's de-identification rule lists Internet Protocol address numbers and web URLs among the 18 identifiers that must be removed (45 CFR 164.514(b)(2)(i)). Many survey platforms can record IP addresses, so check the collection settings before you launch."
  - q: "Does an anonymous online survey need IRB review?"
    a: "It may be exempt. Under 45 CFR 46.104(d)(2)(i), research that only uses survey procedures is exempt when the information is recorded so subjects cannot readily be identified, directly or through linked identifiers. Surveys of children cannot use this exemption (46.401(c)(2)), so check your institution's process for exemption decisions before you start."
  - q: "What are indirect identifiers?"
    a: "Details that do not name a person but can identify them in combination, such as ZIP code, birth date, job title or a rare condition. HIPAA's list treats geographic units smaller than a state and all elements of dates except the year as identifiers. SACHRP has warned that online data make it easier to combine partial identifiers."
  - q: "What if my study needs identifiable responses?"
    a: "Then the IRB must find adequate provisions to protect privacy and confidentiality (45 CFR 46.111(a)(7)). Collect only what you need, store identifiers apart from answers under a study code, limit who can open the key, and say in the consent form how the data are kept. A Certificate of Confidentiality adds protection against compelled disclosure."
---
## How can a researcher minimize risks of harm in an online survey?

**Design the survey so that no direct or indirect identifiers are collected.** The main risk in most survey research is not physical. It is the harm that follows if someone's answers become known: the exemption rules name criminal or civil liability and damage to financial standing, employability, educational advancement or reputation (45 CFR 46.104(d)(2)(ii)). If nothing in the dataset links an answer to a person, that harm cannot happen through the data, however the data are lost or demanded.

This is the strongest way to meet the IRB approval criterion that "risks to subjects are minimized" (46.111(a)(1)). Federal rules also reward it: research that only uses survey procedures is exempt when the information is recorded so subjects cannot readily be identified (46.104(d)(2)(i)).

Weaker choices and why they fall short:

- **Collecting identities but promising to keep them secure.** The data stay identifiable, so a breach or a legal demand can still expose people. Confidentiality reduces risk; anonymity removes it.
- **Recording IP addresses to block duplicate responses.** IP address numbers are on HIPAA's list of identifiers.
- **Asking for exact birth dates and ZIP codes for demographics.** These are indirect identifiers that can point to one person in combination.
- **Keeping identifiable data on a password-protected personal laptop.** A security step, but the identifiable data are still there to lose.

## What counts as a direct or indirect identifier?

A direct identifier names or reaches a person by itself; an indirect identifier helps identify someone when combined with other details. The Common Rule's test is whether a subject's identity "is or may readily be ascertained by the investigator or associated with the information" (45 CFR 46.102(e)(5)). HIPAA's de-identification list is a handy checklist for survey fields.

{{figure:diagram}}

| Identifier | Type | In a survey it looks like | HIPAA list, 45 CFR 164.514(b)(2)(i) |
|---|---|---|---|
| Name | Direct | Name field, typed signature | (A) |
| Telephone number | Direct | Contact field for follow-up | (D) |
| Email address | Direct | Login, contact or incentive field | (F) |
| Web URL | Direct | Link to a personal page or profile | (N) |
| IP address | Direct | Logged by the survey platform | (O) |
| Geography smaller than a state | Indirect | ZIP code, city, county | (B) |
| Dates except year | Indirect | Birth date, date of a hospital stay | (C) |

The Common Rule does not adopt the HIPAA list for all research, but the list shows what a careful design leaves out. The Secretary's Advisory Committee on Human Research Protections (SACHRP), in its 2013 recommendations on internet research, warned that online data make mining and matching easier, which raises the chance that partial identifiers can be combined to recognize individuals.

## Why does collecting no identifiers lower risk the most?

Because the harm in survey research comes from disclosure, and anonymity removes what could be disclosed. Other safeguards make disclosure less likely; anonymity means the data cannot point to anyone even if they are disclosed. The design choice also changes how much review the study needs.

| Survey design | Review route | Rule |
|---|---|---|
| No identifiers recorded, directly or through linked codes | Exempt, category 2 | 45 CFR 46.104(d)(2)(i) |
| Identifiable, but disclosure would not reasonably risk liability or damage to finances, job, education or reputation | Exempt, category 2 | 46.104(d)(2)(ii) |
| Identifiable and sensitive | Exempt only after limited IRB review of privacy and confidentiality protections | 46.104(d)(2)(iii); 46.111(a)(7) |
| Survey of children in HHS-covered research | Exemption 2 not available for surveys | 46.401(c)(2) |

Privacy and confidentiality are related but different. Private information includes details a person gave for a specific purpose and can reasonably expect will not be made public (46.102(e)(4)). Privacy concerns people's control over information about themselves; confidentiality concerns how researchers protect identifiable data once they hold it. An anonymous design protects both.

## What safeguards apply when identifiers cannot be avoided?

When a design needs identities, for example to follow people over time or pay incentives, the IRB must find adequate provisions to protect privacy and maintain confidentiality (46.111(a)(7)). The aim is to keep identities as far from the answers as possible, for as short a time as possible.

- Collect only the identifiers the study needs, and use ranges instead of exact values.
- Turn off IP address and location logging if the platform allows it.
- Collect incentive contact details in a separate form that is not linked to responses.
- Replace names with study codes and keep the key apart from the data, with restricted access.
- Use the survey platform and storage your institution approves, and delete links when they are no longer needed.
- Explain in the consent process how data will be kept, from identifiable to aggregate form, as SACHRP recommends.

For sensitive identifiable data, a [Certificate of Confidentiality](/study-guides/research-ethics-citi/the-primary-purpose-of-a-certificate-of-confidentiality-is-to) protects against compelled disclosure. More protections for this kind of study are in [additional safeguards for social and behavioral research](/study-guides/research-ethics-citi/additional-safeguards-that-may-be-included-in-a-social), and the full topic list is in the [research ethics and CITI study guides](/study-guides/research-ethics-citi).

## Sources

- [45 CFR 46.111, Criteria for IRB approval of research (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-46/subpart-A/section-46.111)
- [45 CFR 46.104, Exempt research (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-46/subpart-A/section-46.104)
- [45 CFR 46.102, Definitions (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-46/subpart-A/section-46.102)
- [45 CFR 46.401, Subpart D applicability (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-46/subpart-D/section-46.401)
- [45 CFR 164.514, De-identification of protected health information (eCFR)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514)
- [SACHRP, Considerations and Recommendations concerning Internet Research and Human Subjects Research Regulations (2013)](https://www.hhs.gov/ohrp/sachrp-committee/recommendations/2013-may-20-letter-attachment-b/index.html)

Last checked: December 15, 2026.
