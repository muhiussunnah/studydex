---
title: "How Can You Prevent Viruses and Malicious Code?"
slug: "how-can-you-prevent-viruses-and-malicious-code"
subject: "it-cybersecurity"
volume: 7400
answer: "Scan all e-mail attachments and all external files before you upload or open them. That is the keyed answer in the DoD Cyber Awareness Challenge. The course adds three rules: research any app and its vulnerabilities before downloading it to a personal device, use only approved apps on government devices, and let mobile code run only from your organization or its trusted sites."
updated: "2026-12-15"
publishAt: "2026-07-18T11:57:20.384Z"
metaTitle: "How Can You Prevent Viruses and Malicious Code?"
metaDescription: "Scan all e-mail attachments and external files: the keyed answer. Both exam versions, the course's e-mail rules, NIST controls and the signs of infection."
products: ["security-plus-book", "cac-reader", "yubikey"]
figures:
  diagram: {alt: "Diagram of the course's four rules against malicious code (scan external files, research personal apps, use only approved apps on government devices, run mobile code only from trusted sites) above a table marking which select-all options help prevent malicious code", caption: "The course's prevention rules and how to judge each option in the select-all version. Sources: DISA Cyber Awareness Challenge 2026, Web Use and Your Safety; NIST SP 800-83 Rev. 1.", width: 1600, height: 900}
  infographic: {alt: "Infographic on malicious code: five kinds named by the course, three ways it spreads and three kinds of damage, five e-mail habits, a table of NIST SP 800-83 controls by section, and four signs malicious code may be running", caption: "What malicious code is, how it spreads, e-mail habits, NIST controls and warning signs, from the DISA course and NIST SP 800-83.", width: 1200, height: 3647}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "How can you prevent viruses and malicious code? Select all that apply.", "options": ["Scan all external files before uploading them to your computer", "On personally owned devices, research any app and its vulnerabilities before downloading it", "View e-mail in the Preview Pane so you never open attachments", "Turn off automatic security updates to avoid unexpected changes"], "correct": [0, 1], "explanation": "Both correct options are course rules. The course says to view e-mail in plain text and not in the Preview Pane, and NIST SP 800-83 treats patching as a core way to stop malware, so turning off security updates makes infection more likely."}
faq:
  - q: "What is the best way to prevent malicious code?"
    a: "Scan everything that comes from outside before you open or upload it: e-mail attachments, downloaded files and removable media. The Cyber Awareness Challenge keys \"scan all e-mail attachments\" as the answer, and NIST SP 800-83 lists scanning outside media and attachments among its core policy considerations, alongside patching and running antivirus software."
  - q: "What types of malicious code does the course name?"
    a: "Viruses, Trojan horses, worms, macros and scripts. The course says malicious code spreads through e-mail attachments, downloaded files and infected websites, and that it can corrupt files, encrypt or erase your hard drive, or let hackers into your system. Mobile code, which runs from websites, can also be malicious."
  - q: "Why does the course say not to use the Preview Pane?"
    a: "Plain text shows a message without formatting, images or embedded content, which removes one way for code in a message to run. The course lists \"view e-mail in plain text and don't view e-mail in Preview Pane\" as its first e-mail rule against malicious code, ahead of looking for digital signatures, scanning attachments and deleting unverifiable mail from unknown senders."
  - q: "Is antivirus software enough to stop malware?"
    a: "No. NIST SP 800-83 calls antivirus the most commonly used technical control but pairs it with patching, least privilege, disabling AutoRun and changing default passwords. It also says user awareness supplements technical controls rather than replacing them, so safe habits and protected systems work together."
  - q: "What is mobile code?"
    a: "Mobile code is software sent from a remote system, such as a website, to run on your computer without you installing it, for example scripts in a web page. The course says mobile code can be malicious and that you should only allow it to run from your organization or your organization's trusted sites."
  - q: "What should you do if you think your computer is infected?"
    a: "Contact your security POC or help desk and follow their instructions before you keep using it. Signs the course lists include sudden pop-ups warning of a virus, new apps or browser extensions you did not install, strange pop-ups at startup or shutdown, a slower device and losing control of the mouse or keyboard."
---
## The answer: how can you prevent viruses and malicious code?

**Scan all e-mail attachments,** and scan all external files before you upload them to your computer. That is the keyed answer in the DoD Cyber Awareness Challenge. Some versions ask you to select every correct option, and the course rules decide which ones count:

| Version | Correct option(s) | Course rule |
|---|---|---|
| Single answer | **Scan all e-mail attachments** | E-mail rules: "Scan all attachments" |
| Select all that apply | **Scan all external files before uploading to your computer** | Protecting Against Malicious Code |
| Select all that apply | **Research any application and its vulnerabilities before downloading it** (personal devices) | Protecting Against Malicious Code |

The same rules appear in the 2022 Malicious Code module and the 2024 to 2026 Web Use and Your Safety modules. Options that break them are wrong:

- **Viewing e-mail in the Preview Pane.** The course says to view e-mail in plain text and not in the Preview Pane.
- **Turning off or delaying security updates.** NIST SP 800-83 treats patching as one of the main ways to stop malware.
- **Opening links, buttons or graphics in an e-mail** or a pop-up it generates. The course says not to.

