---
title: "Common Access Card (CAC): Who Gets One, What Is on It and How to Fix It"
slug: "common-access-card"
subject: "dod-security-training"
volume: 12100
answer: "A Common Access Card (CAC) is the Department of Defense's smart ID card for service members, civilian employees and sponsored contractors. It works as photo ID, building pass and, with a PIN, network sign-in. ID card offices issue it in person after a fingerprint check clears. It lasts up to three years, can be renewed from 90 days before it expires, and blocks after three wrong PINs."
updated: "2027-01-05"
publishAt: "2027-01-05T20:44:00.000Z"
metaTitle: "Common Access Card (CAC): Get, Renew, Unlock, Use at Home"
metaDescription: "A Common Access Card (CAC) is DoD's smart ID card, valid up to 3 years. How to get, renew, unlock and use one at home, with a CAC problem finder."
products: ["cac-reader", "cac-reader-usbc", "rfid-sleeves", "yubikey"]
figures:
  diagram: {alt: "Diagram of how to get a Common Access Card in five steps: get sponsored, enter DEERS, clear the fingerprint check, show two identity documents, and leave with the card. A table shows that service members and DoD civilians enter by personnel feed and have no stripe, U.S. citizen contractors are registered in TASS and have a green stripe, and non-U.S. citizens need a sponsor and have a blue stripe", caption: "The steps are the same for everyone; the route into DEERS and the stripe differ. Sources: 32 CFR 161.7 and 161.8; DoD identity document list (June 2025).", width: 1600, height: 900}
  infographic: {alt: "Common Access Card infographic: a CAC lasts up to 3 years; a table compares DoD limits with the federal PIV maximums of 6 years and 10 PIN tries; the three chip certificates and their uses; what to do and bring when a card is lost, blocked, expired or needs a new name; and four steps for using a CAC at home", caption: "Limits, chip certificates, fixes and home setup on one page. Compiled from 32 CFR Part 161, NIST FIPS 201-3, DISA training, NAVADMIN 291/19 and MilitaryCAC.", width: 1200, height: 3596}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "CAC problem finder", "prompt": "Pick what is wrong and get the fix, who does it and what to bring.", "start": "q1", "questions": {"q1": {"question": "What is the problem?", "options": [{"label": "It is lost or stolen", "next": "lost"}, {"label": "It expired or is about to", "next": "exp"}, {"label": "The PIN: forgotten, blocked or needs changing", "next": "pin"}, {"label": "My computer or a website will not accept it", "next": "pc"}, {"label": "It is damaged or my details changed", "next": "chg"}, {"label": "I am leaving, or my contract is changing", "next": "leave"}, {"label": "I do not have one yet", "next": "new"}]}, "lost": {"question": "Do you have another valid government photo ID?", "help": "A state driver's license or a passport, not expired.", "options": [{"label": "Yes", "next": "rLostId"}, {"label": "No", "next": "rLostNo"}]}, "pin": {"question": "Do you still know the current PIN?", "options": [{"label": "No, or the card is blocked", "next": "rPin"}, {"label": "Yes, I just want a new one", "next": "rChange"}]}, "exp": {"question": "When does the card expire?", "help": "The date is printed on the front.", "options": [{"label": "In more than 90 days", "next": "rEarly"}, {"label": "Within 90 days", "next": "rRenew"}, {"label": "It already expired", "next": "rExpired"}]}, "pc": {"question": "What happens when you put the card in?", "options": [{"label": "Nothing: the reader or card is not detected", "next": "rReader"}, {"label": "The site says the certificate or connection is not trusted", "next": "rTrust"}, {"label": "I can sign in but cannot sign or encrypt email", "next": "rEmail"}, {"label": "It says the card or PIN is blocked", "next": "rPin"}]}, "chg": {"question": "What changed?", "options": [{"label": "My legal name", "next": "rName"}, {"label": "My rank, pay grade or eligibility", "next": "rRank"}, {"label": "The card is cracked, faded or the chip is dead", "next": "rDamage"}, {"label": "I am a civilian moving to another DoD Component", "next": "rMove"}]}, "leave": {"question": "Which one fits?", "options": [{"label": "I am separating, retiring or resigning", "next": "rLeave"}, {"label": "My contract is ending", "next": "rCtrEnd"}, {"label": "My contract was extended or an option was picked up", "next": "rCtrExt"}]}, "new": {"question": "Who are you?", "options": [{"label": "New service member or DoD civilian employee", "next": "rNewCiv"}, {"label": "Contractor", "next": "rNewCtr"}, {"label": "Retiree or family member", "next": "rNoCac"}]}}, "results": {"rLostId": {"badge": "Report first", "tone": "no", "title": "Report it, then replace it in person", "summary": "The office will not reissue on your word alone. It needs paper from your security office or sponsor confirming the loss was reported.", "steps": ["Tell your security point of contact right away.", "Get the written confirmation from the security office or your card sponsor.", "Take it and your photo ID to an ID card office.", "Contractors registered in TASS: the replacement keeps the lost card's expiration date."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)(iii)"}, "rLostNo": {"badge": "Extra approval", "tone": "maybe", "title": "Your fingerprints can stand in for the ID", "summary": "If your biometrics in DEERS can be verified, the site security manager can approve a new card. If they cannot, you start over as a first-time applicant.", "steps": ["Report the loss to your security point of contact.", "Get the written confirmation that you reported it.", "Tell the ID card office before you go that you have no photo ID, so the approving manager is there."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)(iii)(A)"}, "rEarly": {"badge": "Too early", "tone": "maybe", "title": "Wait until 90 days out", "summary": "Renewal opens 90 days before the expiration date. Only the service's project office can make an exception.", "steps": ["Put the 90-day date in your calendar.", "Check now that two non-DoD identity documents are on file for you in DEERS."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)(i)"}, "rRenew": {"badge": "Renew now", "tone": "yes", "title": "Book a renewal and hand in the old card", "summary": "If your fingerprints match your DEERS record, the rule asks for no other proof of identity than the card you are renewing. The June 2025 DoD list adds a catch: an unexpired DoD card works only if two non-DoD documents were already scanned in.", "steps": ["Book a slot at an ID card office.", "Bring the current CAC, plus two other documents in case your record is incomplete.", "Expect new certificates that expire with the card."], "url": "https://idco.dmdc.osd.mil/idco/", "urlLabel": "ID Card Office Online"}, "rExpired": {"badge": "In person", "tone": "no", "title": "Bring two unexpired identity documents", "summary": "Identity documents for a CAC cannot be expired, and that includes the CAC itself. Expired cards are also supposed to go back to your sponsor.", "steps": ["Pick one primary photo document and one more from the DoD list.", "Contractors: ask your sponsor first whether your TASS record is still active.", "Turn in the expired card at the visit."], "url": "https://guard.utah.gov/wp-content/uploads/20250711_List_of_Acceptable_Documents_June2025.pdf", "urlLabel": "DoD List of Acceptable Identity Documents (June 2025)"}, "rPin": {"badge": "In person", "tone": "maybe", "title": "Get the PIN reset with your fingerprint", "summary": "Nobody can unblock a CAC by phone or email. A trusted agent checks a live fingerprint against DEERS and you choose a new PIN.", "steps": ["Ask your unit or IT desk whether it has a CAC PIN Reset (CPR) station.", "If not, go to any ID card office with the card and a second photo ID.", "Choose at least six digits that are not part of your SSN or phone number."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(f)(5)"}, "rChange": {"badge": "Do it yourself", "tone": "yes", "title": "Change it without a visit", "summary": "The federal standard lets you set a new PIN at any time by entering the current one first. Do it before you forget the old PIN, because a forgotten one means a trip.", "steps": ["Ask your help desk which tool on your computer changes smart card PINs.", "Enter the current PIN carefully: repeated mistakes block the card.", "Pick at least six digits, and nothing like 123456 or part of your SSN."], "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.201-3.pdf", "urlLabel": "NIST FIPS 201-3, sections 2.9.3 and 4.3.1"}, "rReader": {"badge": "Try this", "tone": "maybe", "title": "Test the reader before you blame the card", "summary": "A card that works in another computer is fine. The usual suspects are the port, a hub or how Windows loaded the reader.", "steps": ["Plug the reader straight into the computer, not into a dock or hub.", "Open Device Manager and look under Smart card readers.", "Unplug the reader, restart, and plug it in again.", "Still dead everywhere? The chip may have failed, and the ID card office replaces it."], "url": "https://learn.microsoft.com/en-us/answers/questions/5915794/cac-reader", "urlLabel": "Microsoft Q&A: CAC reader"}, "rTrust": {"badge": "Try this", "tone": "maybe", "title": "Install the DoD root certificates", "summary": "Your card is probably fine. Home computers do not trust DoD's own certificate authorities until you add them.", "steps": ["Get DISA's InstallRoot tool from the DoD Cyber Exchange.", "Run it, close every browser window and try again.", "On a work computer, call the help desk instead of installing anything."], "url": "https://militarycac.com/dodcerts.htm", "urlLabel": "MilitaryCAC certificate guide (independent site)"}, "rEmail": {"badge": "Self-service", "tone": "yes", "title": "Add or update your email certificates", "summary": "Email certificates need an official email address. If you had none when the card was issued, they were left off.", "steps": ["From a properly configured unclassified work computer, sign in to milConnect with the CAC.", "Update the email address, then add the signature and encryption certificates.", "If that fails, an ID card office can do it."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(f)(3)-(4)"}, "rName": {"badge": "New card", "tone": "maybe", "title": "Update your record, then get a new card", "summary": "Printed information has to be right, so a new name means a new card. If your two documents show different names, you must prove the change.", "steps": ["Update your personnel record first, so DEERS shows the new name.", "Bring the marriage certificate, divorce decree or court order.", "Hand in the old card at the visit."], "url": "https://guard.utah.gov/wp-content/uploads/20250711_List_of_Acceptable_Documents_June2025.pdf", "urlLabel": "DoD List of Acceptable Identity Documents (June 2025)"}, "rRank": {"badge": "New card", "tone": "maybe", "title": "Reissue once DEERS shows the change", "summary": "The rule names pay grade, rank and eligibility as reasons to reissue. For service members and DoD civilians, DEERS gets the change from the personnel system.", "steps": ["Check that the promotion or status change has posted.", "Book a visit and bring the current card."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)(ii)"}, "rDamage": {"badge": "New card", "tone": "maybe", "title": "A dead or unreadable part means a new card", "summary": "The rule covers print, magnetic stripe, bar codes and chip. Any one of them failing is enough.", "steps": ["Try the card in a second reader to rule out the reader.", "Book a visit and turn in the damaged card.", "Bring a second photo ID in case fingerprints do not match."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)(ii)"}, "rMove": {"badge": "30 days", "tone": "yes", "title": "You may keep the card for up to 30 days", "summary": "This applies only to civilian employees who stay civilian employees, for example Army civilian to Air Force civilian.", "steps": ["Tell both personnel offices that you are transferring, not separating.", "Get the new card within 30 days."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(g)(2)"}, "rLeave": {"badge": "Turn it in", "tone": "no", "title": "Return the card at checkout", "summary": "The sponsoring organization must collect it and end its active status. A retiree ID is a different card.", "steps": ["Save personal copies of anything you will need: your CAC sign-in ends with the card.", "Hand the card in during out-processing and ask for a receipt.", "Retiring? Ask the same office about your retiree ID."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(g)"}, "rCtrEnd": {"badge": "Turn it in", "tone": "no", "title": "Your trusted agent revokes and collects it", "summary": "The government sponsor who registered you must revoke the card in TASS and make sure it is returned, even if the printed date is years away.", "steps": ["Give the card to your trusted agent or security office, not to a coworker.", "Ask for a receipt."], "url": "https://www.law.cornell.edu/cfr/text/32/161.8", "urlLabel": "32 CFR 161.8(d)(3)(x)-(xi)"}, "rCtrExt": {"badge": "Sponsor first", "tone": "maybe", "title": "Have the trusted agent update TASS before you book", "summary": "The card lasts three years or to the end of the contract, whichever is shorter. Unfunded option years count toward that length.", "steps": ["Ask your trusted agent whether TASS shows the new end date.", "Ask when your next 180-day check is due.", "Then book the ID card office."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(2)(i)"}, "rNewCiv": {"badge": "Automatic feed", "tone": "yes", "title": "Your personnel record opens the door", "summary": "Service members and DoD civilians reach DEERS through an electronic personnel feed. If the office cannot find you, the feed is the problem, not your documents.", "steps": ["Ask your personnel office whether your record has posted to DEERS.", "Finish fingerprinting.", "Book the ID card office and bring two documents from the DoD list."], "url": "https://idco.dmdc.osd.mil/idco/", "urlLabel": "ID Card Office Online"}, "rNewCtr": {"badge": "Needs a sponsor", "tone": "maybe", "title": "You cannot apply on your own", "summary": "A government trusted agent has to start your application in TASS and confirm that you need the access.", "steps": ["Ask your company's security office who your trusted agent is.", "Show which test you meet: facility plus network access, remote network access, or several facilities for six months or more.", "Complete the application and fingerprints, then book the ID card office."], "url": "https://www.law.cornell.edu/cfr/text/32/161.8", "urlLabel": "32 CFR 161.8(d)"}, "rNoCac": {"badge": "Different card", "tone": "no", "title": "You need a uniformed services ID, not a CAC", "summary": "Retirees and family members get their own cards, which show eligibility for benefits and privileges.", "steps": ["Family members: the sponsor signs DD Form 1172-2.", "Book at the same ID card offices."], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7, Appendix 1"}}, "footnote": "Based on 32 CFR Part 161 (July 1, 2025 edition), the DoD identity document list of June 2025 and FIPS 201-3. Technical steps come from Microsoft Q&A and MilitaryCAC, an independent site. Local offices set their own hours and walk-in rules, so check before you go."}
  caption: "Built from the issue, reissue and return rules in 32 CFR Part 161, the DoD identity document list (June 2025) and published reader and certificate guidance."
faq:
  - q: "Is a CAC the same as a PIV card?"
    a: "Almost. The CAC is DoD's PIV card, and both follow the federal standard FIPS 201-3. Civilian agencies issue PIV cards under their own rules. The standard allows a card to last up to six years, but DoD limits the CAC to three. A PIV card from another agency counts as a primary identity document when you apply for a CAC."
  - q: "How long is a CAC good for?"
    a: "Up to three years from the issue date, or until the contract ends for a contractor, whichever is shorter. Unfunded option years count toward the contract length. Service academy students get four-year cards with three-year certificates, and people deploying or assigned overseas get a card that ends with that period."
  - q: "Can I reset my CAC PIN online?"
    a: "Not when the card is blocked or you forgot the PIN. The reset needs a trusted agent and a live fingerprint checked against DEERS, at an ID card office or a CAC PIN Reset station. If you still know the current PIN, the federal standard lets you change it yourself at any time."
  - q: "Do military retirees and dependents get a CAC?"
    a: "No. Retirees, family members and other benefit holders get uniformed services ID cards, which prove eligibility for benefits. The CAC is for people who currently work for or with DoD: uniformed members, civilian employees and sponsored contractors or affiliates. The same ID card offices issue both kinds."
  - q: "What do the colored stripes on a CAC mean?"
    a: "A green stripe marks a U.S. citizen working under a DoD contract. A blue stripe marks someone who is not a U.S. citizen, and it takes priority over green. No stripe means U.S. military, a DoD civilian employee or a person who needs a Geneva Conventions card. FIPS 201-3 reserves red for emergency responders."
  - q: "Can a business photocopy my CAC?"
    a: "DoD's 2026 Cyber Awareness course says not to let commercial entities photocopy or duplicate the card, and to avoid using it as photo ID when a business asks for one. Offer a driver's license instead. If you think your card was copied or cloned, tell your security point of contact."
  - q: "Can I have two CACs?"
    a: "Yes, if you hold two roles. The rule gives a separate card for each population category you qualify for, such as a Reservist who also works as a DoD contractor. Use only the card that matches the role you are acting in at that moment."
---
## What is a Common Access Card?

**A Common Access Card is DoD's official smart ID card. It is a photo ID, a building-access card and, through the certificates on its chip, your sign-in to unclassified DoD networks.** Federal rules treat it as DoD's version of the PIV card that other agencies issue (32 CFR Part 161). "CAC card" says "card" twice, but it means the same thing.

For uniformed members it is also the identity card the Geneva Conventions require. The Army no longer keeps separate ID card rules: the current AR 600-8-14 file is a one-page notice that sends you to DoDI 1000.13 and 32 CFR Part 161.

A CAC proves who you are. It does not decide where you may go. The rule leaves access to the owner of each facility or system, so a valid card can still be turned away at a door.

## Who gets a CAC?

Service members, DoD civilian employees and sponsored contractors get a CAC. Retirees and family members get a different ID card. The two routes differ in who puts you into DEERS, DoD's personnel database, but everyone needs a favorable FBI fingerprint check and a submitted background investigation before the card is issued.

{{figure:diagram}}

| Who | How you get into DEERS | What you must show | Stripe on the card |
|---|---|---|---|
| Active duty and Selected Reserve | Personnel feed | Military status | None |
| DoD civilian employee | Personnel feed | A position; temporary jobs count at 6 months or more | None |
| Contractor, U.S. citizen | Government trusted agent, in TASS | One of the three access tests below | Green |
| Contractor or affiliate, not a U.S. citizen | Sponsor | An access test, plus confirmed status under international agreements | Blue |

A contractor or other affiliate has to meet one of three access tests:

- Building access **and** DoD network logon
- Remote logon to a DoD network by an approved method
- Recurring access to several facilities for six months or more (contractors only)

Below six months, the DoD Component decides case by case, and a local base pass may be the answer instead. The trusted agent must confirm every 180 days that you still need the card. A CAC is not a security clearance, and having one gives no access to classified information by itself.

## What do you bring to a CAC appointment?

Bring two original, unexpired identity documents. At least one must be a primary document with a photo, such as a passport or a driver's license. Photocopies do not count. Book through [ID Card Office Online](https://idco.dmdc.osd.mil/idco/), which lists the RAPIDS offices that print the cards.

| Document (DoD list, June 2025) | Primary | Secondary |
|---|---|---|
| U.S. passport or passport card | Yes | Yes |
| State driver's license or ID with photo, REAL ID or not | Yes | Yes |
| Permanent Resident Card | Yes | Yes |
| PIV card from another federal agency | Yes | Yes |
| Social Security card | No | Yes |
| Birth certificate, original or certified | No | Yes |
| Voter registration card | No | Yes |

The two cannot be the same type. If the names differ, bring proof of the change. An unexpired CAC counts toward a reissue only when two non-DoD documents are already scanned into your record, so bring both if you are not sure.

At the desk you get a photo, two fingerprints and a PIN. Fort Leonard Wood's ID card office says a standard card takes about 10 minutes, and that missing ID is its most common problem.

## What is on the CAC chip?

**Certificates for identification, encryption and digital signature.** That is the answer in DoD's Cyber Awareness training. On the card itself, the names changed: cards issued since May 1, 2020 carry a PIV authentication certificate in place of the old Identity one.

| Course wording | Certificate on current cards | What you use it for |
|---|---|---|
| Identification | PIV authentication | Signing in to networks and websites |
| Digital signature | Signature | Signing email and documents; no longer works for sign-in |
| Encryption | Email encryption | Reading and sending encrypted email |

If a website offers several certificates, pick the authentication one. The certificates expire on the same day as the card. The card also has bar codes and a magnetic stripe.

## How do you renew, replace or unlock a CAC?

All three happen in person, normally at an ID card office. Renewal opens 90 days before the card expires, a lost card has to be reported first, and a blocked PIN needs your fingerprint. The problem finder at the top of this page gives the steps for your case; these are the rules behind it.

| Problem | The rule | Source |
|---|---|---|
| Expiring | Renew from 90 days before the date; surrender the old card | 32 CFR 161.7(e)(3) |
| Lost or stolen | Report it, then bring written confirmation from security or your sponsor | 32 CFR 161.7(e)(3)(iii) |
| PIN blocked | Three wrong tries block the card; reset needs a live fingerprint match | MilitaryCAC; 32 CFR 161.7(f)(5) |
| New name, rank or status | New card, because printed data must be right | 32 CFR 161.7(e)(3)(ii) |
| Leaving DoD | The sponsor collects the card and ends its status | 32 CFR 161.7(g) |

A CAC lasts up to three years, or until the contract ends if that comes first. The federal standard would allow six years and up to 10 PIN tries (FIPS 201-3); DoD is stricter on both.

## How do you use a CAC at home?

You need a smart card reader, the DoD root certificates and an up-to-date computer. You also need permission: your organization decides which systems you may open from a personal device. Setup problems are usually a missing certificate or a reader the computer has not detected.

1. **Reader.** Any USB contact reader that follows the PC/SC standard can talk to the chip.
2. **Certificates.** Install DoD's root certificates with DISA's InstallRoot tool. Without them, browsers warn that DoD sites are not trusted.
3. **Middleware.** MilitaryCAC, a long-running independent help site, says most Windows 10 and 11 users no longer need ActivClient.
4. **Security.** DoD training says not to use the card on systems without current security updates and antivirus.

{{product:cac-reader}}

Newer laptops often have no USB-A port. A USB-C reader avoids an adapter.

{{product:cac-reader-usbc}}

Some services stay closed whatever you install. MilitaryCAC reports that Army 365 email and Teams stopped opening from non-government computers on June 10, 2024. For the opposite question, see [which personal devices may plug into a government computer](/study-guides/it-cybersecurity/which-personally-owned-peripherals-can-you-use-with-government).

## What are the rules for protecting your CAC?

Keep it with you at all times, and take it out of the reader whenever you leave your workstation. Those two rules come first in the CAC section of the [Cyber Awareness Challenge](/study-guides/dod-security-training/cyber-awareness-challenge), because the card is a controlled item. The 2026 course adds these:

- Never trade it for a visitor pass or other building access.
- Report a lost card to your security point of contact immediately.
- Never write down or share the PIN.
- Do not use it as photo ID for a business, or let a business copy it.
- Use the right token on the right network.
- Store it in a shielded sleeve, which makes it harder to clone the card or chip.

{{product:rfid-sleeves}}

The card plus its PIN is also the course's model of [two-factor authentication](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication): something you possess and something you know. More course topics are on the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [32 CFR 161.7, ID card life-cycle procedures](https://www.law.cornell.edu/cfr/text/32/161.7) and [161.8, roles and responsibilities](https://www.law.cornell.edu/cfr/text/32/161.8), read in the [July 1, 2025 edition (govinfo)](https://www.govinfo.gov/content/pkg/CFR-2025-title32-vol1/xml/CFR-2025-title32-vol1-part161.xml)
- [DoD List of Acceptable Identity Documents, June 2025 (copy hosted by the Utah National Guard)](https://guard.utah.gov/wp-content/uploads/20250711_List_of_Acceptable_Documents_June2025.pdf)
- [NIST FIPS 201-3, Personal Identity Verification of Federal Employees and Contractors (January 2022)](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.201-3.pdf)
- [DISA, Cyber Awareness Challenge 2026: Government Facilities and Resources](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_GovtFacilitiesResources.pdf)
- [NAVADMIN 291/19, CAC reconfiguration and PIV authentication certificate guidance, December 12, 2019 (unofficial copy)](https://navadmin-viewer.fly.dev/NAVADMIN/291/19)
- [DA Pamphlet 25-2-13, Army Identity, Credential, and Access Management (April 27, 2023)](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN33388-PAM_25-2-13-000-WEB-1.pdf)
- [AR 600-8-14 notice, Army Publishing Directorate](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN40826-AR_600-8-14-001-WEB-2.pdf)
- [U.S. Army, Fort Leonard Wood ID Card Facility (September 16, 2026)](https://www.army.mil/article/295391/fort_leonard_wood_id_card_facility_enhances_readiness_for_thousands)
- [MilitaryCAC, independent CAC help site: home page](https://militarycac.com/) and [PIN reset page](https://militarycac.com/CAC.htm)

Last checked: December 23, 2026.
