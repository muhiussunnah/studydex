---
title: "How Can You Prevent Spillage? Cyber Awareness Answer and Send Checklist"
slug: "how-can-you-prevent-spillage"
subject: "dod-security-training"
volume: 5400
answer: "Label all files with appropriate classification markings. That is the correct option in the 2026 DoD Cyber Awareness Challenge. Older versions word it more fully: label all files, removable media and subject headers. The course adds four habits: check that you are on the correct network, keep unclassified work off classified networks, know the markings, and follow transfer procedures."
updated: "2026-12-30"
publishAt: "2026-12-30T16:01:00.000Z"
metaTitle: "How Can You Prevent Spillage? Cyber Awareness Answer"
metaDescription: "Prevent spillage by labeling all files with appropriate classification markings. See why the other options fail, plus a stop, fix or send check for e-mail."
products: ["index-cards", "cac-reader", "privacy-screen", "security-plus-book"]
figures:
  diagram: {alt: "Five checks to make before sending a file or e-mail (network, content, marking, thread, recipients) above a table of the four 2026 course options, with 'label all files with appropriate classification markings' marked correct", caption: "The five checks before you send, and the 2026 course options. Sources: DISA Cyber Awareness Challenge 2026, Information Security; 32 CFR 2001.23.", width: 1600, height: 900}
  infographic: {alt: "Infographic on labels that prevent spillage: 27 of 31 CUI e-mails and 139 of 300 documents in a 2023 audit lacked CUI headers and footers, how to mark classified and CUI e-mail, which standard form goes on which media, and four shortcuts that do not work", caption: "Where each label goes, how often labels were missing in a DoD Inspector General sample, and which shortcuts fail. Sources are listed below.", width: 1200, height: 3382}
widget:
  type: "checklist-sorter"
  placement: "top"
  props: {"title": "Before you hit send", "prompt": "Tick everything that is true of the file or e-mail in front of you, then press Check.", "groups": [{"id": "stop", "label": "Stop: do not send", "description": "Sending could put information on a system or in hands not authorized for it."}, {"id": "fix", "label": "Fix first, then send", "description": "The information may go, but not in its present state."}, {"id": "fine", "label": "Fine as it is", "description": "Nothing here blocks the message on its own."}], "items": [{"label": "The text started on a classified network and I took the sensitive parts out myself", "group": "stop", "why": "Your own edit does not downgrade information. The DISA course says to follow procedures for transferring data to other networks.", "action": "Leave it where it is and ask your security point of contact how approved transfers are done."}, {"label": "I am not sure this network is approved for the level of the information", "group": "stop", "why": "The course's first prevention rule is to check that you are on the correct network for the level of data.", "action": "Find the marking or ask the originator before you type or attach anything."}, {"label": "It contains PII or other CUI and one address is a personal e-mail account", "group": "stop", "why": "The course says never to use personal e-mail for PII, which may only go between Government e-mail accounts.", "action": "Use the recipient's official address, or ask your security office for an approved method."}, {"label": "The attachment is on a drive that was once used on a classified system", "group": "stop", "why": "Equipment may not cross classification boundaries, even if its memory has been purged (DISA course).", "action": "Do not plug it in. Give it to your security office."}, {"label": "I want to paste the text into a public AI tool to shorten it first", "group": "stop", "why": "ISOO Notice 2026-01 bars agency staff from entering classified information or CUI into AI systems that are internet-enabled, tied to infrastructure outside agency control, or not accredited for it.", "action": "Edit by hand, or use a tool your organization has approved for that level of information."}, {"label": "Each fact is unclassified, but together they show something I would not say aloud", "group": "stop", "why": "The course warns that aggregated information may be classified at a higher level than its parts.", "action": "Check the security classification guide, or ask a classifier to review the combination."}, {"label": "It contains CUI and has no CUI marking at the top", "group": "fix", "why": "NARA's e-mail tip says a banner marking must appear at the top of the message. DoD also puts CUI at the bottom and adds a designation indicator.", "action": "Add the marking to the message and to each attached document."}, {"label": "It contains PII and encryption is off", "group": "fix", "why": "The course calls failure to encrypt e-mail the most commonly reported cause of PII breaches.", "action": "Turn on encryption and sign digitally before you send."}, {"label": "It is a reply or forward and I have not read the whole thread below", "group": "fix", "why": "32 CFR 2001.23(b)(6) makes the marking of a classified reply cover the entire string and its attachments. NARA asks you to carry CUI markings forward too.", "action": "Read to the bottom, then mark for the most sensitive part or start a clean message."}, {"label": "The subject line gives away the sensitive detail", "group": "fix", "why": "32 CFR 2001.23(b)(4) treats a subject line as its own portion with its own marking.", "action": "Write a neutral subject and keep the detail in the marked body."}, {"label": "It has a link or attachment and no digital signature", "group": "fix", "why": "The course tells you to use a digital signature when sending attachments or hyperlinks, as DoD requires.", "action": "Sign the message with your CAC certificate."}, {"label": "It links to a shared folder and I do not know who can open that folder", "group": "fix", "why": "The course says to keep CUI out of shared folders unless access controls limit it to people with a need-to-know.", "action": "Check the permissions, remove extra people, then send the link."}, {"label": "I am using a distribution list and have not checked who is on it", "group": "fix", "why": "The course says not to share information without checking need-to-know.", "action": "Open the list, or address only the people who need the message."}, {"label": "It is unclassified, holds no CUI, and I am on the unclassified network", "group": "fine", "why": "Content and network match, which is the test the course asks you to apply."}, {"label": "It is CUI, marked and encrypted, going between Government accounts to someone who needs it", "group": "fine", "why": "That meets the course's rules on marking, encryption, account type and need-to-know."}, {"label": "It is classified, fully marked, and staying on a network approved for that level", "group": "fine", "why": "Classified e-mail is allowed on classified systems when it is marked as 32 CFR 2001.23 requires."}], "resultLabel": "Your message", "emptyText": "Nothing ticked. If none of these fits, check the network, the marking and the recipients once more before you send.", "footnote": "Built by StudyDex from the DISA Cyber Awareness Challenge 2026, 32 CFR 2001.23, NARA's CUI e-mail marking tip, DODIG-2023-078 and ISOO Notice 2026-01. One Stop outweighs any number of Fine results. Do not type real content into any website to test it."}
