---
title: "Which of the Following Is an Example of Two-Factor Authentication? (Cyber Awareness Answer)"
slug: "which-of-the-following-is-an-example-of-two-factor-authentication"
subject: "it-cybersecurity"
volume: 3400
answer: "Password and fingerprint is the example of two-factor authentication in the 2026 DoD Cyber Awareness Challenge: something you know plus something you are. The 2025 version asks which pair would work in combination, and the answer there is a Common Access Card (CAC) and PIN. Password and PIN, fingerprint and face ID, and CAC and security token each repeat one factor type."
updated: "2026-12-15"
publishAt: "2026-07-23T08:28:22.961Z"
metaTitle: "Which of the Following Is an Example of Two-Factor Authentication?"
metaDescription: "Password and fingerprint is the two-factor answer in Cyber Awareness 2026; CAC and PIN in 2025. Why the other pairs fail, and how to protect your CAC."
products: ["yubikey", "rfid-sleeves", "cac-reader", "cac-reader-usbc"]
figures:
  diagram: {alt: "Three factor types, possess (CAC, security token), know (password or PIN) and are (fingerprint or face), above a table checking five exam options: password and fingerprint and CAC and PIN are two-factor, while password and PIN, fingerprint and face ID, and CAC and security token are not", caption: "Two-factor means two different credential types. Each exam option checked against that rule. Source: DISA Cyber Awareness Challenge 2025 and 2026.", width: 1600, height: 900}
  infographic: {alt: "Infographic on two-factor authentication: combine 2 of 3 factor types, the exam answer in 2025 and 2026, CAC protection do and don't lists, why NIST calls PIV and CAC cards phishing-resistant, and why NIST does not accept a biometric on its own", caption: "The three factor types, both exam versions, CAC protection rules and what NIST SP 800-63B-4 says about cards and biometrics.", width: 1200, height: 3272}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "Which of the following is an example of two-factor authentication?", "options": ["Password and fingerprint", "Password and Personal Identification Number (PIN)", "Fingerprint and face identification (ID)", "Common Access Card (CAC) and security token"], "correct": [0], "explanation": "Two-factor authentication combines two different types of credential: something you possess, something you know and something you are. A password is something you know and a fingerprint is something you are. The other pairs repeat one type: password and PIN are both known, fingerprint and face are both biometric, and a CAC and token are both possessed."}
faq:
  - q: "What is the two-factor authentication answer in the 2025 Cyber Awareness Challenge?"
    a: "Common Access Card (CAC) and Personal Identification Number (PIN). The 2025 question asks which pair would work in combination for two-factor authentication. The CAC is something you possess and the PIN is something you know. Password and PIN, fingerprint and facial recognition, and security token and CAC each repeat one type."
  - q: "What are the three factors of authentication?"
    a: "Something you possess, such as a Common Access Card; something you know, such as your PIN; and something you are, such as a fingerprint or other biometrics. The Cyber Awareness Challenge says two-factor authentication combines two of these three types, and that DoD is moving toward it wherever possible."
  - q: "Is a password and a PIN two-factor authentication?"
    a: "No. A password and a PIN are both something you know, so together they are still one factor type. Anyone who learns both can sign in as you. That is why \"password and PIN\" is a wrong option in both the 2025 and 2026 versions of the question."
  - q: "Is a CAC and a security token two-factor authentication?"
    a: "No. Both are something you possess. Two physical items do not add a different kind of proof, so someone who steals your bag could hold both. A CAC becomes two-factor when it is paired with something you know, which is why CAC and PIN is the 2025 answer."
  - q: "What does the Common Access Card contain?"
    a: "Certificates for identification, encryption and digital signature. That is the answer to a 2024 Cyber Awareness question, and the 2026 course describes the CAC/PIV card as a controlled item that holds DoD Public Key Infrastructure certificates. The wrong options in 2024 were SIPRNet tokens, passwords, and data for two-factor authentication including PIN and biometrics."
  - q: "Should I use two-factor authentication on personal accounts?"
    a: "Yes. The Cyber Awareness Challenge tells you to use two-factor authentication wherever possible, even for personal accounts, and names Google as an example of a widely used service that offers it. Pick a method that combines two different factor types, such as a password plus a security key."
---
## Which of the following is an example of two-factor authentication?

**Password and fingerprint** is the example of two-factor authentication in the 2026 DoD Cyber Awareness Challenge. A password is something you know and a fingerprint is something you are, so the pair combines two different types of credential. The 2025 version words the question differently ("which would work in combination") and its answer is **Common Access Card (CAC) and Personal Identification Number (PIN)**: something you possess plus something you know.

| Version and question | Options shown | Correct answer |
|---|---|---|
| 2026: Which of the following is an example of two-factor authentication? | Password and fingerprint; password and PIN; fingerprint and face identification (ID); CAC and security token | **Password and fingerprint** |
| 2025: Which of the following would work in combination for two-factor authentication? | Password and PIN; fingerprint and facial recognition; CAC and PIN; security token and CAC | **CAC and PIN** |

