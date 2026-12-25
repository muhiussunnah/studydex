---
title: "Which of the Following Is True of Spillage? (Answer + What to Do)"
slug: "which-of-the-following-is-true-of-spillage"
subject: "it-cybersecurity"
volume: 4700
answer: "It can be either inadvertent or intentional. That is the true statement in the DoD Cyber Awareness Challenge. Spillage happens when information moves from a higher classification or protection level to a lower one, such as Secret data on an unclassified system. If you suspect it, notify your security point of contact immediately, and do not delete, forward or keep reading the file."
updated: "2026-12-15"
publishAt: "2026-07-21T09:09:37.981Z"
metaTitle: "Which of the Following Is True of Spillage? (Cyber Awareness)"
metaDescription: "Spillage can be either inadvertent or intentional: that is the true statement. Why the other 3 options are wrong, plus the 4 steps to take if it happens."
products: ["privacy-screen", "security-plus-book", "cac-reader"]
figures:
  diagram: {alt: "Diagram of the four spillage response steps (notify your security POC, do not delete, do not forward or read on, secure the area) above a table of the four exam options, with only 'it can be either inadvertent or intentional' marked true", caption: "The true option and the four response steps from the DISA Cyber Awareness Challenge. Sources: DISA Cyber Awareness Challenge 2026, Information Security; DoDM 5200.01 Vol. 3, Encl. 7.", width: 1600, height: 900}
  infographic: {alt: "Infographic on classified data spills: a spill is reported to at least five offices, what counts as spillage, sanitize versus destroy rules for Secret and Top Secret, SAP or SCI media, four prevention rules, e-mail as the most common route, and what to do about leaked classified information online", caption: "What counts as a spill, who must be told, what happens to the media and how to prevent it, from DoDM 5200.01 Vol. 3, CNSSI 4009 and the DISA course.", width: 1200, height: 4240}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "Which of the following is true of spillage?", "options": ["It can happen either inadvertently or intentionally", "It occurs when permission to transfer information is granted and later revoked", "It only refers to classified information that becomes publicly available", "It describes information spilled to either a lower or a higher protection level"], "correct": [0], "explanation": "The DISA course says spillage can be either inadvertent or intentional. It defines spillage as information moving from a higher classification or protection level to a lower one, so the 'lower or higher' option is wrong. A spill needs no public release, and revoked permission has nothing to do with it."}
faq:
  - q: "Is spillage always intentional?"
    a: "No. The Cyber Awareness Challenge says spillage can be either inadvertent or intentional. Many real spills are accidents, such as pasting classified text into an e-mail on an unclassified network, but intent does not change what you do: notify your security POC immediately and leave the files alone until security tells you otherwise."
  - q: "Who do you report spillage to?"
    a: "Your security point of contact, immediately. Behind that report, DoDM 5200.01 Volume 3 says a classified spill must reach, at a minimum, the original classification authority, the information owner, the information assurance manager, the activity security manager and the responsible incident response center. You do not have to notify each of them yourself."
  - q: "Can I delete a spilled e-mail myself?"
    a: "No. The course tells you not to delete suspected files, and not to forward, read further or manipulate them. Deleting your copy leaves the data in other mailboxes, on servers and in backups while erasing the trail investigators need. Security and IT staff run the cleanup with approved procedures."
  - q: "Does CUI count as spillage?"
    a: "Yes, under the CNSSI 4009 glossary definition, which covers classified information or Controlled Unclassified Information moved onto a system not authorized to hold it. The Cyber Awareness Challenge also tells you to process CUI only on government-furnished or government-approved equipment and never to e-mail PII from a personal account."
  - q: "What is the most common cause of a data spill?"
    a: "E-mail. DoDM 5200.01 Volume 3 names e-mail, in the message body or an attachment, as the most common way classified spills occur. That is why the course stresses checking which network you are on and labeling subject headers and attachments with the correct classification before you send anything."
  - q: "What happens to a computer after a classified spill?"
    a: "It depends on the level. For Secret and below, DoDM 5200.01 Volume 3 allows overwriting and sanitization, so the media can go back into service. For Top Secret, SAP or SCI there is no approved sanitization short of physical destruction, although the media can be reclassified at the higher level instead."
---
## The answer: which of the following is true of spillage?

**It can be either inadvertent or intentional.** That is the true statement on the DoD Cyber Awareness Challenge. DISA's course defines spillage as information "spilled" from a higher classification or protection level to a lower one, and says in the same passage that it can happen by accident or on purpose. Each of the other three options breaks that definition.

| Option you see | Verdict | Why |
|---|---|---|
| It can be either inadvertent or intentional | **True** | The DISA Information Security module says exactly this |
| It occurs when authorization to transfer information is granted and later revoked | False | Spillage is about where information lands, not about permission changing after the fact |
| It refers only to classified information that becomes publicly available | False | No public release is needed. Secret data in an unclassified mailbox is a spill even if no outsider sees it, and CNSSI 4009 also covers CUI |
| It describes information spilled to either a lower or higher level | False | The direction is one way, higher to lower. Some answer sites key this option, and they are wrong |

The same module answers the related questions in this part of the course:

| Related exam question | Answer from the course text |
|---|---|
| Which of the following may help prevent spillage? | Be aware of classification markings and all handling caveats; label files, removable media and subject headers with the right classification |
| What should you do if you suspect spillage? | Notify your security point of contact (POC) immediately; do not delete, forward, read further or manipulate the file; secure the area |
| You find classified information on a public website. What do you do? | Do not download it; note identifying details and the URL; report it to your security POC; refer questions to public affairs |

## What counts as spillage?

