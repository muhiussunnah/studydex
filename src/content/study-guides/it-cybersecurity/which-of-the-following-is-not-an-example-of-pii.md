---
title: "Which of the Following Is NOT an Example of PII? (Cyber Awareness Answer)"
slug: "which-of-the-following-is-not-an-example-of-pii"
subject: "it-cybersecurity"
volume: 1100
answer: "Smartphone brand and model is NOT an example of PII in the 2025 DoD Cyber Awareness Challenge, and automobile make and model is the answer in the 2024 version. Each describes a product many people own, so on its own it cannot distinguish or trace one person. Fingerprint records, payment for the provision of healthcare, passport numbers and a mother's maiden name are all PII."
updated: "2026-12-15"
publishAt: "2026-07-28T21:47:12.790Z"
metaTitle: "Which of the Following Is Not an Example of PII?"
metaDescription: "Smartphone brand and model (2025) or automobile make and model (2024) is NOT PII on the Cyber Awareness exam. Why the rest are PII, with the NIST examples."
products: ["cross-cut-shredder", "privacy-screen", "micro-cut-shredder"]
figures:
  diagram: {alt: "Table of the correct option in the 2024, 2025 and 2026 Cyber Awareness PII questions, smartphone brand and model, automobile make and model, and mother's maiden name, above a comparison of items that are not PII by themselves and NIST SP 800-122 examples of PII", caption: "Each version of the PII question and where NIST draws the line. Sources: DISA Cyber Awareness Challenge 2024 to 2026; NIST SP 800-122; OMB M-17-12.", width: 1600, height: 900}
  infographic: {alt: "Infographic on PII: the OMB M-17-12 definition, a table of NIST SP 800-122 PII examples from names to vehicle registration numbers, linked versus linkable information, the Cyber Awareness rules for PHI, encryption, Government e-mail and Government equipment, and why make and model are not PII", caption: "What counts as PII, what does not, and the handling rules the Cyber Awareness Challenge teaches.", width: 1200, height: 3235}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "When linked to a specific individual, which of the following is NOT an example of Personally Identifiable Information (PII)?", "options": ["Fingerprint records", "Payment for the provision of healthcare", "Smartphone brand and model", "Mother's maiden name"], "correct": [2], "explanation": "A smartphone brand and model describes a product that many people own, so it cannot distinguish or trace one person. Fingerprint records are biometric records, payment for the provision of healthcare is protected health information (a subset of PII), and mother's maiden name is on the course's own PII list."}
faq:
  - q: "Is a phone number PII?"
    a: "Yes. NIST SP 800-122 lists telephone numbers, including mobile, business and personal numbers, as PII. A phone number points to a specific person or household. That is different from a smartphone brand and model, which only names a product that many people own."
  - q: "Is a license plate or vehicle registration number PII?"
    a: "A vehicle registration number is PII. NIST SP 800-122 lists information identifying personally owned property, such as a vehicle registration number or title number, as an example of PII. The make and model of a car is not, because it describes a product rather than one person's vehicle."
  - q: "Is an IP address PII?"
    a: "It can be. NIST SP 800-122 lists asset information such as an IP or MAC address as PII when it is a persistent identifier that consistently links to a particular person or a small, well-defined group of people. A shared or changing address may not meet that test on its own."
  - q: "Is mother's maiden name PII?"
    a: "Yes. The Cyber Awareness Challenge lists mother's maiden name with Social Security number, date and place of birth, biometric records, protected health information and passport number as PII. It is also the correct answer to the 2026 question asking which option is an example of PII."
  - q: "Is payment for healthcare PII?"
    a: "Yes. The course defines protected health information (PHI) as a subset of PII that relates to a person's physical or mental health, the provision of healthcare, or payment for the provision of healthcare. That is why \"payment for the provision of healthcare\" is a wrong option on the NOT-PII question."
  - q: "Can non-PII become PII?"
    a: "Yes. OMB M-17-12 says information that is not PII can become PII whenever additional information becomes available that makes it possible to identify an individual. NIST gives the example of a list of credit scores: alone it identifies no one, but with age, address and gender added the people are probably identifiable."
---
## Which of the following is NOT an example of PII?

**Smartphone brand and model** is the option that is NOT an example of personally identifiable information (PII) in the 2025 DoD Cyber Awareness Challenge. The 2024 version swaps in **automobile make and model**, which is wrong for the same reason. A brand and model describes a product that many people own, so even when you know it belongs to someone, it cannot distinguish or trace that person. The 2026 course flips the question and asks which option IS PII.

| Version and question | Options shown | Correct answer |
|---|---|---|
| 2025: When linked to a specific individual, which is NOT an example of PII? | Fingerprint records; payment for the provision of healthcare; smartphone brand and model; mother's maiden name | **Smartphone brand and model** |
| 2024: When linked to a specific individual, which is NOT an example of PII? | Payment for the provision of healthcare; passport number; automobile make and model; fingerprint records | **Automobile make and model** |
| 2026: Which of the following is an example of PII? | Number of siblings; pet's name; mother's maiden name; favorite movie | **Mother's maiden name** |

Why each of the other options is PII:

- **Fingerprint records.** Biometric records are on the course's PII list, and NIST SP 800-122 lists fingerprints under personal characteristics.
- **Payment for the provision of healthcare.** This is protected health information (PHI), which the course defines as a subset of PII.
- **Mother's maiden name.** The course lists it as PII, and NIST names it under the name examples.
- **Passport number.** On the course's PII list, and OMB M-17-12 names passport numbers among the data elements that are particularly sensitive on their own.