Why each of the other 2026 options is wrong:

- **Password and PIN.** Both are something you know. Two secrets are still one factor type.
- **Fingerprint and face identification (ID).** Both are something you are. Two biometrics are still one factor type.
- **Common Access Card (CAC) and security token.** Both are something you possess. Two physical items are still one factor type.

## What are the three authentication factors?

The course defines two-factor authentication as combining two of three credential types: something you possess, such as a CAC; something you know, such as your PIN; and something you are, such as a fingerprint or other biometrics. It also says DoD is moving toward two-factor authentication wherever possible. Every version of the exam question is a sorting exercise built on those three boxes.

{{figure:diagram}}

| Factor type | Course example | Other exam items in this box |
|---|---|---|
| Something you possess | Common Access Card (CAC) | Security token |
| Something you know | Personal Identification Number (PIN) | Password |
| Something you are | Fingerprint or other biometrics | Face identification, facial recognition |

To answer any version, label each item in an option with its box. If both items land in the same box, the option is wrong. If they land in two different boxes, it is two-factor authentication. Only one option per version passes that test.

## Why do some pairs fail even though they use two credentials?

Two credentials are not the same as two factors. The point of a second factor is that a thief who gets one type of proof still lacks the other. Someone who watches you type a password can often watch you type a PIN too, so password and PIN gives no extra protection against that kind of theft. Someone who steals your bag can take a card and a token together.

The 2025 option "security token and CAC" fails the same way as the 2026 option "CAC and security token": two things you possess. The order of the words changes between versions; the rule does not. Note too that the 2026 answer pairs a fingerprint with a password, not with a face, because two biometrics come from the same box.

## How does NIST treat fingerprints and the CAC?

The exam uses the simple three-box rule. NIST SP 800-63B-4, the federal authentication standard, adds detail behind it. NIST does not recognize a biometric characteristic as an authenticator by itself: it requires a physical authenticator to be authenticated along with the biometric comparison, with the device serving as something you have and the biometric match as something you are.

NIST also explains why DoD relies on the card. It names PIV and CAC cards as phishing-resistant, because they use client-authenticated TLS, which binds the sign-in to the real site. Authenticators where you type a code by hand, such as out-of-band and one-time password methods, are not phishing-resistant, and NIST says federal agencies shall require staff, contractors and partners to use phishing-resistant authentication to access federal information systems.

For personal accounts, the course tells you to use two-factor authentication wherever possible and names Google as one widely used service that offers it. A hardware security key is a physical authenticator that some personal services accept as a second factor.

{{product:yubikey}}

## How do you protect your CAC and its PIN?

Your CAC is the something-you-possess half of DoD sign-in, so the course treats it as a controlled item. Keep it with you at all times, remove it whenever you leave your workstation, never surrender or exchange it for building access, report a lost card to your security POC immediately, and never write down or share its PIN. Several exam questions test these rules directly:

| Question | Verified answer |
|---|---|
| Which is NOT an appropriate use of your CAC? (2025) | Exchanging it for a visitor pass in another building |
| Which is NOT an appropriate use of your CAC? (2024) | Using it as photo identification with a commercial entity |
| You hear an unusual sound near the office door. What must you do first? (2026) | Remove your CAC from your workstation |
| What does the CAC contain? (2024) | Certificates for identification, encryption and digital signature |

The course also says to store the card in a shielded sleeve to mitigate card and chip cloning, and to keep commercial entities from photocopying it.

{{product:rfid-sleeves}}

The card should only go into systems with updated security protections and antivirus. If your organization lets you use your CAC from home, that computer needs those protections, and a USB smart card reader is the usual way to connect the card.

{{product:cac-reader}}

## Which related Cyber Awareness questions use the same rules?

The second factor only helps if the first one is solid, so this question pairs with the [strong password question](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-a-strong-password). Card readers and other add-ons fall under the peripheral rules on the [personally owned peripherals question](/study-guides/it-cybersecurity/which-personally-owned-peripherals-can-you-use-with-government). The rule against sharing passwords and PINs also drives the [identity theft question](/study-guides/it-cybersecurity/how-can-you-protect-yourself-from-identity-theft-cyber-awareness), and the [DoD security training hub](/study-guides/dod-security-training) lists the other DoD courses.

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Government Facilities and Resources (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_GovtFacilitiesResources.pdf), Identity Authentication, CAC/PIV Card and CAC/PIV Card Protection sections
- [DISA, Cyber Awareness Challenge 2026 knowledge check](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pages/disacac01_05.html)
- [DISA, Cyber Awareness Challenge 2025 knowledge check (Internet Archive copy)](https://web.archive.org/web/20241122163321/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2025/pages/disacac01_05.html)
- [DISA, Cyber Awareness Challenge 2024 knowledge check (Internet Archive copy)](https://web.archive.org/web/20240301040750/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2024/pages/disacac01_05.html)
- [NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management (July 2025)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf), Sec. 3.2.3 Use of Biometrics and Sec. 3.2.5 Phishing Resistance

Last checked: December 15, 2026.