Spillage is a security incident in which information lands on a system or network not authorized to hold it. The CNSSI 4009 glossary defines it as an incident that transfers classified information or CUI onto an information system not authorized for it. DoDM 5200.01 Volume 3 names three cases for classified data: an unclassified system, a system of lower classification, or a system not accredited for that category.

{{figure:diagram}}

Examples that fit those definitions:

- A Secret paragraph pasted into an e-mail on an unclassified network.
- SCI saved or processed on SIPRNet. DoDM 5200.01 Vol. 3 (Enclosure 7) says SCI may be processed only on a system accredited for SCI, such as JWICS, and that moving it to SIPRNet is a spill from a higher to a lower domain.
- A file from a classified network copied to a thumb drive. The course says never to download data from classified networks onto removable storage media.
- PII or other CUI placed on a personal device or a personal e-mail account, which the course forbids and which fits the CNSSI 4009 definition.

Two points the exam leans on: intent does not matter, and no outsider has to see the data. DoDM 5200.01 Vol. 3 handles every classified spill as a possible compromise until an inquiry decides whether an unauthorized disclosure actually happened.

## What should you do if spillage occurs?

Notify your security POC immediately. Do not delete the suspected files, and do not forward, read further or manipulate them. Secure the area so nobody else views or uses the system. Those four steps come straight from the course. Everything after that, including cleaning the system, belongs to security and IT staff.

Behind your report, CNSS Policy 18 (as described in DoDM 5200.01 Vol. 3, Enclosure 7) requires the spill to be:

1. **Reported**, at a minimum, to the original classification authority (OCA), the information owner or originator, the information assurance manager (IAM), the activity security manager and the responsible computer incident response center.
2. **Isolated and contained** to limit damage and preserve evidence. All affected media is treated as classified at the level of the spilled data until remediation is done and verified.
3. **Verified** as classified by the information owner, who also makes sure an assessment is done.

Keep talk about the spill itself on secure channels where you can. The manual says details of a spillage incident are protected from disclosure, and remediation teams must be cleared to the level of the spilled data. For SCI, the course adds that you should not describe the people, file location, system or URL involved until secure two-way communication is available.

## Why shouldn't you delete or forward a spilled file?

Deleting a spilled file does not remove it. The manual names e-mail as the most common way spills happen, and one message can sit in sent folders, other inboxes, servers and nightly backups. Deleting your copy hides the trail the inquiry needs, and forwarding spreads classified data to more systems that each need cleaning.

What security can do with the affected media depends on the level spilled (DoDM 5200.01 Vol. 3, Enclosure 7):

| Level spilled | What happens to the media |
|---|---|
| Secret and below | Overwriting and sanitization are possible, and the media can go back into service |
| Top Secret, SAP or SCI | No approved overwriting or sanitization short of physical destruction; the media may instead be reclassified at the higher level |
| Any level, on a personally owned device | Report it to security officials immediately so remediation can start |

The manual also warns that cleaning up Top Secret, SAP or SCI spills on portable devices may mean destroying the hardware. Speed matters, because early identification keeps backup servers and off-site copies from spreading the data further.

## How do you prevent spillage?

Check that you are on the right network for the level of the data before you save, send or print, and mark everything you create. The course's prevention list is short, and each rule closes off one common route a spill takes.

| Prevention rule (DISA course) | What it stops |
|---|---|
| Check that you are using the correct network for the level of data | Classified work done on an unclassified system |
| Do not use a classified network for unclassified work | A spill when that work is later moved to unclassified media or paper; it also wastes mission bandwidth and can shield records from FOIA |
| Know the classification markings and handling caveats | Mishandling a document you did not create |
| Label files, removable media and subject headers | Someone downstream treating classified data as unclassified |
| Follow procedures for transfers to outside agencies and non-government networks | Uncontrolled transfers |
| Never move a device across classification boundaries, even after purging its memory | A device carrying classified data onto a lower network |

Marking rules come from derivative classification: see [the steps in derivative classification](/study-guides/dod-security-training/steps-in-derivative-classification). For CUI, which can also spill under CNSSI 4009, see [CUI Basic vs CUI Specified](/study-guides/dod-security-training/cui-basic-vs-cui-specified). Removable media are a frequent path, covered in [what is true of removable media and PEDs](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-removable-media-and-portable).

Exposure can also be visual. When you work with unclassified or CUI material in public, the course tells you to be careful what is visible on your screen and to consider screen protection. A filter narrows the viewing angle; it does not make any device approved for sensitive work.

{{product:privacy-screen}}

## What if you find classified information on the internet?

Treat it as still classified. The course says leaked classified or controlled information keeps that status even after it has been compromised. Do not download it, because putting it on your computer can create a new spill. Note identifying details and the URL, report it to your security POC, and send any outside questions to your public affairs office.

This catches people who see leaked documents in news coverage or on social media. Silence matters too: the course warns that a comment from you could be treated as official confirmation by a government spokesperson. SCI has its own transmission and courier rules; see [what is true of transmitting SCI](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-transmitting-sensitive). More classification and CUI guides are on the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Information Security (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf), Spillage, Responding to Spillage and SCI sections
- [DISA, Cyber Awareness Challenge 2026: Removable Media and Mobile Devices (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_RemovableMediaMobileDevices.pdf)
- [DoDM 5200.01 Volume 3, DoD Information Security Program: Protection of Classified Information](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol3.pdf), Enclosure 7, Data spills and SCI processing
- [NIST CSRC glossary: spillage (from CNSSI 4009-2022)](https://csrc.nist.gov/glossary/term/spillage)

Last checked: December 15, 2026.
