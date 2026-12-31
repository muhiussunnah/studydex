---
title: "Social Engineering: Definition, the Types and What to Do at Work"
slug: "social-engineering"
subject: "it-cybersecurity"
volume: 14800
answer: "Social engineering is tricking a person into giving up information, access or money instead of breaking into the computer. NIST defines it as an attempt to trick someone into revealing information, such as a password, that can be used to attack systems. The main types are phishing, spear phishing, whaling, smishing, vishing, pretexting and tailgating. Do not click or reply. Report it to your security contact."
updated: "2027-02-16"
publishAt: "2027-02-16T16:34:00.000Z"
metaTitle: "Social Engineering: Definition, Types and Examples"
metaDescription: "Social engineering is tricking people into giving up information or access. See the types with sample messages, the course answers and who to report to."
products: ["yubikey", "security-plus-book", "webcam-cover", "privacy-screen"]
figures:
  diagram: {alt: "Table that names a social engineering technique by how it reached you: mass e-mail or pop-up is phishing, an e-mail with your name or project is spear phishing, a senior official as target is whaling, a text is smishing, a call is vishing, an invented role is pretexting, following you through a badge door is tailgating and a found USB drive is baiting, each with the first move", caption: "Eight techniques, sorted by how they reach you, with the first move for each. Sources: DISA Cyber Awareness Challenge 2026 and CISA.", width: 1600, height: 900}
  infographic: {alt: "Social engineering infographic: 191,561 phishing and spoofing complaints to the FBI in 2025; average reported loss per complaint of $123,005 for business email compromise, $44,664 for tech support, $24,610 for government impersonation and $1,127 for phishing; the five cue types in the NIST Phish Scale; why a message with few cues is harder to spot; and who to tell after each kind of attack", caption: "Complaints and losses, the NIST cue types and the reporting list on one page. Sources: FBI IC3 2025 report, NIST TN 2276, DISA, CISA and FTC. Averages are our arithmetic.", width: 1200, height: 3908}