## What is malicious code, and how does it spread?

Malicious code is software built to cause harm. The course names five kinds: viruses, Trojan horses, worms, macros and scripts. It spreads through e-mail attachments, downloaded files and visits to infected websites, and it can corrupt files, encrypt or erase your hard drive, and let hackers into your system.

{{figure:diagram}}

The course's four prevention rules match those routes. Scan all external files before you upload them, following your antivirus software's instructions. On personally owned devices, research any app and its vulnerabilities before you download it. On government-owned devices, use only approved and authorized apps. Let mobile code run only from your organization or its trusted sites, because mobile code can be malicious code.

The course's rules for government-furnished equipment close another route. They bar personal or unauthorized software and services such as Dropbox or peer-to-peer file sharing, because peer-to-peer software can compromise network configurations, spread viruses and spyware, and allow unauthorized access to data. They also bar illegal downloads of copyrighted programs or material, and unauthorized configuration changes.

Removable media is another way in. The course says never to plug unauthorized devices into a government system and to avoid inserting media with unknown content; see [what is true of removable media and PEDs](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-removable-media-and-portable).

## How do you handle e-mail safely?

Treat every attachment and link as a possible carrier. The course's e-mail rules are to view mail in plain text rather than the Preview Pane, look for digital signatures if your organization uses them, scan all attachments, delete mail from unknown senders when you cannot confirm it is authentic, never e-mail infected files to anyone, and never open links, buttons or graphics in a message.

Short links deserve extra care because they hide where they lead; see [what is true of compressed URLs](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-compressed-urls). Do not forward virus warnings to coworkers either. Many are [internet hoaxes](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-internet-hoaxes), and NIST SP 800-83 tells organizations to caution users against forwarding malware alerts before they are confirmed.

NIST's awareness guidance adds a few habits the course implies but does not spell out: do not open files with extensions often tied to malware, such as .bat, .com, .exe, .pif and .vbs, and if an unexpected attachment arrives even from someone you know, confirm it with the sender by phone before opening it.

## What do federal guidelines add to the course?

NIST SP 800-83 Revision 1, the federal guide to malware prevention, backs the course's habits with technical controls. It says awareness should supplement technical controls, not replace them, so scanning and careful clicking work best on a computer that is patched, hardened and running antivirus.

| NIST SP 800-83 section | Control |
|---|---|
| 3.1 Policy | Scan media from outside the organization before use; scan e-mail attachments before opening; restrict removable media |
| 3.2 Awareness | Don't open suspicious attachments or links; don't click suspicious pop-ups; don't disable antivirus or firewalls; don't use administrator accounts for daily work; don't download from untrusted sources |
| 3.3 Vulnerability Mitigation | Apply patches; follow least privilege; remove or change default usernames and passwords; disable automatic execution such as AutoRun |
| 3.4.1 Antivirus Software | Scan files as they are downloaded, opened or run; scan e-mail attachments; scan hard drives regularly |

Two of these controls explain rules you meet at work. Least privilege matters because, as NIST puts it, malware often needs administrator-level privileges to exploit a vulnerability, so a standard user account limits the damage. Macro security settings, which allow macros only from trusted locations or ask before running each one, cut the chance of an infection from a document.

For a deeper look at malware types and these controls, a CompTIA Security+ study guide covers both in more detail than the annual course.

{{product:security-plus-book}}

## What are the signs of an infection, and what should you do?

The course lists six incident indicators: sudden flashing pop-ups warning that your computer is infected, new apps or programs, strange pop-ups during startup, use or shutdown, a device that slows down, new browser extensions or tabs, and loss of control of the mouse or keyboard. If you see them, contact your security POC or help desk.

Do not click a pop-up that claims your computer is infected, and do not keep working on sensitive files until the help desk says the device is clean. NIST says users should know how to recognize an infected host, how to report a suspected incident, and what they may be asked to do, such as updating antivirus software or scanning the host. It also notes that organizations may temporarily disconnect infected hosts from networks to contain an incident, so expect instructions to follow.

Your CAC has its own rule here. The course says not to use your CAC on systems without updated security protections and antivirus, and never to use a DoD PKI token on a computer with out-of-date software or without spyware and malware protection. If you use a card reader at home, the [home computer checklist](/study-guides/it-cybersecurity/how-can-you-protect-your-home-computer-cyber-awareness) covers the setup.

{{product:cac-reader}}

More answers for the rest of the course are on the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Web Use and Your Safety (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_WebUse.pdf), Malicious Code, Protecting Against Malicious Code and Incident Indicators sections
- [DISA, Cyber Awareness Challenge 2026: Government Facilities and Resources (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_GovtFacilitiesResources.pdf), CAC/PIV Card Protection and DoD PKI Tokens sections
- [NIST SP 800-83 Rev. 1, Guide to Malware Incident Prevention and Handling for Desktops and Laptops (July 2013)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf), Sections 3.1 to 3.4.1 and 4.1.2

Last checked: December 15, 2026.
