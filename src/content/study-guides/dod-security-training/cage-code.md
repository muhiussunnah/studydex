---
title: "CAGE Code: What It Is, How to Find One and How to Get One"
slug: "cage-code"
subject: "dod-security-training"
volume: 8100
publishAt: "2027-02-20T12:49:00.000Z"
updated: "2027-02-20"
answer: "A CAGE code (Commercial and Government Entity code) is a five-character identifier that the Defense Logistics Agency assigns to a business or government entity at one physical address. To find one, search cage.dla.mil or the company's SAM.gov record. To get one, register for free in SAM.gov, and DLA assigns the code during the process."
metaTitle: "CAGE Code: Meaning, Lookup and How to Get One"
metaDescription: "A CAGE code is a five-character ID from the Defense Logistics Agency. Find one, get one for free, and tell it apart from a UEI, NCAGE and DoDAAC."
products: ["cross-cut-shredder", "fireproof-box", "yubikey", "privacy-screen"]
figures:
  diagram: {"alt": "Table for telling identifiers apart by length. Five characters with a number first and last is a CAGE code. Five with a letter first or last is an NCAGE code. Six is a DoDAAC. Twelve is a UEI. Thirteen to seventeen is a contract number. Each row names what it identifies and where to check it.", "caption": "Count the characters first, then look at the two ends.", "width": 1600, "height": 900}
  infographic: {"alt": "CAGE codes on one page: four steps to get a code through SAM.gov, four clocks (10 business days, 30 days, 365 days, 5 years), accepted and refused addresses, a comparison of CAGE code and UEI, and a warning that SAM.gov registration must usually be active when the offer goes in.", "caption": "The steps, deadlines and address rules in one place.", "width": 1200, "height": 3820}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from FAR 2.101, 4.1603 and 52.204-16, the DoD class deviation on FAR part 4 (February 2026), DoD 4100.39-M volume 7 and the SAM.gov entity checklist."
  props: {"title": "CAGE code decoder and chooser", "prompt": "Find out what a code is, which identifier you need, or where to look one up. The tool reads patterns only. It has no company database.", "start": "q_start", "questions": {"q_start": {"question": "What do you want to do?", "options": [{"label": "Work out what a code is", "next": "q_len"}, {"label": "Get a code for my organization", "next": "q_where"}, {"label": "Find the CAGE code of a company", "next": "r_lookup"}, {"label": "Change a name or address, or fix an expired code", "next": "r_change"}]}, "q_len": {"question": "How many characters does the code have?", "help": "Leave out spaces, hyphens and the word CAGE.", "options": [{"label": "4", "next": "r_eft"}, {"label": "5", "next": "q_five"}, {"label": "6", "next": "r_dodaac"}, {"label": "9", "next": "r_nine"}, {"label": "12", "next": "q_twelve"}, {"label": "13 to 17", "next": "r_piid"}]}, "q_five": {"question": "What are the first and last characters?", "options": [{"label": "Both are numbers", "next": "r_cage"}, {"label": "One of them is a letter, or both are", "next": "r_ncage"}, {"label": "There is a letter O in it", "next": "r_typo"}]}, "q_twelve": {"question": "Does it contain the letter O or I, or start with zero?", "options": [{"label": "No", "next": "r_uei"}, {"label": "Yes", "next": "r_typo"}]}, "q_where": {"question": "Where is the location that needs the code?", "options": [{"label": "In the United States or its outlying areas", "next": "q_us"}, {"label": "In a NATO country or a NATO-sponsored country", "next": "r_ncb"}, {"label": "In another country", "next": "r_nspa"}]}, "q_us": {"question": "Why do you need it?", "options": [{"label": "To bid on federal contracts as a prime contractor", "next": "r_sam"}, {"label": "As a subcontractor or supplier that does not register in SAM", "next": "r_direct"}, {"label": "For a second site that will do classified work", "next": "r_site"}, {"label": "Only to report as a grant sub-recipient", "next": "r_ueionly"}]}}, "results": {"r_cage": {"badge": "CAGE", "tone": "yes", "title": "This fits a U.S. CAGE code", "summary": "Five characters with a number at both ends is the pattern of codes that DLA assigns in the United States. The middle can mix numbers and letters, but not I or O.", "steps": ["Look it up in the DLA search to see the name and address behind it.", "Compare the address with the one on the contract or drawing.", "A matching pattern does not prove that the code is active."], "url": "https://cage.dla.mil/search", "urlLabel": "Search at cage.dla.mil"}, "r_ncage": {"badge": "NCAGE", "tone": "yes", "title": "This fits a foreign NCAGE code", "summary": "Five characters with a letter at the start or the end is the pattern for organizations outside the United States.", "steps": ["Look it up in the NATO tool run by NSPA.", "The DLA master file also records NCAGE codes."], "url": "https://eportal.nspa.nato.int/Codification/CageTool/home", "urlLabel": "NSPA CAGE tool"}, "r_typo": {"badge": "Check again", "tone": "maybe", "title": "Probably a zero or a one", "summary": "CAGE codes and UEIs do not use the letters I or O, and an NCAGE does not use the letter O at either end. A UEI never starts with zero.", "steps": ["Try 0 in place of O and 1 in place of I.", "Go back to the original document, not to a retyped copy."], "url": "https://cage.dla.mil/search", "urlLabel": "Search at cage.dla.mil"}, "r_uei": {"badge": "UEI", "tone": "yes", "title": "This fits a Unique Entity ID", "summary": "Twelve letters and numbers, issued in SAM.gov, identify an entity for federal awards. The UEI replaced the DUNS number on April 4, 2022.", "steps": ["Look it up in the SAM.gov entity search.", "The SAM record of a registered entity also shows its CAGE code."], "url": "https://sam.gov/entity-registration", "urlLabel": "SAM.gov entity registration"}, "r_dodaac": {"badge": "DoDAAC or AAC", "tone": "yes", "title": "This looks like an activity address code", "summary": "Six characters identify a government office, unit or activity, not a company. DoD assigns them for defense offices and GSA for civilian ones.", "steps": ["Compare it with the first six characters of a contract number.", "People with DoD access look it up in the DLA directory."], "url": "https://www.ecfr.gov/current/title-48/section-2.101", "urlLabel": "FAR 2.101, Activity Address Code"}, "r_piid": {"badge": "Contract number", "tone": "yes", "title": "This looks like a contract or order number", "summary": "A procurement instrument identifier has 13 to 17 characters. The first six are the office code, the next two the fiscal year, and the ninth the type of instrument.", "steps": ["Do not enter it in a box that asks for a CAGE code.", "Search the number in the contract data on SAM.gov."], "url": "https://www.ecfr.gov/current/title-48/section-4.1603", "urlLabel": "FAR 4.1603"}, "r_eft": {"badge": "EFT indicator", "tone": "maybe", "title": "Possibly an EFT indicator", "summary": "A four-character suffix to the UEI marks an extra bank account in SAM. Each EFT record gets its own CAGE code.", "steps": ["Ask your SAM administrator which account it belongs to."], "url": "https://www.ecfr.gov/current/title-48/section-52.204-7", "urlLabel": "FAR 52.204-7"}, "r_nine": {"badge": "DUNS or TIN", "tone": "maybe", "title": "Probably an old DUNS number or a tax number", "summary": "Both have nine digits. Federal systems stopped using DUNS on April 4, 2022. A tax number is private, so do not paste it into search tools.", "steps": ["Ask for the UEI instead of a DUNS number."], "url": "https://www.gsa.gov/system/files/To_Publish_-_FAQs_from_Unique_Entity_ID_Forum.pdf", "urlLabel": "GSA UEI questions and answers (PDF)"}, "r_lookup": {"badge": "Lookup", "tone": "yes", "title": "Use the two official searches", "summary": "DLA runs the CAGE search, and SAM.gov shows the CAGE code on public entity records. Contracting officers check codes in the same two places.", "steps": ["Search by legal business name, not by brand name.", "Check city and state. A large company has one code for each location.", "No result can mean an opted-out, foreign or expired record."], "url": "https://cage.dla.mil/search", "urlLabel": "Search at cage.dla.mil"}, "r_sam": {"badge": "SAM.gov", "tone": "yes", "title": "Register in SAM.gov", "summary": "You receive a UEI, and DLA assigns a CAGE code during the registration if you have none. There is no charge.", "steps": ["Use the exact legal business name and the physical address.", "Say that you have no CAGE code yet.", "Allow at least ten business days.", "Start early. The standard provision wants an active registration on the day you submit the offer."], "url": "https://sam.gov/entity-registration", "urlLabel": "SAM.gov entity registration"}, "r_direct": {"badge": "DLA", "tone": "yes", "title": "Ask the DLA CAGE Branch directly", "summary": "If the job does not require SAM registration, a U.S. entity can request a code at cage.dla.mil.", "steps": ["Have the legal name and street address ready.", "Ask your prime contractor which location needs the code."], "url": "https://www.ecfr.gov/current/title-48/section-52.204-16", "urlLabel": "FAR 52.204-16"}, "r_site": {"badge": "Own code per site", "tone": "maybe", "title": "Each site on the DD Form 254 needs its own code", "summary": "Every location that works with classified information is listed with its own CAGE code, unless the work is done at a government facility.", "steps": ["Request the code for that street address.", "The site does not need its own SAM registration for this purpose.", "Bring in your facility security officer early."], "url": "https://www.ecfr.gov/current/title-48/section-4.402", "urlLabel": "FAR 4.402"}, "r_ncb": {"badge": "NCAGE", "tone": "yes", "title": "Contact the national codification bureau", "summary": "NATO and sponsored countries assign NCAGE codes through their own bureau. Get the NCAGE before you start in SAM.gov.", "steps": ["Make the name and address match the NATO record exactly.", "SAM rejects a record when the NCAGE cannot be found."], "url": "https://eportal.nspa.nato.int/ac135/about/contacts", "urlLabel": "NATO codification bureau contacts"}, "r_nspa": {"badge": "NCAGE", "tone": "yes", "title": "Request the code from NSPA", "summary": "The NATO Support and Procurement Agency assigns codes for countries that are neither NATO members nor sponsored.", "steps": ["Request the NCAGE first, then register in SAM.gov.", "Keep the same spelling in both systems."], "url": "https://eportal.nspa.nato.int/Codification/CageTool/home", "urlLabel": "NSPA CAGE tool"}, "r_ueionly": {"badge": "UEI only", "tone": "yes", "title": "You may need only a UEI", "summary": "SAM.gov lets an entity get a UEI without a full registration. With only a UEI, you cannot apply directly for federal awards.", "steps": ["Ask the pass-through organization what it needs."], "url": "https://sam.gov/entity-registration", "urlLabel": "SAM.gov entity registration"}, "r_change": {"badge": "Update", "tone": "maybe", "title": "Update SAM first", "summary": "If you have a SAM registration, change it there and DLA picks up the data. Without one, write to DLA through cage.dla.mil.", "steps": ["A new legal name needs state papers. DLA does not accept IRS documents as proof.", "Tell the contracting officer within 30 days when a code on a contract changes.", "An update also restarts the five-year clock on a U.S. code."], "url": "https://www.ecfr.gov/current/title-48/section-52.204-18", "urlLabel": "FAR 52.204-18"}}, "footnote": "The tool checks length and pattern. Only DLA, SAM.gov or NSPA can confirm that a code exists and is active."}