widget:
  type: "checklist-sorter"
  placement: "top"
  props: {"title": "What kind of attack is this?", "prompt": "Tick everything that happened. Real attacks often combine two or three techniques.", "groups": [{"id": "phish", "label": "Phishing", "description": "Sent to many people, from a sender that looks plausible"}, {"id": "spear", "label": "Spear phishing", "description": "Aimed at you, your team or your organization"}, {"id": "whale", "label": "Whaling", "description": "Spear phishing aimed at a senior official"}, {"id": "smish", "label": "Smishing", "description": "By text or chat message"}, {"id": "vish", "label": "Vishing", "description": "By voice call"}, {"id": "pretext", "label": "Pretexting", "description": "An invented role or story that makes the request sound normal"}, {"id": "door", "label": "Tailgating or piggybacking", "description": "Getting through the door on your badge"}, {"id": "bait", "label": "Baiting", "description": "An object left for you to pick up and use"}, {"id": "push", "label": "Push bombing", "description": "Sign-in prompts sent until someone accepts"}, {"id": "elicit", "label": "Elicitation", "description": "Friendly questions that collect information"}], "items": [{"label": "An e-mail says I must validate or update my account", "group": "phish", "why": "The 2026 DISA course lists a claim that you must update or validate information as a phishing sign.", "action": "Open the site from your own bookmark, and report the e-mail to your security point of contact (POC) or help desk."}, {"label": "A pop-up says I have a virus and gives a number to call", "group": "phish", "why": "DISA names this one directly: a message asking you to call a number to change something on your computer, such as removing a virus.", "action": "Close the browser and call the help desk on the number you already have."}, {"label": "The message threatens a deadline or a penalty", "group": "phish", "why": "Threats of dire consequences are on DISA's list. NIST counts urgency and threatening language as two separate cues.", "action": "Treat the deadline as a reason to slow down. Check with the organization through a number you know is real."}, {"label": "It uses my name, my project or a partner organization", "group": "spear", "why": "DISA says to be wary of suspicious e-mail that uses your name or seems to come from inside your organization or a related one.", "action": "Confirm with the supposed sender in a new message or a call, and report it to your security POC."}, {"label": "Several co-workers received a similar message", "group": "spear", "why": "Spear phishing targets individuals, groups or whole organizations, so a team can be the target.", "action": "Report it even if a colleague already did. Your copy can show details theirs did not."}, {"label": "It targets a senior leader with a believable, current topic", "group": "whale", "why": "DISA describes whaling as an individualized message that uses the name, title and contacts of a senior official.", "action": "Staff who handle the inbox should verify the request by phone and report it to the security POC."}, {"label": "A text wants me to fix an address or a payment by link", "group": "smish", "why": "DISA calls this smishing: a text meant to get your information or access to your device.", "action": "Do not reply or open the link. Delete it. On a personal phone you can first forward it to 7726."}, {"label": "A text or chat asks for a sign-in code", "group": "smish", "why": "The CISA, NSA and FBI guide says attackers use texts and chat apps to obtain login credentials.", "action": "Never share the code. Change the password if you did not start the sign-in."}, {"label": "A caller from the 'help desk' wants me to install something", "group": "vish", "why": "DISA defines vishing as a voice call that deceives you into giving information or installing software.", "action": "Hang up and call the help desk yourself on the number you already use."}, {"label": "The voice sounds like my boss, but the request is odd", "group": "vish", "why": "DISA warns that generative AI can produce convincing audio, including a voice.", "action": "End the call and ring your boss on a number you already have before you do anything."}, {"label": "A stranger says he is a new employee, repairer or researcher", "group": "pretext", "why": "CISA uses these same three roles as examples of how an attacker appears respectable.", "action": "Verify the person with the office they claim to come from. Do not answer questions about staff or the network."}, {"label": "Someone asks me to hold a badge door", "group": "door", "why": "DISA says not to let others piggyback into secure areas.", "action": "Ask them to badge in. If they cannot, walk them to the visitor desk or call security."}, {"label": "A person without a badge is in a work area", "group": "door", "why": "The DISA facilities sheet says to challenge people without proper badges and to report suspicious activity.", "action": "Ask who they are here to see, then tell security."}, {"label": "I found a USB drive or was handed one", "group": "bait", "why": "CISA says never to plug in an unknown USB drive, even to find out who owns it.", "action": "Give it to security or the IT department."}, {"label": "My phone keeps asking me to approve a sign-in", "group": "push", "why": "CISA describes push bombing as notifications sent until the user presses Accept.", "action": "Deny it, change that password and tell the help desk. Someone may already have the password."}, {"label": "A foreign contact praises my work and wants to know more", "group": "elicit", "why": "This is a 2026 knowledge check scenario. DISA tells you to report cultivation contacts by foreign nationals.", "action": "Do not reply with details, even unclassified ones. Report the contact to your security POC."}], "resultLabel": "Techniques in play", "emptyText": "Nothing ticked. If something still feels wrong, ask your help desk before you act on it.", "footnote": "For training and awareness. Your organization's reporting procedure comes first."}
  caption: "Built from the DISA Cyber Awareness Challenge 2026 course sheets, CISA guidance and the joint CISA, NSA and FBI phishing guide. The signs are our own wording."
faq:
  - q: "What do vishing and smishing refer to?"
    a: "Both are forms of phishing named after the channel. Vishing uses a voice call to get personal information or to have you install software. Smishing uses a text message (SMS). The DISA course advice differs: let unknown callers go to voicemail, and delete a suspicious text without replying or opening the link."
  - q: "Social engineering attacks rely on which of the following?"
    a: "Pick the option about people: human interaction, trust or human error. CISA describes the attack as one that uses human interaction, or social skills, to obtain information about an organization or its systems. Options about software flaws, weak encryption or guessing a password by brute force describe technical attacks instead."
  - q: "What is the difference between phishing and spear phishing?"
    a: "The aim. Phishing goes to many people and works if a few respond. Spear phishing targets a person, a group or an organization, so it may use your name, a real project or a partner's name. Whaling is the same idea aimed at a senior official."
  - q: "Is tailgating a form of social engineering?"
    a: "Yes. The person uses courtesy or a story to get through a door without a badge, so the target is your behavior and not the lock. DISA's 2026 facilities sheet calls it piggybacking and tells everyone to badge in, to challenge people without proper badges and to report suspicious activity."
  - q: "What should I do if I already clicked or gave my password?"
    a: "Tell your help desk or security point of contact at once, even if nothing seems wrong. CISA says to change any password you may have revealed, and to change it everywhere you used it. If bank details were involved, call the bank and watch the account. Fast reporting helps others who received the same message."
  - q: "Can AI make social engineering harder to spot?"
    a: "Yes. DISA warns that generative AI can create convincing e-mail, audio, voices and video. The FBI counted more than 22,000 complaints with an AI element in 2025, with losses above $893 million. Good grammar or a familiar voice proves nothing, so verify the request through a second channel."
