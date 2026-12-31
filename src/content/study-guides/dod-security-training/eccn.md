---
title: "What Is an ECCN? How to Read the Code, Look It Up and Tell It From EAR99"
slug: "eccn"
subject: "dod-security-training"
volume: 3600
publishAt: "2027-03-24T14:08:00.000Z"
updated: "2027-03-24"
answer: "An ECCN (Export Control Classification Number) is a five-character code, such as 3A001, that identifies an item on the Commerce Control List and shows why its export is controlled. If an item is under the Export Administration Regulations but no ECCN describes it, it is called EAR99. The code alone does not decide the license: destination, end user and end use do."
metaTitle: "What Is an ECCN? Meaning, Lookup and EAR99"
metaDescription: "An ECCN is a five-character export code like 3A001. Decode each character, look up 25 common ECCNs, and see when EAR99 items still need a license."
products: ["privacy-screen", "fireproof-box", "cross-cut-shredder", "yubikey"]
figures:
  diagram: {"alt": "How to read ECCN 3A001. 3 is the category, electronics. A is the product group, equipment. 0 is the reason, national security. 01 is the entry. Destinations that need a license out of 197: NS 1, RS 1 and MT 1 194, Crime Control 1 159, NS 2 and RS 2 157, Chem and Bio 2 155, Anti-Terrorism 1 zero.", "caption": "The code gives the item and the reason. The Country Chart column turns the reason into a yes or no for each destination.", "width": 1600, "height": 900}
  infographic: {"alt": "The Commerce Control List counted: 641 ECCN entries. Largest categories are materials and chemicals 136, aerospace 96 and materials processing 89. Product groups A 199, B 130, C 84, D 116, E 112. A table pairs ITAR categories with EAR entries, and five steps show the order of review ending in EAR99.", "caption": "Our count of every entry on the Commerce Control List, with the order of review.", "width": 1200, "height": 4055}