faq:
  - q: "Which of the following may help to prevent spillage?"
    a: "Label all files, removable media, and subject headers with appropriate classification markings. This is the older wording of the question, and the 2026 course text still uses the same rule. If your version offers a different set of choices, look for the option about markings, the correct network or approved transfer procedures."
  - q: "Which step should you NOT take to protect against spillage?"
    a: "Purging a device's memory before connecting it to a classified network. That was the odd one out in the 2024 challenge. The course says equipment must not cross classification boundaries even if its memory has been purged, so clearing it first does not make the connection acceptable."
  - q: "Does encrypting a file prevent spillage?"
    a: "Not by itself. Encryption protects data in transit, and DoD requires it when you e-mail PII or other CUI. It does not change the classification of the content or make an unapproved network acceptable. Pick the right network first, then mark the file, then encrypt where the rules call for it."
  - q: "Can using a classified network for everything prevent spillage?"
    a: "No. The course lists this as a cause of spillage, not a cure. Unclassified work done on a classified network has to be moved off it later, and that move creates the danger. It also uses mission bandwidth and may illegally shield records from Freedom of Information Act requests."
  - q: "Does spillage prevention apply to CUI?"
    a: "Yes. The CNSSI 4009 glossary counts CUI placed on a system not authorized for it as spillage. Mark the message, encrypt it, never use personal e-mail for it, and keep it out of shared folders that people without a need-to-know can open."
  - q: "What should you do if the message has already gone?"
    a: "Notify your security point of contact immediately. Do not delete the message, forward it or keep reading it, because the response team needs to see where it went. Deleting your copy leaves the others in place on servers, in backups and in the recipients' mailboxes."
---
## How can you prevent spillage? The Cyber Awareness answer

**Label all files with appropriate classification markings.** That is the option to choose in the 2026 DoD Cyber Awareness Challenge. A label tells the next person which network, container and recipients are allowed. Without one, they have to guess. The other three options describe ways that spills start.

| 2026 option | Verdict | Why |
|---|---|---|
| Label all files with appropriate classification markings | **Correct** | It is on the course's own prevention list |
| Clear the memory of any device used to transfer files from a classified network | Wrong | Equipment may not cross classification boundaries, even with its memory purged |
| Use a temporary Internet connection to transfer unclassified files from a classified network | Wrong | Any unauthorized connection "creates a high potential for spillage" |
| Use a classified network for unclassified work | Wrong | Moving that work off the network later creates the danger |

The question has appeared in at least three forms, and the answer moves with the wording:

| Version | Question | Answer |
|---|---|---|
| 2026 | How can you prevent spillage? | Label all files with appropriate classification markings |
| 2024 | Which is a step you should NOT take to protect against spillage? | Purge any device's memory before connecting it to a classified network |
| Older, from community copies | Which of the following may help to prevent spillage? | Label all files, removable media, and subject headers with appropriate classification markings |

Read the stem twice. In the 2024 form, the labeling option is a wrong choice, because the question asks for the bad idea. To drill the difference, write one option per card and sort the cards into "prevents" and "causes."

{{product:index-cards}}

## What should you check before you hit send?

Check five things in this order: the network, the content, the marking, the thread and the recipients. DoD's information security manual names e-mail as the most common way classified data spills, in the body or in an attachment. The send button is where a last look pays off.

{{figure:diagram}}

1. **Network.** Is this system approved for the most sensitive thing in the message? If you are unsure, stop.
2. **Content.** Read the attachment too, including hidden columns, comments and speaker notes. Facts that are harmless alone can be classified together.
3. **Marking.** Does the message carry the right banner, and does each file?
4. **Thread.** Scroll to the bottom. A short reply sends everything beneath it.
5. **Recipients.** Does every person on the list need it, and is each one an official account?

The tool at the top of this page runs the same checks on your own message and tells you whether to stop, fix something or send.

## Where does each classification label go?