## What counts as PII under federal policy?

OMB M-17-12 defines PII as information that can be used to distinguish or trace an individual's identity, either alone or when combined with other information that is linked or linkable to a specific individual. DoDI 5400.11 takes its PII definition from OMB Circular A-130, and the Cyber Awareness Challenge teaches the idea with a short list: Social Security number, date and place of birth, mother's maiden name, biometric records, protected health information and passport number.

{{figure:diagram}}

NIST SP 800-122 gives the broader list most privacy officers work from:

| NIST SP 800-122 group | Examples |
|---|---|
| Name | Full name, maiden name, mother's maiden name, alias |
| Personal identification number | Social Security number, passport, driver's license, taxpayer ID, patient ID, financial account or credit card number |
| Address | Street address or e-mail address |
| Asset information | IP or MAC address that consistently links to a person or small group |
| Telephone numbers | Mobile, business and personal numbers |
| Personal characteristics | Photographs, x-rays, fingerprints, other biometric data |
| Personally owned property | Vehicle registration number or title number |

Anything linked or linkable to one of those, such as date of birth, employment, medical, education or financial information, counts too. NIST explains the difference: linked information is logically associated with other information about the person, while linkable information could be associated with it.

## Why is a car's make and model not PII when its registration number is?

The test is whether the item points to one person. A registration or title number identifies one vehicle and, through records, its owner, which is why NIST lists it as PII. A make and model is shared by a large number of vehicles, so it narrows nothing down by itself. The same logic separates a phone number (PII) from a smartphone brand (not PII).

Context still matters. OMB M-17-12 warns that information that is not PII can become PII whenever additional information becomes available that makes it possible to identify an individual. NIST's example is a list of credit scores: alone it identifies no one, but add age, address and gender and the people become probably identifiable. The exam's "when linked to a specific individual" wording does not change the answer, because even linked, a product model reveals nothing that identifies you.

## How is PHI different from PII?

Protected health information is a subset of PII that needs extra protection. The course defines PHI as health information that identifies the individual, created or received by a healthcare provider, health plan, employer or a business associate of these, and relating to a person's physical or mental health, the provision of healthcare, or payment for the provision of healthcare. That third item is why "payment for the provision of healthcare" is PII on the exam.

## How must you protect PII under the Cyber Awareness Challenge?

The course gives specific handling rules, and later questions test them:

- Encrypt all CUI, including PII, on mobile devices and when e-mailed. The course says the most commonly reported cause of PII breaches is failure to encrypt e-mail messages containing PII.
- E-mail PII only between Government e-mail accounts, encrypted and digitally signed when possible, and never from a personal account.
- Process PII only on Government-furnished or Government-approved equipment. The 2025 payroll question makes the point: printing the data on a home computer while working remotely is the prohibited action.
- Keep PII out of shared folders unless access controls limit it to people with a need-to-know.

The [transmitting sensitive information question](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-transmitting-sensitive) covers the e-mail rules in more depth. A list of names with identifiers is CUI, which is the answer on the [personnel roster question](/study-guides/it-cybersecurity/what-type-of-information-does-this-personnel-roster-represent).

At home, the same identifiers sit on bank statements, medical bills and old cards. The course's identity lesson tells you to shred personal documents rather than throw them away.

{{product:cross-cut-shredder}}

Screens leak PII too. The 2026 course tells you to position your monitor so it is not easily observed by others when you work offsite.

{{product:privacy-screen}}

## Which related questions test the same PII rules?

The same definition drives the breach questions: what counts as a breach depends on whether PII was exposed, covered on the [PII data breach question](/study-guides/it-cybersecurity/which-of-the-following-is-responsible-for-most-of-the-recent-pii). The [DoD security training hub](/study-guides/dod-security-training) lists the CUI and privacy courses that reuse these rules.

| Question | Verified answer |
|---|---|
| Tessa processes payroll data with names, home addresses and salary. What is she prohibited from doing? (2025) | Using her home computer to print the data while working remotely |
| Travis must share travel rosters containing passport numbers. Which is an approved way to transmit them? (2026) | Encrypted Government e-mail with a digital signature |
| Which of the following is an example of PII? (2026) | Mother's maiden name |

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Information Security (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf), PII, PHI and Protecting PII/PHI sections
- [DISA, Cyber Awareness Challenge 2026 knowledge check](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pages/disacac01_05.html)
- [DISA, Cyber Awareness Challenge 2025 knowledge check (Internet Archive copy)](https://web.archive.org/web/20241122163321/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2025/pages/disacac01_05.html)
- [DISA, Cyber Awareness Challenge 2024 knowledge check (Internet Archive copy)](https://web.archive.org/web/20240301040750/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2024/pages/disacac01_05.html)
- [OMB M-17-12, Preparing for and Responding to a Breach of Personally Identifiable Information (January 3, 2017)](https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf), Sec. I definitions
- [NIST SP 800-122, Guide to Protecting the Confidentiality of PII (April 2010)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf), Sec. 2.1 and 2.2
- [DoDI 5400.11, DoD Privacy and Civil Liberties Programs (Change 1, December 8, 2020)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/540011p.pdf)

Last checked: December 15, 2026.