widget:
  type: "lookup-finder"
  placement: "top"
  caption: "Built from the reason for control lines in 15 CFR part 774, supplement no. 1, and our count of the Commerce Country Chart (part 738, supplement no. 1), both as of December 29, 2026."
  props: {"title": "What does this ECCN mean?", "prompt": "Pick a code you see on a supplier sheet or shipping form. The result explains the entry, why it is controlled and how many places on the Country Chart need a license.", "placeholder": "Try 5A992, EAR99 or camera", "options": [{"label": "EAR99: not listed on the Commerce Control List", "badge": "EAR99", "tone": "yes", "summary": "The item is under the EAR, but no entry on the list describes it. It usually ships without a license.", "fields": [{"label": "Category and group", "value": "None. EAR99 is a designation, not an ECCN"}, {"label": "Reason for control", "value": "No list-based reason"}, {"label": "Destinations with a mark", "value": "No Country Chart entry"}, {"label": "Watch for", "value": "The person, the end use and embargoed destinations. A license can still be needed"}], "url": "https://www.ecfr.gov/current/title-15/section-734.3", "urlLabel": "15 CFR 734.3(c)"}, {"label": "5A992: mass market encryption hardware", "badge": "RS, AT", "tone": "yes", "summary": "Encryption hardware sold to the public from retail stock that passes the mass market test in paragraph .c.", "fields": [{"label": "Category and group", "value": "5 Telecommunications and Information Security, equipment and components"}, {"label": "Reason for control", "value": "AT for the whole entry. RS only for the .z paragraphs (high performance chips)"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Do not use 5A992 just because a product is sold in shops. Mass market status has conditions in 740.17(b)"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "5D992: mass market encryption software", "badge": "RS, AT", "tone": "yes", "summary": "The software twin of 5A992: apps and programs that pass the mass market test.", "fields": [{"label": "Category and group", "value": "5 Telecommunications and Information Security, software"}, {"label": "Reason for control", "value": "AT for the whole entry. RS only for the .z paragraphs"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "The classification belongs to the software, not to the laptop that carries it"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "5A002: encryption hardware that is not mass market", "badge": "NS, RS, AT, EI", "tone": "maybe", "summary": "Information security equipment above the mass market line, for example hardware whose main job is encryption.", "fields": [{"label": "Category and group", "value": "5 Telecommunications and Information Security, equipment and components"}, {"label": "Reason for control", "value": "NS column 1, EI, AT column 1; RS for the .z paragraphs"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "License Exception ENC (740.17) covers many exports, with classification or reporting duties"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "5D002: encryption software that is not mass market", "badge": "NS, RS, AT, EI", "tone": "maybe", "summary": "Encryption software above the mass market line.", "fields": [{"label": "Category and group", "value": "5 Telecommunications and Information Security, software"}, {"label": "Reason for control", "value": "NS column 1, EI, AT column 1; RS for the .z paragraphs"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "Publicly available encryption source code has its own rule in 742.15(b)"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "4A994: ordinary computers and related equipment", "badge": "AT", "tone": "yes", "summary": "Computers, electronic assemblies and related equipment that 4A001 and 4A003 do not control.", "fields": [{"label": "Category and group", "value": "4 Computers, equipment and components"}, {"label": "Reason for control", "value": "AT column 1"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "A computer with encryption or an advanced chip can belong in 5A992 or 4A090 instead"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "4A003: high performance digital computers", "badge": "NS, RS, CC, AT", "tone": "maybe", "summary": "Digital computers and assemblies above a set performance level.", "fields": [{"label": "Category and group", "value": "4 Computers, equipment and components"}, {"label": "Reason for control", "value": "NS column 1 or 2 by paragraph; RS for .z; CC for fingerprint computers"}, {"label": "Destinations with a mark", "value": "194 of 197 for NS column 1; 157 for NS column 2"}, {"label": "Watch for", "value": "The entry has a note that lifts the license for many computers below a stated performance"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "4A090: computers with advanced chips", "badge": "RS, AT", "tone": "no", "summary": "Computers and assemblies that contain chips at or above the 3A090 limits.", "fields": [{"label": "Category and group", "value": "4 Computers, equipment and components"}, {"label": "Reason for control", "value": "RS under 742.6(a)(6), AT column 1"}, {"label": "Destinations with a mark", "value": "Not on the chart. The entry names country groups"}, {"label": "Watch for", "value": "These rules change often. Read the entry on the day you ship"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "3A090: advanced computing chips", "badge": "RS, AT", "tone": "no", "summary": "Integrated circuits above set processing limits.", "fields": [{"label": "Category and group", "value": "3 Electronics, equipment and components"}, {"label": "Reason for control", "value": "RS under 742.6(a)(6), AT column 1"}, {"label": "Destinations with a mark", "value": "Not on the chart. The entry names country groups"}, {"label": "Watch for", "value": "These rules change often. Read the entry on the day you ship"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "3A001: controlled electronic items", "badge": "NS, RS, MT, NP, AT", "tone": "maybe", "summary": "Listed integrated circuits, microwave parts and other electronics above technical limits.", "fields": [{"label": "Category and group", "value": "3 Electronics, equipment and components"}, {"label": "Reason for control", "value": "NS column 2 for the whole entry; NS and RS column 1 for some microwave parts; MT and NP for named paragraphs"}, {"label": "Destinations with a mark", "value": "157 of 197 for NS column 2"}, {"label": "Watch for", "value": "The paragraph matters: write 3A001.a.2, not only 3A001"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "3A991: other electronic devices", "badge": "AT", "tone": "yes", "summary": "Electronic devices and components that 3A001 does not control.", "fields": [{"label": "Category and group", "value": "3 Electronics, equipment and components"}, {"label": "Reason for control", "value": "AT column 1"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Fast microprocessors have an extra license rule for military end uses and users (744.17)"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "3E001: technology to develop or make electronics", "badge": "NS, MT, NP, RS, AT", "tone": "maybe", "summary": "Development and production know-how for controlled electronics. Files and talks count.", "fields": [{"label": "Category and group", "value": "3 Electronics, technology"}, {"label": "Reason for control", "value": "NS column 1 for most items; MT, NP and RS by paragraph"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "Showing it to a foreign person in your own office can be a deemed export (734.13)"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "3A611: military electronics", "badge": "NS, RS, AT, UN", "tone": "no", "summary": "Electronics specially designed for military use that the Munitions List does not describe.", "fields": [{"label": "Category and group", "value": "3 Electronics, equipment and components, 600 series"}, {"label": "Reason for control", "value": "NS column 1, RS column 1, AT column 1, UN"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "Check USML Category XI first. The .y paragraph has lighter controls"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "5A991: other telecommunications equipment", "badge": "AT", "tone": "yes", "summary": "Telecom equipment that 5A001 does not control.", "fields": [{"label": "Category and group", "value": "5 Telecommunications and Information Security, equipment and components"}, {"label": "Reason for control", "value": "AT column 1"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Networking gear with encryption is usually reviewed under Category 5, Part 2 as well"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "6A003: controlled cameras", "badge": "NS, NP, RS, AT, UN", "tone": "maybe", "summary": "Listed cameras and components, including some thermal imaging cameras.", "fields": [{"label": "Category and group", "value": "6 Lasers and Sensors, equipment and components"}, {"label": "Reason for control", "value": "NS column 2; RS column 1 or 2 and NP column 1 for named paragraphs"}, {"label": "Destinations with a mark", "value": "157 of 197 for NS column 2; more for RS column 1"}, {"label": "Watch for", "value": "Small technical differences move a camera to 6A993"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "6A993: cameras below the 6A003 limits", "badge": "AT", "tone": "yes", "summary": "Cameras that meet Note 3 to 6A003.b.4.", "fields": [{"label": "Category and group", "value": "6 Lasers and Sensors, equipment and components"}, {"label": "Reason for control", "value": "AT column 1"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Ask the maker which note was used for the classification"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "7A994: other navigation and avionics equipment", "badge": "AT", "tone": "yes", "summary": "Navigation, airborne communication and avionic equipment not controlled in 7A003 or 7A103.", "fields": [{"label": "Category and group", "value": "7 Navigation and Avionics, equipment and components"}, {"label": "Reason for control", "value": "AT column 1"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Avionics specially designed for military aircraft belong elsewhere"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "9A991: civil aircraft, engines and parts", "badge": "AT, UN", "tone": "yes", "summary": "Aircraft and gas turbine engines not controlled elsewhere, with their parts.", "fields": [{"label": "Category and group", "value": "9 Aerospace and Propulsion, equipment and components"}, {"label": "Reason for control", "value": "AT column 1; UN for .a only"}, {"label": "Destinations with a mark", "value": "None of 197 for the Anti-Terrorism column. Cuba, Iran, North Korea, Russia and Belarus have their own rules"}, {"label": "Watch for", "value": "Parts specially designed for military aircraft belong in 9A610 or USML Category VIII"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "9A610: military aircraft and related items", "badge": "NS, RS, MT, AT, UN", "tone": "no", "summary": "Military aircraft items and parts that USML Category VIII does not describe.", "fields": [{"label": "Category and group", "value": "9 Aerospace and Propulsion, equipment and components, 600 series"}, {"label": "Reason for control", "value": "NS column 1, RS column 1, MT for named paragraphs, AT, UN"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "9A610.x is the catch-all for specially designed parts; 9A610.y has lighter controls"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "9A515: spacecraft and related items", "badge": "NS, RS, MT, AT", "tone": "no", "summary": "Spacecraft, ground equipment and parts moved from USML Category XV.", "fields": [{"label": "Category and group", "value": "9 Aerospace and Propulsion, equipment and components"}, {"label": "Reason for control", "value": "NS and RS column 1 or 2 by paragraph; MT for some"}, {"label": "Destinations with a mark", "value": "Up to 194 of 197. Some paragraphs do not use the chart"}, {"label": "Watch for", "value": "New space rules start on June 1, 2027"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "9A012: uncrewed aircraft", "badge": "NS, MT, AT", "tone": "maybe", "summary": "Listed drones and unmanned airships with related equipment.", "fields": [{"label": "Category and group", "value": "9 Aerospace and Propulsion, equipment and components"}, {"label": "Reason for control", "value": "NS column 1 except .a.1; MT for some; AT column 1"}, {"label": "Destinations with a mark", "value": "194 of 197 for NS column 1"}, {"label": "Watch for", "value": "The drone entries were revised in August 2026"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "0A606: ground vehicles for military use", "badge": "NS, RS, AT, UN", "tone": "no", "summary": "Military vehicles and parts that USML Category VII does not describe.", "fields": [{"label": "Category and group", "value": "0 Nuclear and miscellaneous, equipment and components, 600 series"}, {"label": "Reason for control", "value": "NS and RS column 1 (column 2 for .b), AT, UN"}, {"label": "Destinations with a mark", "value": "194 of 197 (all but Australia, Canada and the United Kingdom)"}, {"label": "Watch for", "value": "0A606.x covers specially designed parts; .y lists common parts"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "0A979: police helmets and shields", "badge": "CC", "tone": "maybe", "summary": "Police helmets, shields and specially designed components.", "fields": [{"label": "Category and group", "value": "0 Nuclear and miscellaneous, equipment and components"}, {"label": "Reason for control", "value": "CC column 1"}, {"label": "Destinations with a mark", "value": "159 of 197"}, {"label": "Watch for", "value": "Military helmets belong in 1A613 or USML Category X"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "1A005: body armor below military standards", "badge": "NS, UN, AT", "tone": "maybe", "summary": "Soft armor not made to military standards, and hard plates below the stated protection level.", "fields": [{"label": "Category and group", "value": "1 Materials, Chemicals, Microorganisms and Toxins, equipment and components"}, {"label": "Reason for control", "value": "NS column 2, UN, AT column 1"}, {"label": "Destinations with a mark", "value": "157 of 197"}, {"label": "Watch for", "value": "Armor made to military standards belongs in 1A613 or USML Category X"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}, {"label": "1C010: carbon, aramid and other fibers", "badge": "NS, NP, AT", "tone": "maybe", "summary": "Fibrous and filamentary materials above set strength limits.", "fields": [{"label": "Category and group", "value": "1 Materials, Chemicals, Microorganisms and Toxins, materials"}, {"label": "Reason for control", "value": "NS column 2; NP column 1 for named paragraphs; AT column 1"}, {"label": "Destinations with a mark", "value": "157 of 197 for NS column 2"}, {"label": "Watch for", "value": "The data sheet needs tensile strength and modulus to decide"}], "url": "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774", "urlLabel": "Open the Commerce Control List"}], "footnote": "This tool explains 25 common designations. It does not classify your product, and it does not know the buyer, the end use or later rule changes. Destinations are counted in the Commerce Country Chart; license exceptions and part 744 and 746 rules come on top."}
faq:
  - q: "What does ECCN stand for?"
    a: "ECCN stands for Export Control Classification Number. It is a five-character code, such as 3A001, that names an entry on the Commerce Control List. The Bureau of Industry and Security in the Commerce Department keeps that list. Freight forwarders and customers ask for the ECCN because the export filing and the license check both depend on it."
  - q: "Is EAR99 an ECCN?"
    a: "No. EAR99 is the label for items that are subject to the Export Administration Regulations but not described by any ECCN. People write it in the ECCN box on forms, which causes the confusion. Most EAR99 goods ship without a license, but not to every person, end use or destination."
  - q: "Is an ECCN the same as an HTS code or Schedule B number?"
    a: "No. HTS and Schedule B numbers sort goods for tariffs and trade statistics. An ECCN sorts them by technical ability and reason for control. One Schedule B number can cover products with different ECCNs, so you cannot convert one into the other. A shipment may need both on its paperwork."
  - q: "Who is responsible for the correct ECCN?"
    a: "The exporter, even when the number came from the manufacturer. A supplier's answer is a good start, but BIS advises checking it against the current list, because entries change. Keep the data sheet, the paragraph you relied on and the date with your export records."
  - q: "What is a CCATS number?"
    a: "CCATS stands for Commodity Classification Automated Tracking System. It is the number BIS assigns when it answers a classification request made through SNAP-R. The answer states the classification of that item only. BIS says such an answer is not a decision that the item is under the EAR rather than the ITAR."
  - q: "Does an ECCN mean that I need a license?"
    a: "Not by itself. The entry gives reasons for control, and the Commerce Country Chart shows which destinations need a license for each reason. After that come license exceptions, the end user, the end use and embargo rules. An item controlled only for anti-terrorism reasons needs no list-based license for most countries."
---

## What is an ECCN number?

**An ECCN is the address of an entry on the Commerce Control List (CCL).** The list is part of the Export Administration Regulations (EAR), 15 CFR parts 730 to 774. The Bureau of Industry and Security (BIS) in the Commerce Department runs them. The EAR cover commercial goods, dual-use goods that have civil and military uses, and the less sensitive military items.

We counted the list as published on December 29, 2026. It holds 641 entries in ten categories. Most everyday products match none of them.

To check a code, use one of these free official tools:

- the [Interactive Commerce Control List](https://www.bis.gov/regulations/ear/interactive-commerce-control-list), which searches by keyword
- the [CCL index](https://www.bis.gov/ccl-index), an alphabetical list of items with their ECCNs
- the [full list on eCFR](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774/appendix-Supplement%20No.%201%20to%20Part%20774)

This page is training material for people who meet these codes at work. It is not legal advice.

## How do you read an ECCN?

**Read it in three parts: a digit for the category, a letter for the product group, and three digits for the main reason for control.** So 3A001 is electronics, equipment, national security. A longer form such as 3A001.b.2 points to one paragraph inside the entry.

{{figure:diagram}}

| Part | Values | Entries on the list |
|---|---|---|
| **First digit: category** | 0 nuclear and miscellaneous | 62 |
| | 1 materials, chemicals, microorganisms, toxins | 136 |
| | 2 materials processing | 89 |
| | 3 electronics | 82 |
| | 4 computers | 23 |
| | 5 telecommunications and information security | 25 |
| | 6 lasers and sensors | 60 |
| | 7 navigation and avionics | 46 |
| | 8 marine | 22 |
| | 9 aerospace and propulsion | 96 |
| **Letter: group** | A equipment, assemblies, components | 199 |
| | B test, inspection and production equipment | 130 |
| | C materials | 84 |
| | D software | 116 |
| | E technology | 112 |
| **Last three digits: main reason** | 000 to 099 national security | 181 |
| | 100 to 199 missile technology | 100 |
| | 200 to 299 nuclear nonproliferation | 86 |
| | 300 to 399 chemical and biological | 16 |
| | 500 to 599 firearms, spacecraft and related | 26 |
| | 600 to 699 munitions, including former USML items | 76 |
| | 900 to 999 regional stability, crime control, anti-terrorism and others | 156 |

The number range shows only the first reason. An entry can have several, so always read its "Reason for Control" line.

## What does EAR99 mean?

**EAR99 means that the item is subject to the EAR but is not on the Commerce Control List.** Trade.gov describes the group as mostly low-technology consumer goods.

EAR99 does not mean "never needs a license". You still need to check three things:

1. **The person.** The buyer or user may be on the Entity List, the Denied Persons List or another restricted party list.
2. **The end use.** Weapons programs and some military or intelligence uses are restricted.
3. **The destination.** Embargo rules reach EAR99 goods. A license is required for almost everything sent to Cuba, for example.

EAR99 also does not mean "not controlled by anyone". An item on the U.S. Munitions List is never EAR99.

## How do I find the ECCN for my product?

**Ask the maker, classify it yourself, or ask BIS.** The maker is the fastest route, and BIS keeps a table of companies that share their classifications. Check the answer against the current list, because entries move.

If you classify it yourself, follow the order in supplement no. 4 to part 774:

1. **Check the Munitions List first.** If the item is described there, the [ITAR regulations](/study-guides/dod-security-training/itar-regulations) apply and you stop.
2. **Pick the category and group** from the item's general function.
3. **Check the 600 series and 9x515 entries.** They come before the other ECCNs. Many end in an ".x" paragraph that catches "specially designed" parts.
4. **Read the other entries in that group** and compare the technical limits with the data sheet.
5. **If nothing describes the item, it is EAR99.**

To get an official answer, send a classification request through SNAP-R, the BIS online system. Each request can hold up to six items (15 CFR 748.3).

Write down the paragraph, the data you used and the date. The EAR ask for five years of export records (15 CFR 762.6). If your office keeps signed paper copies, a fireproof box protects them from fire and water. It is ordinary storage, not a rule in the EAR.

{{product:fireproof-box}}

## ECCN, EAR99 or USML category: what is the difference?

**The three labels answer one question: which list describes the item?** Military products often have a twin on each list, so a part for a military vehicle may be ITAR, 600 series or EAR99.

| Label | List | Agency | Usual license picture |
|---|---|---|---|
| USML category, such as VIII(h) | U.S. Munitions List, 22 CFR 121 | State Department | License or exemption for almost every export |
| 600 series ECCN, such as 9A610.x | Commerce Control List | Commerce Department, BIS | License for 194 of 197 destinations, before exceptions |
| Other ECCN, such as 3A001 | Commerce Control List | Commerce Department, BIS | Depends on the reason and the country |
| EAR99 | On no list, still under the EAR | Commerce Department, BIS | Usually no license |

Export-controlled technical information in a defense contract can also be Controlled Unclassified Information. Our guide to [examples of CUI](/study-guides/dod-security-training/examples-of-cui) shows how the marking looks. A company that sells to DoD will also meet the [CAGE code](/study-guides/dod-security-training/cage-code), which identifies the company, not the item.

## Does my ECCN need an export license?

**Take the reason for control from the entry, then find your country in the Commerce Country Chart.** An X means that a license is needed unless a license exception fits. We counted the marks for the 197 destinations that have their own marks:

| Country Chart column | Destinations with an X |
|---|---|
| Chemical and biological 1 | 197 |
| National security 1, regional stability 1, missile technology 1 | 194 each |
| Crime control 1 | 159 |
| National security 2, regional stability 2 | 157 each |
| Chemical and biological 2 | 155 |
| Nuclear nonproliferation 1 | 152 |
| Crime control 3 | 142 |
| Chemical and biological 3 | 34 |
| Firearms convention 1 | 33 |
| Crime control 2 | 22 |
| Nuclear nonproliferation 2 | 9 |
| Anti-terrorism 1 and 2 | 0 |

**Example:** a 4A994 computer is controlled for anti-terrorism only. No ordinary row has an X there, so there is no list-based license. A 9A610.x aircraft part has NS 1 and RS 1, so every destination except Australia, Canada and the United Kingdom has an X.

Cuba, Iran and North Korea sit outside the count because part 746 sets their rules. Russia and Belarus have rows, but section 746.8 also requires a license for items with an ECCN, with narrow exclusions.

## Can sharing a file be an export under the EAR?

**Yes. Releasing controlled technology or source code to a foreign person in the United States is a deemed export (15 CFR 734.13).** The EAR look at the person's most recent citizenship or permanent residency. D and E entries are the ones to watch, because a screen share is enough.

If you open such files in shared spaces, a privacy filter limits what people beside you can read. It does not replace the access check.

{{product:privacy-screen}}

## What changed for ECCNs recently?

**New entries and new end-user rules arrived in 2026, and a space rule starts in June 2027.** All rows below are published rules, not proposals.

| Change | Status on January 1, 2027 |
|---|---|
| Four new ECCNs for quantum and semiconductor items (91 FR 82664) | In force since December 15, 2026 |
| Revised drone entries (91 FR 52501) | In force since August 13, 2026 |
| Limits on remote access to advanced chips through foreign data centers (91 FR 74970) | In force since November 19, 2026 |
| Combined space reform (91 FR 84322) | Published; effective June 1, 2027 |
| "Affiliates" rule for companies owned 50 percent or more by listed parties (90 FR 47201) | Suspended through January 10, 2027 (91 FR 70789). Check whether BIS extended it |

Mistakes are expensive. A willful violation can bring a fine of up to $1 million and up to 20 years in prison (50 U.S.C. 4819). The civil maximum was $374,474 per violation in the 2025 adjustment, or twice the value of the transaction if that is higher. For related topics, see the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [15 CFR part 738, Commerce Control List overview and the Country Chart](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-738)
- [15 CFR part 774, The Commerce Control List](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774), supplement no. 1 (entries) and supplement no. 4 (order of review)
- [15 CFR 734.3, Items subject to the EAR](https://www.ecfr.gov/current/title-15/section-734.3), [734.13, Export](https://www.ecfr.gov/current/title-15/section-734.13), [748.3, Classification requests](https://www.ecfr.gov/current/title-15/section-748.3) and [762.6, Period of retention](https://www.ecfr.gov/current/title-15/section-762.6)
- [15 CFR part 746, Embargoes and other special controls](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-746)
- [BIS, Classify your item](https://www.bis.gov/licensing/classify-your-item)
- [Trade.gov, ECCN and EAR99](https://www.trade.gov/eccn-and-export-administration-regulation-ear99)
- [Quantum and semiconductor controls, 91 FR 82664](https://www.federalregister.gov/documents/2026/12/15/2026-25447/implementation-of-certain-controls-on-critical-quantum-and-semiconductor-technologies)
- [Revised drone entries, 91 FR 52501](https://www.federalregister.gov/d/2026-16628) and [remote access to advanced semiconductors, 91 FR 74970](https://www.federalregister.gov/d/2026-23529)
- [Combined Space Reform, 91 FR 84322](https://www.federalregister.gov/documents/2026/12/21/2026-25903/export-administration-regulations-combined-space-reform-csr)
- [Suspension of the Affiliates rule, 91 FR 70789](https://www.federalregister.gov/documents/2026/11/09/2026-22793/extension-of-the-suspension-of-expansion-of-end-user-controls-for-affiliates-of-certain-listed)
- [50 U.S.C. 4819, Penalties](https://www.law.cornell.edu/uscode/text/50/4819) and [15 CFR 6.3, Commerce penalty amounts](https://www.ecfr.gov/current/title-15/section-6.3)

Counts of entries and Country Chart marks are our own, made by script from the eCFR text dated December 29, 2026.

Last checked: January 1, 2027.