A label belongs on every place where someone could meet the information: the document, the message, the subject line and the media. Classified information and CUI follow different rules, so the table keeps them apart. When you create a document from existing sources, copy the markings by the [steps in derivative classification](/study-guides/dod-security-training/steps-in-derivative-classification).

| Item | Classified | CUI |
|---|---|---|
| E-mail body | Overall marking in the first line and at the end, after the signature block; every portion marked | Banner at the top. DoD also requires it at the bottom, plus a designation indicator |
| Subject line | Portion mark *before* the subject, for the subject's own content only | "Contains CUI" may be added to alert the reader |
| Reply or forward | Marked for the whole string and all attachments | Carry the existing markings forward |
| Hard drives, disks, USB drives | SF 706 (Top Secret), SF 707 (Secret), SF 708 (Confidential) | SF 902, or SF 903 for USB-size media |
| Unclassified media near classified systems | SF 710 (Unclassified) | Not applicable |

The subject line catches many people. Suppose a Secret message has a harmless subject. Under 32 CFR 2001.23(b)(4), the subject is marked (U), because the mark covers the subject's own words and must not reflect the body or attachments. The overall marking goes in the body. For more on CUI markings, see [CUI Basic vs CUI Specified](/study-guides/dod-security-training/cui-basic-vs-cui-specified).

## How often are the labels missing?

Often enough that you cannot treat a missing label as proof that a file is safe. In a 2023 audit, the DoD Inspector General tested CUI from DoD components and contractors. Of 31 e-mails with CUI, 27 had no CUI header or footer. Of 300 documents, 139 lacked them.

The auditors used a nonstatistical sample of CUI, so the figures do not describe every office, and they say nothing about classified files. It still shows why the course pairs labeling with knowing the markings. If a file looks sensitive and has no label, ask the sender before you pass it on.

## Which shortcuts do not prevent spillage?

Clearing a device, trimming a file yourself or opening a quick internet connection does not make a transfer safe. Each one skips the approved procedure, and that procedure is the actual control. These are the shortcuts that sound reasonable at a busy desk:

| Shortcut | Why it fails | Source |
|---|---|---|
| Wipe the thumb drive, then use it on the other network | Boundaries hold even after purging | DISA course |
| Copy the file to a drive to move it down | Do not download data from classified networks to removable media | DISA course |
| Delete the sensitive lines and send the rest | Transfers to other networks follow set procedures, not personal judgment | DISA course |
| Let a public chatbot rewrite the text | Classified information and CUI may not go into internet-enabled or unaccredited AI systems | ISOO Notice 2026-01 |
| Work on the classified side "to be safe" | The later move to unclassified media creates the danger | DISA course |

The first two rows are the reason [removable media](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-removable-media-and-portable) gets its own lesson in the course.

## Which tools and habits help you prevent spillage?

Good habits do most of the work. Pull your CAC when you leave the desk, retrieve printouts at once, and look at the network banner before you open a file. Sign and encrypt messages that carry PII or other CUI. If you are allowed to use your CAC on a second computer, a card reader lets you sign and encrypt there too. Ask your security office first, because a reader does not make a computer approved for controlled work.

{{product:cac-reader}}

Prevention can still fail. If it does, the next steps matter more than the cause, and they start with telling your security point of contact. Our guide on [what is true of spillage and what to do after it](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-spillage) covers reporting and cleanup. For related topics, start from the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Information Security (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf), Spillage and Protecting PII/PHI sections
- [DISA, Cyber Awareness Challenge 2026: Removable Media and Mobile Devices (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_RemovableMediaMobileDevices.pdf)
- [DISA, Cyber Awareness Challenge 2026 knowledge check](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pages/disacac01_05.html) and the [2024 version (Internet Archive copy)](https://web.archive.org/web/20240301040750/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2024/pages/disacac01_05.html)
- [32 CFR 2001.23, Classification marking in the electronic environment](https://www.ecfr.gov/current/title-32/section-2001.23) and [32 CFR 2001.80, standard forms](https://www.ecfr.gov/current/title-32/section-2001.80) (eCFR)
- [DoDM 5200.01 Volume 3, Protection of Classified Information](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol3.pdf), Enclosure 7, data spills
- [NARA, CUI e-mail marking tip](https://www.archives.gov/files/cui/documents/cui-email-marking-tip-20180605.pdf) and [CUI media labels SF 902 and SF 903](https://www.archives.gov/cui/additional-tools)
- [DoD Inspector General, DODIG-2023-078, Audit of the DoD's Implementation and Oversight of the CUI Program (June 1, 2023)](https://www.oversight.gov/sites/default/files/documents/reports/2023-07/DODIG-2023-078.pdf)
- [ISOO Notice 2026-01, Responsible use of classified information and CUI with AI (March 30, 2026)](https://www.archives.gov/files/isoo/notices/isoo-notice-2026-01-responsible-use-of-cnsi-and-cui-with-ai-508.pdf)
- [NIST CSRC glossary: spillage (CNSSI 4009-2022)](https://csrc.nist.gov/glossary/term/spillage)

Last checked: December 23, 2026.
