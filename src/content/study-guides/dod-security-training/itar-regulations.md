---
title: "ITAR Regulations: What They Cover, Who Is a U.S. Person and What Counts as an Export"
slug: "itar-regulations"
subject: "dod-security-training"
volume: 22200
publishAt: "2027-02-13T14:01:00.000Z"
updated: "2027-02-13"
answer: "ITAR, the International Traffic in Arms Regulations, are State Department rules (22 CFR parts 120 to 130) that control exports and temporary imports of defense articles, technical data and defense services on the U.S. Munitions List. Showing technical data to a foreign person counts as an export, even inside the United States, and it needs a license or an exemption first."
metaTitle: "ITAR Regulations Explained: Scope, U.S. Persons, Exports"
metaDescription: "ITAR regulations control defense articles, technical data and services on the U.S. Munitions List. See who is a U.S. person, with an export decision tool."
products: ["privacy-screen", "yubikey", "cross-cut-shredder", "fireproof-box"]
figures:
  diagram: {"alt": "Diagram with five questions in order to decide whether something is an ITAR export: what it is, whether it is listed, who gets it, where, and what covers it, followed by a table showing the same drawing going to a U.S. person, a foreign person in the United States, anyone abroad and encrypted cloud storage", "caption": "Five questions, and four outcomes for the same drawing. Source: 22 CFR parts 120 and 121, eCFR, December 29, 2026.", "width": 1600, "height": 900}
  infographic: {"alt": "Infographic on ITAR: who counts as a U.S. person and a foreign person, ITAR and EAR side by side, old and new section numbers for seven definitions, U.S. Munitions List changes from September 2025 to June 2027, and the largest penalties for one violation", "caption": "U.S. persons, ITAR against EAR, renumbered sections, recent changes and penalties. Sources: 22 CFR parts 120 to 127, the Federal Register and the U.S. Department of Justice.", "width": 1200, "height": 4450}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 22 CFR parts 120, 121, 125 and 126 on eCFR (December 29, 2026) and the Justice Department's export control fact sheet (March 2024)."
  props: {"title": "Is this an ITAR export?", "prompt": "Answer up to four questions about what you want to send, show or do. Do not type controlled details anywhere on this site.", "start": "q_what", "questions": {"q_what": {"question": "What do you want to share?", "options": [{"label": "A physical item or part", "next": "q_item"}, {"label": "A drawing, file, photo, spec or software", "next": "q_data"}, {"label": "Training, advice or repair help", "next": "q_service"}]}, "q_item": {"question": "Is the item described in one of the 21 U.S. Munitions List categories?", "help": "Check the entry itself, then the catch-all lines that say \"specially designed\". A military buyer alone does not put an item on the list.", "options": [{"label": "Yes", "next": "q_itemwhere"}, {"label": "No", "next": "r_ear"}, {"label": "I cannot tell", "next": "r_cj"}]}, "q_itemwhere": {"question": "Where is the item going?", "options": [{"label": "It stays in the United States with a U.S. person", "next": "r_none"}, {"label": "A foreign person will see or handle it in the United States", "next": "r_inspect"}, {"label": "It leaves the United States", "next": "r_export"}, {"label": "To an embassy or consulate in the United States", "next": "r_export"}, {"label": "To China, Russia, Iran or another 126.1 country", "next": "r_denied"}]}, "q_data": {"question": "Which description fits the information best?", "options": [{"label": "Published, or approved for public release", "next": "r_public"}, {"label": "General science or engineering taught in schools", "next": "r_public"}, {"label": "A sales brochure that only says what the product does", "next": "r_public"}, {"label": "Details needed to design, build, run, test or repair a listed item", "next": "q_who"}, {"label": "I cannot tell", "next": "r_cj"}]}, "q_who": {"question": "Who will receive it, or be able to open it?", "help": "U.S. person: a citizen or national, a lawful permanent resident, a refugee, an asylee, or a U.S. company or agency.", "options": [{"label": "A U.S. person inside the United States", "next": "r_none"}, {"label": "A U.S. person who is abroad", "next": "r_abroad"}, {"label": "A foreign person, anywhere", "next": "q_country"}, {"label": "I do not know their status", "next": "r_ask"}]}, "q_country": {"question": "Has that person ever been a citizen of a 126.1 country, or are they a permanent resident of one now?", "help": "ITAR counts every country, not only the latest one. The list includes China, Russia, Iran, North Korea, Cuba, Venezuela and Belarus.", "options": [{"label": "Yes", "next": "r_denied"}, {"label": "No", "next": "r_deemed"}, {"label": "I do not know", "next": "r_ask"}]}, "q_service": {"question": "Who are you helping, and with what?", "options": [{"label": "A foreign person, with a listed defense article", "next": "r_service"}, {"label": "Foreign military forces, with training or advice", "next": "r_service"}, {"label": "Only U.S. persons in the United States", "next": "r_none"}, {"label": "A foreign person, with something not on the list", "next": "r_ear"}]}}, "results": {"r_none": {"badge": "Not an export", "tone": "yes", "title": "No ITAR license for this step", "summary": "Passing technical data between people in the United States is not an export when the receiver is a U.S. person, and moving an item within the United States is not one either.", "steps": ["Check that nobody else on the email, call or shared drive is a foreign person.", "Keep the control marking on the copy.", "Your contract, CUI rules and need to know can still limit sharing."], "url": "https://www.ecfr.gov/current/title-22/section-120.54", "urlLabel": "22 CFR 120.54"}, "r_inspect": {"badge": "Can be an export", "tone": "maybe", "title": "Looking can be a release", "summary": "If a visual or other inspection reveals technical data to a foreign person, that is a release, and a release in the United States is an export.", "steps": ["Stop before the visit or demonstration.", "Ask your empowered official what the item reveals.", "Cover or remove it if no approval is in place."], "url": "https://www.ecfr.gov/current/title-22/section-120.56", "urlLabel": "22 CFR 120.56"}, "r_export": {"badge": "Export", "tone": "no", "title": "You need approval first", "summary": "Sending or taking a defense article out of the United States is an export, and so is a transfer to an embassy. A license or a written exemption has to cover it before it moves.", "steps": ["Do not ship or carry it yet.", "Give your empowered official the item, the receiver, the country and the end use.", "Keep the license number or exemption citation with the shipment papers."], "url": "https://www.ecfr.gov/current/title-22/section-120.50", "urlLabel": "22 CFR 120.50"}, "r_deemed": {"badge": "Export", "tone": "no", "title": "This is an export, even in your own office", "summary": "Releasing technical data to a foreign person is an export wherever it happens. Inside the United States it is called a deemed export.", "steps": ["Do not send it or open it on a shared screen.", "Ask your empowered official whether a license, an agreement or an exemption covers this person.", "Get the answer in writing before access starts."], "url": "https://www.ecfr.gov/current/title-22/section-120.50", "urlLabel": "22 CFR 120.50(a)(2)"}, "r_denied": {"badge": "Stop", "tone": "no", "title": "Policy of denial applies", "summary": "Section 126.1 lists countries for which the State Department denies licenses, with narrow exceptions. Most exemptions cannot be used either.", "steps": ["Do not share, propose or present anything.", "Tell your empowered official or export office now.", "Anyone who knows of a proposed or actual transfer to such a country must inform the State Department immediately."], "url": "https://www.ecfr.gov/current/title-22/section-126.1", "urlLabel": "22 CFR 126.1"}, "r_service": {"badge": "Defense service", "tone": "no", "title": "Help can need approval even with no file attached", "summary": "Assisting a foreign person with the design, manufacture, repair or use of a defense article is a defense service, in the United States or abroad. So is training foreign forces.", "steps": ["Ask for a technical assistance agreement before the work starts.", "Check that the agreement names the people and the topics.", "Stay inside its limits in calls and follow-up emails."], "url": "https://www.ecfr.gov/current/title-22/section-120.32", "urlLabel": "22 CFR 120.32"}, "r_abroad": {"badge": "Exemption possible", "tone": "maybe", "title": "It leaves the country, so an exemption has to fit", "summary": "Section 125.4(b)(9) can cover technical data sent or carried abroad by or to a U.S. person who works for a U.S. person or the U.S. government. The data must stay protected and out of other hands.", "steps": ["Ask your export office to confirm that the exemption fits.", "Use encryption, a secure connection and passwords.", "Do not open the files where a foreign person can see them."], "url": "https://www.ecfr.gov/current/title-22/section-125.4", "urlLabel": "22 CFR 125.4(b)(9)"}, "r_public": {"badge": "Not technical data", "tone": "yes", "title": "Outside the ITAR definition", "summary": "Public domain information, general principles taught in schools, and basic marketing information are excluded. A leak or a post by someone else is a different matter: section 120.34 lists the ways information becomes public domain.", "steps": ["Save the proof: the publication, the library record or the release approval.", "Check that your version adds nothing the public one leaves out."], "url": "https://www.ecfr.gov/current/title-22/section-120.34", "urlLabel": "22 CFR 120.34"}, "r_ear": {"badge": "Check the EAR", "tone": "maybe", "title": "Not ITAR, but maybe still controlled", "summary": "Items that are not on the U.S. Munitions List usually fall under the Export Administration Regulations of the Commerce Department.", "steps": ["Look for an ECCN on the Commerce Control List.", "If no entry fits, the item is normally EAR99.", "Check the country, the receiver and the end use as well."], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-734", "urlLabel": "15 CFR part 734"}, "r_cj": {"badge": "Ask first", "tone": "maybe", "title": "Ask for a classification before you share", "summary": "The export office classifies the item. If doubt remains, the State Department can decide through a commodity jurisdiction request on form DS-4076.", "steps": ["Treat it as controlled until you have an answer.", "Collect the design history, the specifications and the contract.", "You do not need to be registered to file a DS-4076."], "url": "https://www.ecfr.gov/current/title-22/section-120.12", "urlLabel": "22 CFR 120.12"}, "r_ask": {"badge": "Ask first", "tone": "maybe", "title": "Do not guess someone's status", "summary": "An accent, a name or a birthplace tells you nothing about U.S. person status, and treating people differently because of it can break employment law.", "steps": ["Hold the file back and stay polite.", "Ask your export office or security office who may receive this data.", "Leave the status check to them, separate from the Form I-9."], "url": "https://www.justice.gov/crt/media/1287536/dl", "urlLabel": "Justice Department fact sheet (PDF)"}}, "footnote": "Training information, not legal advice. Your organization's empowered official or export office makes the decision, and the text of the regulation controls."}
faq:
  - q: "What does ITAR stand for?"
    a: "ITAR stands for the International Traffic in Arms Regulations. They are the State Department rules in 22 CFR parts 120 to 130 that put the Arms Export Control Act into practice. The office that runs them is the Directorate of Defense Trade Controls, or DDTC."
  - q: "Can a green card holder work with ITAR data?"
    a: "Yes. A lawful permanent resident is a U.S. person under 22 CFR 120.62, the same as a citizen. So is someone who was granted refugee status or asylum. The Justice Department warns employers not to limit jobs to citizens because of ITAR. A separate law or contract, such as a clearance rule, can still require citizenship."
  - q: "Is there an ITAR certification?"
    a: "No. The State Department registers companies; it does not certify them, their products or their software. Registration shows who is in the business and gives no export rights. When a supplier says it is \"ITAR certified\", ask whether it is registered, who its empowered official is and how it controls access by foreign persons."
  - q: "Is ITAR data also CUI?"
    a: "Often, on government contracts. The CUI Registry has an Export Controlled category with the marking EXPT, and technical drawings often fall under Controlled Technical Information. The two systems answer different questions: ITAR says which people and countries may receive the data, and CUI rules say how to mark and safeguard it."
  - q: "Can I store ITAR files in the cloud?"
    a: "Yes, with conditions. Under 22 CFR 120.54(a)(5), storing unclassified technical data is not an export if it stays end-to-end encrypted, uses strong approved cryptography and is not intentionally stored in a 126.1 country. If a foreign administrator can open the files, the protection is gone. Your contract may demand more."
  - q: "Does ITAR apply if we never ship anything abroad?"
    a: "Yes. A company that makes defense articles must register even if it never exports, and showing technical data to a foreign person in your own building is an export. One occasion of making or exporting a defense article is enough to count as being in the business."
---

## What are the ITAR regulations?

**ITAR stands for the International Traffic in Arms Regulations, 22 CFR parts 120 to 130.** They carry out the Arms Export Control Act. The State Department's Directorate of Defense Trade Controls (DDTC) runs them. They cover three things, and all three are defined by the U.S. Munitions List (USML):

- **Defense articles:** the hardware and software on the list, including models and unfinished parts that already show what they will become.
- **Technical data:** information needed to design, make, operate, test, repair or modify those articles. Drawings, photos, plans and instructions all count.
- **Defense services:** helping a foreign person with a defense article, or training foreign forces.

ITAR does not ask what the buyer plans to do. Under section 120.3, military or civilian use after the export does not decide whether an item is controlled. The entry on the list does.

This page explains the rules in general terms for people in training. It is not legal advice.

## What counts as an export under ITAR?

**Sending something out of the country is only one kind of export. Releasing technical data to a foreign person in the United States is another, called a deemed export.** Section 120.50 lists six kinds, and section 120.56 says that a release can be visual, spoken or written.

{{figure:diagram}}

| Situation | Export? | Rule |
|---|---|---|
| Emailing a controlled drawing to a coworker in Ohio who has a green card | No | 120.54(a)(2), 120.62 |
| Sending it to a coworker who is here on a temporary work visa | Yes | 120.50(a)(2) |
| A foreign visitor inspects a part and learns technical data from it | Yes | 120.56(a)(1) |
| Flying abroad with controlled files on your laptop | Yes. An exemption may cover it | 120.50(a)(1), 125.4(b)(9) |
| Giving a foreign person the password to encrypted drawings | Needs approval first | 120.56(b) |
| Storing unclassified, end-to-end encrypted files on a server abroad | No, if every condition is met | 120.54(a)(5) |
| Training a foreign team to maintain a defense article | Yes, a defense service | 120.32, 120.50(a)(5) |
| Handing out a brochure that says what the product does | No | 120.33(b) |

The visa row assumes that the coworker is not a refugee or asylee. Those two groups are U.S. persons.

Because looking counts, a laptop open on a plane or in a shared office is a real risk. A privacy filter narrows who can read the screen. It does not approve the device or the place for controlled work.

{{product:privacy-screen}}

## Who is a U.S. person under ITAR?

**A U.S. person is a citizen or national, a lawful permanent resident, a refugee, an asylee, or an organization incorporated to do business in the United States.** Federal, state and local agencies count too. Everyone else is a foreign person, including foreign governments and their embassies.

Three points cause most mistakes:

- **A second passport does not change the answer for a U.S. citizen.** The definition has no exception for dual nationals.
- **For a foreign person, every citizenship counts.** A release is treated as an export to all countries where the person has held citizenship or now holds permanent residency.
- **ITAR is not a "citizens only" rule.** The Justice Department says that ITAR contains no hiring requirement. It tells employers to keep the export check apart from the Form I-9.

Passwords and decryption keys are "access information", so a shared login can release data to the wrong person. Your own accounts are a good place to learn how a second sign-in factor works. Company systems need whatever the security plan requires.

{{product:yubikey}}

## What is on the U.S. Munitions List?

**The list in 22 CFR 121.1 has 21 categories.** Each one runs from complete systems to parts and ends with the related technical data and services. These are the headings, shortened:

| No. | Covers | No. | Covers |
|---|---|---|---|
| I | Firearms | XII | Fire control, lasers, imaging, guidance |
| II | Guns and armament | XIII | Materials and miscellaneous articles |
| III | Ammunition and ordnance | XIV | Toxicological agents |
| IV | Launch vehicles, missiles, bombs, mines | XV | Spacecraft |
| V | Explosives and propellants | XVI | Nuclear weapons related articles |
| VI | Surface vessels of war | XVII | Classified articles not listed elsewhere |
| VII | Ground vehicles | XVIII | Directed energy weapons |
| VIII | Aircraft | XIX | Gas turbine engines |
| IX | Military training equipment | XX | Submersible vessels |
| X | Personal protective equipment | XXI | Articles not listed elsewhere |
| XI | Military electronics | | |

An asterisk marks Significant Military Equipment, which has extra limits. Many entries also catch parts that are "specially designed" for a listed article. Section 120.41 defines that term and leaves out ordinary hardware such as screws, washers and wire.

## ITAR vs EAR: which one applies?

**Check ITAR first. If the item is not on the Munitions List, the Export Administration Regulations (EAR) usually apply.** The Commerce Department runs the EAR, which cover commercial and dual-use items as well as less sensitive military parts.

| | ITAR | EAR |
|---|---|---|
| Agency | State Department, DDTC | Commerce Department, BIS |
| Regulation | 22 CFR 120 to 130 | 15 CFR 730 to 774 |
| List | U.S. Munitions List | Commerce Control List |
| Classification | Category and paragraph | An ECCN, or EAR99 |
| Release to a foreign person in the U.S. | Counts for every country of citizenship held | Counts for the most recent country of citizenship or residency |
| When in doubt | Commodity jurisdiction request, DS-4076 | Classification request to BIS |

Both sets of rules can sit behind the same [CUI example, a technical drawing](/study-guides/dod-security-training/examples-of-cui). The CUI Registry marks export-controlled information EXPT.

## How does a company comply with ITAR?

**Register, classify, get approval, and keep records.** DoD contracts add a reminder: clause DFARS 252.225-7048 tells contractors to follow both ITAR and the EAR and to pass the clause down to every subcontractor.

1. **Register.** Anyone who makes or exports defense articles or furnishes defense services registers with DDTC. The first-tier fee is $3,000 a year (22 CFR 122.3).
2. **Name an empowered official.** This U.S. person signs license applications and has the authority to say no.
3. **Classify** each item and data set before anyone shares it.
4. **Get a license or agreement, or document an exemption,** before the export happens.
5. **Keep records** for five years from the end of the license, or from the date of the transaction for an exemption.

Registration is not a certification, and it gives no export rights. Cybersecurity is a separate duty: [CMMC Level 2](/study-guides/dod-security-training/cmmc-level-2-requirements) checks how a contractor protects controlled information, not who may receive it. Export-controlled data is also a target for collection, so report odd requests as [foreign intelligence threats](/study-guides/dod-security-training/foreign-intelligence-entity-threats).

## What changed in ITAR recently?

**Several rules moved items off the Munitions List in 2025 and 2026, and more changes have set dates in 2027.** Check the date on any handout you were given.

| Rule | Status on January 1, 2027 | Effective date |
|---|---|---|
| Targeted revisions to 15 USML categories (90 FR 41778) | Final | September 15, 2025 |
| Civil aircraft fitted with survivability equipment (91 FR 55457) | Interim final | October 13, 2026 |
| Some uncrewed underwater vehicles, Category XX(a) (91 FR 59063) | Interim final | October 19, 2026 |
| Suppressors for non-automatic and semi-automatic firearms (91 FR 46279) | Interim final | November 20, 2026 |
| Reexport exemption moves from 123.9(e) to 126.8, plus general licenses (91 FR 84504) | Interim final | February 22, 2027 |
| Categories IV and XV, with new space exemptions (91 FR 84354) | Interim final | June 1, 2027 |
| Omnibus review of the USML and definitions (91 FR 62361) | **Proposed only** | None |

Section numbers changed as well. Since September 2022, "export" is 120.50 instead of 120.17, "U.S. person" is 120.62 instead of 120.15, and "technical data" is 120.33 instead of 120.10. A course that cites the old numbers has not been updated.

## What are the penalties for an ITAR violation?

**A willful violation can bring a fine of up to $1 million and up to 20 years in prison for each violation.** The State Department can also impose a civil penalty without a criminal case. The maximum in the regulation is $1,271,078, or twice the value of the transaction if that is higher. This figure is adjusted for inflation, so check 22 CFR 127.10 for the current one.

If you think that data went to the wrong person, do not delete anything and do not investigate alone. Tell your empowered official or security office. DDTC encourages voluntary disclosure and may count it in the organization's favor. For related topics, see the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [22 CFR part 120, Purpose and definitions](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120), especially sections 120.31 to 120.34, 120.50 to 120.56, 120.62, 120.63 and 120.67
- [22 CFR part 121, The United States Munitions List](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-121)
- [22 CFR part 122, Registration](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-122), [section 125.4, Exemptions](https://www.ecfr.gov/current/title-22/section-125.4), [section 126.1, Prohibited countries](https://www.ecfr.gov/current/title-22/section-126.1) and [section 127.10, Civil penalty](https://www.ecfr.gov/current/title-22/section-127.10)
- [22 U.S.C. 2778, Arms Export Control Act](https://www.law.cornell.edu/uscode/text/22/2778)
- [15 CFR 734.13, Export under the EAR](https://www.ecfr.gov/current/title-15/section-734.13)
- [DFARS 252.225-7048, Export-Controlled Items](https://www.ecfr.gov/current/title-48/section-252.225-7048)
- [Consolidation of ITAR definitions, 87 FR 16396](https://www.federalregister.gov/documents/2022/03/23/2022-05629/international-traffic-in-arms-regulations-consolidation-and-restructuring-of-purposes-and)
- [USML Targeted Revisions, 90 FR 41778](https://www.federalregister.gov/documents/2025/08/27/2025-16382/international-traffic-in-arms-regulations-us-munitions-list-targeted-revisions)
- [Reexport exemption and general licenses, 91 FR 84504](https://www.federalregister.gov/documents/2026/12/22/2026-26072/reexport-retransfer-exemption-and-general-licenses) and [USML Categories IV and XV, 91 FR 84354](https://www.federalregister.gov/documents/2026/12/21/2026-25902/international-traffic-in-arms-regulations-us-munitions-list-categories-iv-and-xv)
- [Omnibus proposed rule, 91 FR 62361](https://www.federalregister.gov/documents/2026/10/01/2026-20079/international-traffic-in-arms-regulations-itar-review-of-the-us-munitions-list-and-related), a proposal
- [U.S. Department of Justice, Avoiding discrimination when complying with export control laws (March 2024, PDF)](https://www.justice.gov/crt/media/1287536/dl)
- [NARA CUI Registry, Export Controlled](https://www.archives.gov/cui/registry/category-detail/export-control.html)

Last checked: January 1, 2027.