---
## What is social engineering?

**Social engineering is an attack on a person's trust. The attacker gets you to reveal something, open something or let someone in, and your normal access does the rest.** The NIST glossary calls it an attempt to trick someone into revealing information, such as a password, that can be used to attack systems or networks. The joint phishing guide from CISA, NSA and the FBI adds a second half: tricking someone into taking an action.

That second half matters at work. Approving a sign-in prompt, holding a door or plugging in a drive gives away no secret, yet each one can open a system.

The security meaning is the one used in the [Cyber Awareness Challenge](/study-guides/dod-security-training/cyber-awareness-challenge) and other mandatory courses. The 2026 course says social engineers use telephone surveys, e-mail, websites, text messages, automated calls and in-person interviews.

## What are the types of social engineering?

**The 2026 DISA course names five message types: phishing, spear phishing, whaling, smishing and vishing.** Four more reach you in person or through your phone. The quickest way to name one is to ask how it reached you and whether it was meant for you.

{{figure:diagram}}

| Type | How it reaches you | What sets it apart | First move, by source |
|---|---|---|---|
| Phishing | E-mail, pop-up, fake site | Sent widely, plausible sender | Type the address yourself and report it (DISA) |
| Spear phishing | E-mail | Uses your name, or looks internal | Report it to your security POC (DISA) |
| Whaling | E-mail | Aimed at a senior official, on a real topic | Verify, then report it (DISA) |
| Smishing | Text message | Wants a tap or a reply | Do not reply or tap; delete (DISA) |
| Vishing | Voice call | Wants information or an install | Let unknown numbers go to voicemail (DISA) |
| Pretexting | Any channel | An invented role, such as a repair person | Check with the organization directly (CISA) |
| Tailgating, piggybacking | A badge door | Uses your courtesy | Everyone badges in (DISA) |
| Baiting | A found USB drive | Uses your curiosity | Give it to security or IT (CISA) |
| Push bombing | Sign-in prompts | Repeats until someone accepts | Deny it and tell the help desk |

DISA's sheets do not use the words pretexting, tailgating and baiting. They describe the behavior instead, for example "piggyback." Security vendors and certification courses use the separate names, so learn both.

If you are moving from awareness training to an IT role, a Security+ study guide covers these terms in the depth the exam expects.

{{product:security-plus-book}}

## What does social engineering look like in practice?

These six samples are our own, written for practice. Cover the right-hand columns and name the type first.

| What you see or hear | Type | What gives it away |
|---|---|---|
| E-mail: "Dear user, your mailbox is full. Validate within 24 hours or it will be closed." | Phishing | No name, a threat and a deadline |
| E-mail with your rank and name: "Revised parking plan for Friday's ceremony attached. Reply with your DoD ID number." | Spear phishing | A real event, but it asks for an identifier by e-mail |
| E-mail to a deputy director: "The draft testimony is attached. Your assistant said you need it before 1500." | Whaling | Unexpected attachment that borrows a trusted name |
| Text: "Your package is on hold. Confirm the street address here," with a short link | Smishing | You are asked to follow a link you cannot read |
| Call: "This is IT. Your laptop is infected. Stay on the line while I walk you through an install." | Vishing | Support that calls you and wants software installed |
| At the door: "I'm with the elevator contractor. My badge is still being processed." | Pretexting and piggybacking | A reason to skip the badge, offered before you ask |

A short link hides where it goes, which is why the course says [compressed URLs may mask malicious intent](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-compressed-urls).

## Why does social engineering work, and why is a clean message not safe?

**It works because the request fits something you already expect.** NIST measured this for phishing e-mail. Its Phish Scale lists 23 cues in five groups: errors, technical indicators, visual presentation, language and content, and common tactics.

The result runs against habit. NIST rates an e-mail with 1 to 8 cues as more difficult to detect and one with 15 or more as less difficult. A message with no spelling errors is therefore the harder case. NIST's second measure is how closely the message matches the reader's own work, and a close match is near to spear phishing.

So do not stop at "does it look bad?" Ask three questions that still work on a perfect message:

1. Did I start this, or did it come to me?
2. Does it want a credential, a code, money, a file or a door opened?
3. Can I confirm it through a number or address I already had?

## Which type of social engineering costs the most?

**Of the types that reach people at work, business e-mail compromise costs the most. Phishing is reported most, but the attacks that keep talking to the victim cost far more.** The FBI's Internet Crime Complaint Center (IC3) published these 2025 figures in 2026. The last column is our own division.

| Crime type (IC3, 2025) | Complaints | Reported losses | Average per complaint |
|---|---|---|---|
| Business e-mail compromise | 24,768 | $3,046,598,558 | $123,005 |
| Tech or customer support fraud | 47,794 | $2,134,675,818 | $44,664 |
| Government impersonation | 32,424 | $797,943,193 | $24,610 |
| Phishing and spoofing | 191,561 | $215,843,126 | $1,127 |

These four types are the closest to what reaches people at work. Investment fraud, which IC3 counts separately, had the largest reported losses of all: $8,648,617,756. Each complaint is counted under one crime type, so a phish that led to a fake invoice may appear in the first row. These are reports to the FBI, not all crimes. The pattern still holds a lesson: the e-mail is often just the opening line.

## What must DoD and federal employees do about it?

**Stop, verify through a channel you already had, and report.** The 2026 course adds steps for a live contact: verify the person's identity, write down the phone number and take detailed notes. It also says to give out no personal, computer or network information. Who hears about it first depends on what happened.

| What happened | Tell first | Then |
|---|---|---|
| Suspicious e-mail on a work account | Security POC or help desk | Delete it as they direct |
| You clicked, opened or typed a password | Help desk, at once | Change the password everywhere you used it |
| Suspicious text on your own phone | Forward it to 7726 | Delete it; report at ReportFraud.ftc.gov |
| Phishing in your personal e-mail | Forward it to reportphishing@apwg.org | ReportFraud.ftc.gov |
| Money sent or bank details given | Your bank | IC3.gov |
| Social Security number given | IdentityTheft.gov | Follow the recovery plan there |
| A foreign contact asks about your work | Security POC | Keep your notes |

The last row is not only a computer matter. Our guide to [foreign intelligence entity threats](/study-guides/dod-security-training/foreign-intelligence-entity-threats) covers those contacts in detail.

Four scenarios in the 2026 knowledge check test exactly these rules:

| Scenario | Answer |
|---|---|
| A foreign national praises your expertise by e-mail and wants to learn about your work | Report the contact to your security POC |
| An unsigned e-mail wants you to click within two days to keep your account active | Report it to your security POC or help desk |
| You and your co-workers get a similar e-mail that seems to come from a partner organization | It may be spear phishing |
| A shipping company texts a link to update your address | Delete the message |

## How do you protect your accounts if someone is fooled?

**Use a sign-in method that a fake page cannot capture.** CISA ranks phishing-resistant multifactor authentication highest: FIDO security keys and PKI cards such as the CAC. Codes sent by text and simple approve prompts can still be phished or pushed. For your own e-mail and bank accounts, a hardware key works wherever the provider supports it.

{{product:yubikey}}

At work, keep using what your organization issues. The guide to [two-factor authentication examples](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication) explains which pairs count, and the [IT and cybersecurity hub](/study-guides/it-cybersecurity) lists the other course topics.

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Online Behavior (course sheet)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_OnlineBehavior.pdf) and [Government Facilities and Resources](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_GovtFacilitiesResources.pdf)
- [DISA, Cyber Awareness Challenge 2026 knowledge check](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pages/disacac01_05.html), Social Engineering questions
- [NIST CSRC glossary: social engineering](https://csrc.nist.gov/glossary/term/social_engineering)
- [CISA, Avoiding Social Engineering and Phishing Attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks) and [Using Caution with USB Drives](https://www.cisa.gov/news-events/news/using-caution-usb-drives)
- [CISA, NSA, FBI and MS-ISAC, Phishing Guidance: Stopping the Attack Cycle at Phase One](https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one)
- [CISA, Implementing Phishing-Resistant MFA (fact sheet)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf)
- [NIST TN 2276, Phish Scale User Guide (November 2023)](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2276.pdf), Tables 1 to 3
- [FBI IC3, 2025 Annual Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf), complaint and loss tables
- [FTC, How To Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)

Last checked: January 1, 2027.
