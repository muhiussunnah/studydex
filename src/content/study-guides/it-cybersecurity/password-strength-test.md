---
title: "Password Strength Test: Check an Example Against DoD, NIST and IRS Rules"
slug: "password-strength-test"
subject: "it-cybersecurity"
volume: 5400
answer: "A strong password has 15 or more characters, is not on a list of common passwords and is used for one account only. This password strength test checks a made-up example against the current NIST rule, the DoD system rules and the IRS rule for tax data. They disagree: NIST bans forced symbols, while DoD and the IRS still demand them."
updated: "2027-03-14"
publishAt: "2027-03-14T14:39:00.000Z"
metaTitle: "Password Strength Test: DoD, NIST and IRS Rules"
metaDescription: "Password strength test for made-up examples: 15 characters for NIST and DoD, 14 for Windows 11 and IRS rules. See which rule fails and why they differ."
products: ["yubikey", "privacy-screen", "security-plus-book", "webcam-cover"]
figures:
  diagram: {alt: "Table comparing password rules from NIST SP 800-63B-4, the DoD operating system guide, the Windows 11 STIG and IRS Publication 1075: minimum length of 15, 15, 14 and 14 characters, whether four character types are required, and forced change after a compromise only, 180 days, 180 days and 90 days", caption: "The same password, four rule books. Sources: NIST SP 800-63B-4, DISA guides of October 2026 and IRS Publication 1075.", width: 1600, height: 900}
  infographic: {alt: "Password strength infographic: DISA raised the longest password age from 60 to 180 days in October 2026; bars of minimum length for NIST, DoD, Windows 11, IRS and Login.gov; which rules ask for symbols; sample passwords and which rule books they pass; and four steps to a password that passes all of them", caption: "What each rule book asks for and which sample passwords pass. Sources: NIST, DISA, IRS and Login.gov.", width: 1200, height: 3374}
widget:
  type: "password-check"
  placement: "top"
  props: {"title": "Test an example password", "prompt": "Make up an example that is built like your password, but is not your password. Each line says whose rule it is.", "rules": [{"id": "minLength", "value": 15, "label": "NIST and DoD: 15 or more characters", "why": "NIST asks for 15 when the password is the only factor, and at least 8 when a second factor is used. The Windows 11 guide and the IRS ask for 14.", "source": "NIST SP 800-63B-4, Sec. 3.1.1.2; DISA, SRG-OS-000078"}, {"id": "notCommon", "label": "NIST, DoD and IRS: not a common password", "why": "Swapping a letter for a look-alike does not hide the word.", "source": "NIST SP 800-63B-4, Sec. 3.1.1.2; DISA, SRG-OS-000710; IRS Publication 1075, IA-5"}, {"id": "upper", "label": "DoD and IRS: a capital letter", "why": "NIST tells systems not to demand this.", "source": "DISA, SRG-OS-000069; IRS Publication 1075, IA-5"}, {"id": "lower", "label": "DoD and IRS: a small letter", "why": "NIST tells systems not to demand this.", "source": "DISA, SRG-OS-000070; IRS Publication 1075, IA-5"}, {"id": "digit", "label": "DoD and IRS: a number", "why": "NIST tells systems not to demand this.", "source": "DISA, SRG-OS-000071; IRS Publication 1075, IA-5"}, {"id": "symbol", "label": "DoD and IRS: a special character", "why": "NIST tells systems not to demand this, but to accept it, spaces included.", "source": "DISA, SRG-OS-000266; IRS Publication 1075, IA-5"}, {"id": "maxRepeat", "value": 3, "label": "DoD, Red Hat 9: no character more than 3 times in a row", "source": "DISA, RHEL-09-611125"}], "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf", "urlLabel": "NIST SP 800-63B-4", "footnote": "It cannot see names, dates, old passwords or leaks. Your own organization's rule comes first. Not an official test."}
  caption: "Built from NIST SP 800-63B-4, the DISA guides released October 5, 2026 and IRS Publication 1075. It runs in your browser only."