faq:
  - q: "How long does it take to get a CAGE code?"
    a: "SAM.gov tells registrants to allow at least ten business days for a registration to become active, and the CAGE check is part of that time. It takes longer if the name or address does not match. Start before you find a contract to bid on, because the usual SAM provision requires an active registration when you submit the offer."
  - q: "How much does a CAGE code cost?"
    a: "Nothing. SAM.gov states that there is no charge to get a Unique Entity ID, to register an entity or to keep the registration. Companies that sell registration help are private services. Check that you are on sam.gov or cage.dla.mil before you type business details or a tax number."
  - q: "Can one company have several CAGE codes?"
    a: "Yes. A code belongs to one legal entity at one physical address, so a company with three plants can have three codes. The same entity at the same address gets only one. The exception is a SAM record with several EFT indicators for payments, where each one receives its own code."
  - q: "Do CAGE codes expire?"
    a: "U.S. codes do. DLA's guidance, as reported by contracting guides, is five years from the first registration or the last update. Renewing SAM every year keeps the record fresh. The same guidance says that expiration does not currently apply to NCAGE codes. The status in the DLA search is the final word."
  - q: "What is a DoDAAC?"
    a: "A DoDAAC is a DoD Activity Address Code. It has six characters and identifies a military unit, office or activity that orders, receives, ships or pays. Contract numbers start with the code of the contracting office. A company is identified by a CAGE code and a UEI, not by its customer's DoDAAC."
  - q: "Is a CAGE code the same as a facility clearance?"
    a: "No. A CAGE code identifies a location. A facility clearance is a separate decision that the location may access classified information. The DD Form 254 lists each cleared place of performance with its CAGE code, so the code is needed for the paperwork, but it gives no access."