faq:
  - q: "Is it safe to type my password into a password strength checker?"
    a: "No. Never type a real password into any website, including this one. You cannot see what another page does with the text. Make up an example with the same length and pattern instead, such as three words, a number and a dash. The result will tell you the same thing."
  - q: "What is the minimum password length for DoD systems?"
    a: "DISA's general operating system guide and its Red Hat 9 guide say 15 characters. The Windows 11 guide says 14. These settings apply to accounts that still use a password. Most daily sign-ins on a DoD computer use a CAC and a PIN instead."
  - q: "Does NIST still require a password change every 90 days?"
    a: "No. NIST SP 800-63B-4 says systems shall not require periodic changes. They must force a change when there is evidence that the password was compromised. The 90 days you may remember is still the IRS limit for user accounts on systems that hold federal tax data."
  - q: "How long would it take to crack my password?"
    a: "No honest tool can tell you. It depends on how the site stored the password, how fast the attacker's hardware is and whether your password follows a pattern. This test shows bits as an upper limit for truly random text. Names, words and dates are guessed far sooner."
  - q: "Is a passphrase better than a complex password?"
    a: "NIST thinks length helps more than forced symbols, and it calls several words in a row an effective way to get there. DoD systems still refuse a phrase of small letters only, and some refuse whole words. Add a capital, a number and a dash, and use random text where words are refused."
  - q: "Can I use one of the sample passwords on this page?"
    a: "No. Anything printed on a public page can end up on a guessing list. Use the samples to understand the pattern, then let a password manager generate your own, or pick random words that have nothing to do with you."
---
## How does this password strength test work?

**It compares your example with seven published rules and names the rule book behind each one.** A red line means one system would refuse the password. It does not always mean the password is weak.

Do not type a password you use. The box sends nothing and saves nothing, but the habit matters: a page that asks for your real password is a page to leave. That trick is part of [social engineering](/study-guides/it-cybersecurity/social-engineering).

The bits at the bottom are a ceiling, not a score. They count how many random strings of that length exist. A pet's name with a year gets a high figure too, although it is among the first things a guesser tries.

## What are the NIST password guidelines now?

**The current text is NIST SP 800-63B-4 from July 2025. It wants length and a check against common passwords, and it forbids rules about symbols.** It is written for the services that let the public or staff sign in to federal systems.

{{figure:diagram}}

The parts people ask about:

- **Length.** At least 15 characters if the password is the only factor. At least 8 if a second factor is always used.
- **Long ones allowed.** A system should accept 64 characters or more, with spaces.
- **No composition rules.** It shall not demand a mix of letters, numbers and symbols.
- **No calendar.** It shall not force regular changes, only a change after a compromise.
- **A blocklist.** It must refuse common, expected and leaked passwords and tell you why.
- **Password managers.** It must let you use one.

## What are the DoD password requirements?

**DoD asks for 15 characters with a capital, a small letter, a number and a special character, and it still sets an expiry date.** These settings are public. DISA prints them in its Security Technical Implementation Guides, called STIGs.

One number changed recently. **On October 5, 2026 DISA moved the longest password age from 60 days to 180 days** in the general operating system guide, Windows 11 and Red Hat 9. Pages that still say 60 days describe the older release.

| Rule | NIST SP 800-63B-4 | DoD general system guide | Windows 11 STIG | IRS Publication 1075 |
|---|---|---|---|---|
| Shortest length | 15 alone, 8 with a second factor | 15 | 14 | 14 |
| Capital, small letter, number, symbol | Must not be demanded | One of each | Microsoft's filter, three types of five | All four |
| Common password list | Required | Required | Filter blocks your account name and full name | Required |
| Longest age | None. Change after a compromise | 180 days | 180 days | 90 days |
| Shortest age | Not set | 24 hours | 1 day | 1 day |
| Change from the old one | Not set | Half of the characters | Not set | One character |
| Old passwords remembered | Not set | Not set | 24 | 24 |

*Compiled by StudyDex. DoD guide: General Purpose Operating System SRG V3R4. Windows 11 STIG V2R11. IRS Publication 1075, November 2021. Checked January 1, 2027.*

IRS Publication 1075 stands in here for a typical federal rule. It covers state and local agencies that receive federal tax data.

If a system cannot meet one of these settings, the gap goes on a [POA&M](/study-guides/it-cybersecurity/poam) with an owner and a date.

## Why do the three rules disagree?