---

## What is a CAGE code?

**A CAGE code tells the government exactly which company, at which address, it is dealing with.** CAGE stands for Commercial and Government Entity. The Defense Logistics Agency (DLA) assigns the codes through its CAGE Branch. Organizations outside the United States get a version called NCAGE, from NATO or a national bureau.

The two official lookup tools are:

- **[cage.dla.mil/search](https://cage.dla.mil/search)**, the DLA search
- **[SAM.gov](https://sam.gov/entity-registration)**, where the public record of a registered entity shows its CAGE code

Contracting officers check codes in the same two places (FAR 4.1803). You will see the code on offers, contracts, technical drawings, DD Form 254s and cybersecurity records.

## CAGE code vs UEI, NCAGE and DoDAAC: how do you tell them apart?

**Count the characters, then look at the first and last one.** A U.S. CAGE code has five characters and starts and ends with a number. A UEI has twelve.

{{figure:diagram}}

| | CAGE | NCAGE | UEI | DoDAAC |
|---|---|---|---|---|
| Stands for | Commercial and Government Entity code | NATO CAGE code | Unique Entity Identifier | DoD Activity Address Code |
| Length | 5 | 5 | 12 | 6 |
| Pattern | Number at both ends. No I or O | Letter at one end or both. No O there | No I or O, never starts with 0, last character is a check digit | Letters and numbers |
| Assigned by | DLA CAGE Branch | National bureau or NSPA | SAM.gov, run by GSA | DoD |
| Identifies | One entity at one U.S. address | One entity abroad | An entity in SAM.gov | A government office or unit |
| Expires | Five years after the last update | Not at present | Never. The SAM registration does, every 365 days | Managed by DoD |

The CAGE pattern comes from a DoD cataloging manual. It leaves 10 choices for each end and 34 for each of the three middle places. By our arithmetic that is 3,930,400 possible U.S. codes, so a mistyped code can easily belong to another company. Copy and paste it.

## How do I find a company's CAGE code?

**Search the DLA site by company name, or open the company's record on SAM.gov.** Both are free. If the result is unclear, work through these checks:

1. **Use the legal business name.** A brand name or an abbreviation may return nothing.
2. **Match the address.** A large company has a different code for each site, so take the one for the location that made the part or signed the contract.
3. **Check the status.** An old code can still appear on drawings long after the company moved or was sold.
4. **Search in reverse.** Enter the code from a drawing or label to see which company and address stand behind it.
5. **Try the NATO tool** if the code starts or ends with a letter.

A company can also hide its SAM record from public search. In that case, ask its contracts office for the code. For your own code, sign in to SAM.gov and open the entity registration. That account controls payment details, so protect it. A security key is one kind of second sign-in factor, but check which kinds the site accepts before you buy one.

{{product:yubikey}}

## Who needs a CAGE code?

**Any business that must register in SAM.gov for a federal contract needs one before award.** FAR 4.1802 applies the rule to contract actions above the micro-purchase threshold. These cases come up most often:

| Situation | CAGE code needed? |
|---|---|
| Prime contractor registering in SAM.gov | Yes. DLA assigns it during registration |
| Company owned by another company | Yes, and also the codes of the immediate and highest-level owner |
| Subcontractor with access to classified information | Yes, one for each location on the DD Form 254 |
| Contractor reporting a CMMC result | Yes. The entry lists all CAGE codes tied to the assessed systems |
| Supplier with no federal registration | Only if the customer or the job asks for it |
| Grant sub-recipient that only reports | Often only a UEI |

For the CMMC row, see how the score and the yearly affirmation work in our [CMMC Level 2 guide](/study-guides/dod-security-training/cmmc-level-2-requirements). A company that handles defense articles also has to know the [ITAR rules](/study-guides/dod-security-training/itar-regulations). A CAGE code does not replace ITAR registration.

## How do I get a CAGE code?

**Register in SAM.gov, and the code comes with the registration.** You do not apply twice, and you do not pay.

1. **Prepare the legal name and street address.** Use the name on your state papers. A sole proprietor uses his or her own name, with the trade name listed as "doing business as".
2. **Start the entity registration at SAM.gov.** You receive a UEI.
3. **Answer "No" when SAM asks if you have a CAGE code.** DLA then checks the record and assigns one.
4. **Wait for the active status.** SAM.gov says to allow at least ten business days. Do not count on a pending record: FAR 52.204-7 wants the registration active when you submit the offer and again at award.
5. **Write the code on your offer** with the word "CAGE" before it.

If the job does not require SAM registration, request the code directly at cage.dla.mil. If your business is outside the United States, get the NCAGE first and then open SAM.gov.

DLA refuses post office boxes, mailbox rentals, shipping stores and short-term virtual offices. A home office is accepted when the business really runs from there.

Registration makes you gather papers with tax numbers and bank details. Shred the drafts you no longer need. A cross-cut shredder at home is fine for these business papers, but it is not a tool for classified or controlled information.

{{product:cross-cut-shredder}}

## Do CAGE codes expire, and how do I renew one?

**A U.S. code runs out five years after the first registration or the last update, and an update restarts the clock.** This is how contracting guides quote DLA's own questions and answers page. If you renew SAM.gov every 365 days, the code normally stays current.

To change a name or address:

- **With a SAM registration:** update SAM. DLA changes the CAGE file only from data that you submit there.
- **Without one:** send DLA a written request through cage.dla.mil.
- **With a contract in place:** tell the contracting officer within 30 days. A new legal name also needs a change-of-name or novation agreement.

DLA does not accept IRS papers as proof of a new name. Keep the articles of incorporation, the state filings and the signed agreements together. A fireproof box is enough for the paper originals in a small office.

{{product:fireproof-box}}

## Which FAR rule covers CAGE codes now?

**It depends on the solicitation, because the Federal Acquisition Regulation is being rewritten.** The duties to have a code and to report changes within 30 days are in both texts. The clause numbers are not the same.

| Text | Status on January 1, 2027 | Where CAGE rules sit |
|---|---|---|
| FAR in the Code of Federal Regulations | Still printed | 4.18, 52.204-16, 52.204-17, 52.204-18 |
| Overhaul model text, used by DoD since February 17, 2026 through a class deviation | In use | 4.203, 4.305, 52.204-7, 52.204-90, 52.204-91 |
| Proposed rule 91 FR 37550 of June 23, 2026 | **Proposed only.** We found no final rule | Would remove 52.204-16 to 52.204-18 and merge them into other clauses |

One sentence disappeared on the way. The printed 52.204-16 says not to delay an offer while a CAGE code is pending. The overhaul text no longer says that, and its 52.204-90 asks an offeror without an active SAM registration to put the CAGE code in the offer itself. If you are not in SAM, request the code before you start the paperwork.

Read the clause list in your own solicitation. That list binds you, not a web page.

For more contractor topics, go to the [DoD security training hub](/study-guides/dod-security-training). This page is general information, not legal advice.

{{figure:infographic}}

## Sources

- [FAR 52.204-16, CAGE Code Reporting](https://www.ecfr.gov/current/title-48/section-52.204-16), [52.204-18, CAGE Code Maintenance](https://www.ecfr.gov/current/title-48/section-52.204-18) and [FAR part 4](https://www.ecfr.gov/current/title-48/chapter-1/subchapter-A/part-4), subparts 4.4, 4.16 and 4.18
- [DoD class deviation 2026-O0043, FAR part 4 and DFARS PGI 204.203-271 (PDF)](https://login.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-04.pdf)
- FAR overhaul model text, [part 4](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-4) and [part 52](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-52), for 52.204-7, 52.204-90 and 52.204-91
- [FAR overhaul proposed rule, 91 FR 37550](https://www.federalregister.gov/documents/2026/06/23/2026-12559/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-1-2-4-33)
- [SAM.gov entity registration](https://sam.gov/entity-registration) and [entity checklist (PDF)](https://sam.gov/sites/default/files/2024-11/entity-checklist.pdf)
- [GSA, Unique Entity ID questions and answers (PDF)](https://www.gsa.gov/system/files/To_Publish_-_FAQs_from_Unique_Entity_ID_Forum.pdf) and [GSA UEI validation code](https://github.com/GSA-TTS/uei-js)
- [DoD 4100.39-M, volume 7, code patterns (archived 2004 copy, PDF)](https://webharvest.gov/peth04/20041014231019/http:/www.dlis.dla.mil/PDFs/Procedures/vol07.pdf)
- [32 CFR part 170, CMMC Program](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170)
- [Supplier Diversity, CAGE code guide](https://www.supplierdiversity.com/blog/cage-code/), for the DLA wording on expiration, because DLA's own page could not be opened by our tools

Last checked: January 1, 2027.