**They answer different questions.** NIST looked at leaked password lists and saw what people do when they are forced to add things. Someone who wanted "password" picks "Password1!" and the system is satisfied. NIST decided that the mix rule annoys people more than it slows attackers.

A STIG is a settings checklist. An inspector must be able to look at one line in a file and say pass or fail. "At least one number" is easy to check. The IRS rule dates from November 2021, before the current NIST text.

Both agree on the core: longer is better, and a known password is worthless at any length.

## What are good and bad password examples?

**Length alone does not save a password with a pattern, and symbols alone do not save a short one.** We ran these made-up samples through the same rules as the test above.

| Sample | Length | NIST, password only | DoD general guide | IRS 1075 | Why |
|---|---|---|---|---|---|
| Summer2027! | 11 | No | No | No | Too short, and a season with a year |
| P@ssw0rd1234567 | 15 | No, if the blocklist is good | No | No | "password" with swaps and a number run. NIST compares the whole password with the list, so a short list could miss it |
| x-Pa_EwR7X&c | 12 | No, 8 is enough with a second factor | No | No | Random but short |
| lantern gravel otter mosaic | 27 | Yes | No | No | No capital, no number |
| Lantern-7-gravel-otter | 22 | Yes | Yes | Yes | Long, random words, all four types |
| mK7-tR4-wQ9-zB2x | 16 | Yes | Yes | Yes | Random, but hard to remember |
| Fluffy&Spot2019 | 15 | Passes | Passes | Passes | Still bad: two pet names and a year |

*Compiled by StudyDex. "Yes" means it meets the length, type and common-password rules we can test. The two catches below come on top. Do not use any of them.*

The last row is the warning. No checker knows your pets. The [Cyber Awareness Challenge question on strong passwords](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-a-strong-password) is built on exactly that kind of trap.

There are two more catches on DoD systems. The general guide also tells systems to prevent dictionary words (SRG-OS-000480), and a strict filter may read that as any whole word. Red Hat 9 goes further: its guide allows no more than four characters of the same type in a row. "Lantern" has six small letters in a row, so even the best phrase in the table is refused there. Random text, or words cut into short pieces, gets through.

## How do you make a password that passes every rule?

**Let a password manager generate 16 or more random characters with all four types.** You then have to remember only one long phrase, the one that opens the manager. For work accounts, use a manager your organization approved.

If you must invent one yourself, these steps satisfy NIST and the IRS. On a DoD system, expect that a filter may still refuse whole words:

1. Pick three or four words that have no link to you or to each other.
2. Put a dash or a space between them.
3. Add a number in the middle, not at the end, and one capital.
4. Use it for one account only.

Then add a second factor. NIST says plainly that passwords do not resist phishing, because a strong one can still be typed into a fake page. A hardware security key does not have that weakness on sites that support it. Our guide to [two-factor authentication](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication) shows which pairs count.

{{product:yubikey}}

A long password also takes longer to type, and people look. On a train or in a waiting room, a privacy filter keeps the person next to you from reading along if you choose to show the text.

{{product:privacy-screen}}

More guides are in the [IT and cybersecurity section](/study-guides/it-cybersecurity).

{{figure:infographic}}

## Sources

- [NIST SP 800-63B-4](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf), Sec. 3.1.1 and Appendix A, July 2025
- [IRS Publication 1075](https://www.irs.gov/pub/irs-pdf/p1075.pdf), Tax Information Security Guidelines, control IA-5, November 2021
- [DISA STIG downloads](https://www.cyber.mil/stigs/downloads/), the official source of the guides
- STIG-A-View, an independent reader for the DISA files: [General Purpose Operating System SRG V3R4](https://stigaview.com/products/srg-gpos/latest/), [Windows 11 password age](https://stigaview.com/products/win11/latest/WN11-AC-000025/), [the same rule before October 2026](https://stigaview.com/products/win11/v2r8/WN11-AC-000025/), [Red Hat 9 repeated character types](https://stigaview.com/products/rhel9/latest/RHEL-09-611120/)
- [Microsoft, Password must meet complexity requirements](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements)
- [Login.gov, change your password](https://www.login.gov/help/manage-your-account/change-your-password/)

Last checked: January 1, 2027.
