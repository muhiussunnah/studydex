"""Builds tools/gems/batch2.json: keyword evidence, plan and publish slot for gem pages 31-60.

Run from the repo root: python -I tools/gems/make_batch2.py [--allow-existing]
Publish times come from tools/gems/schedule.json (written by tools/gems/schedule.py).
sv/sd are Ubersuggest US figures read on December 25, 2026; serp_now is what ranked.
"""
import json, os, sys

D, I, G, F, H, O, FS = ("dod-security-training", "it-cybersecurity", "government-civics", "fema-ics-nims",
                        "health-medicine", "osha-safety", "food-safety")
P = []


def page(slug, subject, node, volume, kws, serp, angle, tool, notes, products, live, batch=()):
    P.append(dict(slug=slug, subject=subject, map_node=node, volume=volume, keywords=kws, serp_now=serp, angle=angle, tool=tool,
                  notes_to_verify=notes, products=products, hub=f"/study-guides/{subject}", links=[f"/study-guides/{x}" for x in live], _batch=list(batch)))


page("what-is-nims", F, "FEMA: NIMS definition (pillar page)", 14800,
     {"nims": "14,800 / SD 15", "nims national incident management system": "14,800 / SD 10", "national incident management system is 700": "2,900 / SD 6", "the three nims guiding principles are": "2,400 / SD 22"},
     "sna-sc.org (DA 19), coastalpub (DA 29), emacweb (DA 43), fema.gov, veoci (DA 47), a Tennessee municipal site, thelightningpress (DA 33), LinkedIn, silentbeacon (DA 39)",
     "NIMS on one page: what it is, the three guiding principles, the three components, the 14 characteristics (link, do not repeat), who must adopt it and why (HSPD-5, preparedness grants), and how NIMS differs from ICS and from the National Response Framework.",
     {"type": "decision-path", "idea": "Does my organization have to adopt NIMS, and what does that mean for me? Type of organization (state, local, tribal, federal, hospital, school, NGO, private company, volunteer) and whether it takes federal preparedness money lead to: required, expected, or voluntary, with the next three steps and the training that goes with the role."},
     "Current doctrine: NIMS Third Edition, October 2017 (check for a newer edition or a 2025-2026 refresh). HSPD-5, 44 CFR or grant conditions, NIMS Implementation Objectives (current version), the NIMS Training Program. EMI was renamed the National Disaster and Emergency Management University: check the current name and course URLs.",
     ["ics-field-guide", "weather-radio", "go-bag", "index-cards"],
     [f"{F}/which-nims-guiding-principle-supports-interoperability-among", f"{F}/which-of-the-following-correctly-describes-nims", f"{F}/how-many-nims-management-characteristics-are-there", f"{F}/which-nims-component-includes-the-incident-command-system", f"{F}/the-incident-command-system-ics-is", f"{F}/is-nims-applicable-to-all-stakeholders-with-incident-related"])

page("which-of-the-following-is-a-potential-insider-threat-indicator", D, "C insider threat: indicators", 5400,
     {"which of the following is a potential insider threat indicator": "5,400 / SD 24", "how does an insider threat harm national security": "3,600 / SD 24"},
     "Quizlet x5, Brainly x3, itarian (DA 35)",
     "The answer in each circulating version of the question (table), then the indicator families the official job aids use, what is NOT an indicator on its own, and one short section on how an insider can harm national security.",
     {"type": "lookup-finder", "idea": "Is this an indicator? 18-24 behaviors (unexplained wealth, working odd hours without need, interest in information outside the job, a new car, a vacation, a divorce, repeated security violations, removing marked documents, a complaint about pay) with verdict yes, no or only with other signs, the indicator family, and what to do. Neutral and protected activity must be clearly marked as not an indicator."},
     "Option sets across Cyber Awareness versions (2022-2026): a common correct option is 'Difficult life circumstances, such as death of spouse' or 'Unusual interest in classified information'. Official sources: DISA 2026 CAC insider threat PDF (dl.dod.cyber.mil), CDSE Insider Threat Indicators job aid, DCSA/CDSE IF141 guide, ODNI NITTF, CISA. Mental health treatment alone is not an indicator and is not reportable by itself: check SEAD 3 and SEAD 4. Do not repeat the page on how programs work: link to it.",
     ["privacy-screen", "webcam-cover", "security-plus-book", "index-cards"],
     [f"{D}/how-do-insider-threat-programs-defend-against-insider-threats", f"{G}/which-of-the-following-information-must-be-reported", f"{D}/foreign-intelligence-entity-threats", f"{D}/cyber-awareness-challenge"])

page("joint-travel-regulations", D, "E travel: Joint Travel Regulations", 12100,
     {"joint travel regulations": "12,100 / SD 19"},
     "travel.dod.mil sub-pages x5, a consulting blog (DA 37), army.mil x2, a course seller, a DFAS PDF: official chapters but no plain explainer in the top 10",
     "What the JTR is, who it covers, how its chapters are laid out, how to find the paragraph you need in two minutes, and the ten rules travelers ask about most, each with its paragraph number.",
     {"type": "lookup-finder", "idea": "Where is it in the JTR? 20-25 traveler questions (lodging over per diem, rental car, own car mileage, first and last day meals, laundry, baggage fees, leave with TDY, spouse travel, PCS dislocation allowance, tolls, tips, receipts, cancelled trip) with the short rule, chapter and paragraph, and what to do next."},
     "Use the current JTR on travel.dod.mil (it is revised monthly: name the edition you read). Per diem 75% first and last day, receipts for lodging and any expense of $75 or more, POV mileage rate for 2026 and for 2027 (GSA/IRS publish in December or January: state which year, or tell the reader where to look). Legal basis 37 U.S.C. chapter 8. Do not repeat the travel card page: link to it. No alcohol examples.",
     ["rfid-sleeves", "go-bag", "highlighters", "index-cards"],
     [f"{D}/which-item-is-a-benefit-of-using-the-travel-card", f"{G}/which-statement-is-not-true-about-receipts", f"{D}/individual-antiterrorism-plan"])

page("ghs-pictograms", O, "Outer: HazCom, GHS pictograms", 18100,
     {"ghs pictograms": "18,100 / SD 19"},
     "schc.org (DA 35), a stock photo page, m3vsoftware (DA 22), chemradar (DA 27), cgk-group (DA 22), safetydecals (DA 21), university PDFs",
     "All nine pictograms: name, what it means, the hazard classes behind each, a common product that carries it, and the ones people mix up (flame vs flame over circle, skull vs exclamation mark vs health hazard).",
     {"type": "quiz-set", "idea": "Which pictogram goes on the label? 10-12 real-world chemicals or hazard statements; pick the pictogram; each answer names the hazard class and the rule that decides it (including the precedence rule that drops the exclamation mark when the skull is shown)."},
     "29 CFR 1910.1200 Appendix C (as amended in the May 2024 final rule, aligned with GHS Rev. 7): check compliance dates and any extension published in 2025-2026. Eight pictograms are mandatory in OSHA labels; the environment one is not required by OSHA. Precedence rules C.2.3. Black symbol in a red square set on a point. Diagram idea: grid of the nine symbols drawn as simple original icons with their names. Describe symbols accurately.",
     ["safety-glasses", "ear-plugs", "hi-vis-vest", "index-cards"],
     [f"{O}/when-reading-a-chemical-label-what-two-kinds-of-hazards", f"{O}/the-purpose-of-a-hazcom-program-is-to-ensure-that", f"{O}/which-of-the-following-statements-are-true-regarding-sdss-and-labels", f"{O}/automotive-batteries-are-an-example-of-which-hazard-class", f"{O}/why-must-you-be-cautious-of-chemical-exposure-in-the-workplace"])

page("what-is-pii", I, "C cyber awareness: PII definition", 33100,
     {"personally identifiable information": "33,100 / SD 23", "personally identifiable information pii": "5,400 / SD 7", "what is personally identifiable information": "4,400 / SD 17"},
     "for 'what is': vendor glossaries only: osano (DA 50), datagrail (DA 43), tonic (DA 38), paubox (DA 48), uniconsent (DA 24), a college help page, one hhs.gov answer",
     "The federal definition (OMB Circular A-130), linked vs linkable, sensitive vs non-sensitive, PII vs PHI vs CUI, how to send and store it, and what to do in the first hour after a breach. Written for federal and DoD staff, which no ranking page is.",
     {"type": "lookup-finder", "idea": "Is it PII? 22-25 data elements (full name, work email, SSN, last four of SSN, DoD ID number, home address, birth date alone, IP address, license plate, fingerprint, job title, rank and unit, employee roster, ZIP code, vehicle model) with yes, no or depends, sensitive or not, and how to handle it."},
     "OMB Circular A-130 definition; NIST SP 800-122 (check if revised); DHS Handbook for Safeguarding Sensitive PII; DoD 5400.11-R and DoDI 5400.11 (check current), DoDI 1000.30 on SSN use; OMB M-17-12 breach reporting. DoD ID number handling. The existing page answers 'which is NOT an example of PII': link to it and do not repeat its option table.",
     ["privacy-screen", "cross-cut-shredder", "rfid-sleeves", "fireproof-box"],
     [f"{I}/which-of-the-following-is-not-an-example-of-pii", f"{I}/what-type-of-information-does-this-personnel-roster-represent", f"{I}/which-of-the-following-is-responsible-for-most-of-the-recent-pii", f"{I}/which-action-requires-an-organization-to-carry-out-a-privacy-impact", f"{D}/information-may-be-cui-in-accordance-with"])

page("what-is-derivative-classification", D, "B classified: derivative classification definition", 4400,
     {"derivative classification is": "4,400 / SD 25", "which statements concerning derivative classification is true": "1,600 / SD 21"},
     "Quizlet x3, answers.com x2, Brainly, quizzma (DA 30), Scribd, a spam page (DA 27), CliffsNotes",
     "The course answer (incorporating, paraphrasing, restating or generating in a new form information that is already classified), what it is not (photocopying, original classification), who may do it, training every two years, and the marking duties. The existing page covers the steps question: link to it.",
     {"type": "decision-path", "idea": "Original, derivative or neither? You are making a document: is the information already classified, are you copying it exactly, extracting, summarizing, combining, or is there no source or guide? Leads to derivative, original (send to an OCA), plain reproduction, or stop and ask, with the marking steps and the rule."},
     "E.O. 13526 sec. 2.1 and 6.1(o); 32 CFR 2001.22; DoDM 5200.01 Vol. 1 and 2 (check reissue); two-year training rule and suspension of authority. Find both question versions ('Derivative classification is:' and 'Which statements concerning derivative classification is true') and show their options in a table.",
     ["highlighters", "security-plus-book", "fireproof-box", "index-cards"],
     [f"{D}/steps-in-derivative-classification", f"{D}/what-is-a-security-classification-guide", f"{G}/your-new-material-may-aggregate-or-bring-together", f"{G}/administrative-civil-or-criminal-sanctions-may-be-imposed"])

page("which-of-the-following-are-included-in-the-opsec-cycle", D, "D OPSEC: the cycle", 3600,
     {"which of the following are included in the opsec cycle": "3,600 / SD 22", "opsec cycle": "1,900 / SD 23", "the purpose of opsec in the workplace is to": "1,600 / SD 24", "which is not an example of an opsec countermeasure": "1,000 / SD 24"},
     "Quizlet x4, Brainly x5, gauthmath (DA 42): no explainer in the top 10",
     "The answer first (all of the listed steps, with the five or six names each course uses), a table comparing how CDSE, the services and NSPM-28 name the steps, and short answers to the sister questions: purpose in the workplace, countermeasure examples, who to contact.",
     {"type": "quiz-set", "idea": "Which step is this? 10-12 work situations (listing what an adversary wants, noticing a travel booking pattern, rating the chance of exploitation, changing the delivery schedule, checking whether it worked); pick the step; the why names the source."},
     "NSPM-28 (January 2021), NIST/NCSC OPSEC guidance, DoDD 5205.02E (check reissue), Joint Publication 3-13.3 (check status), CDSE GS130. The OPSEC pillar page covers CALI and the five steps in depth: do not repeat it, link to it.",
     ["privacy-screen", "webcam-cover", "cross-cut-shredder", "index-cards"],
     [f"{D}/what-is-opsec", f"{D}/individual-antiterrorism-plan", f"{D}/foreign-intelligence-entity-threats"])

page("cross-contamination", FS, "Outer: food handler, contamination vs cross-contamination", 14800,
     {"contamination and cross contamination": "14,800 / SD 14", "explain cross contamination": "6,600 / SD 12"},
     "araven (DA 40), foodsafepal (DA 26), nnph (DA 6), gmp-journal (DA 18), LinkedIn, dictionary pages",
     "The difference in one line, the three routes (food to food, equipment to food, people to food), cross-contact with allergens as a separate thing, the storage order in the fridge, and how to stop it at each step.",
     {"type": "checklist-sorter", "idea": "Contamination, cross-contamination or cross-contact? 12-16 kitchen situations sort into direct contamination, cross-contamination, allergen cross-contact, or safe, with why and the fix."},
     "FDA Food Code: other pages on this site cite the 2026 edition, so confirm which edition is current and use it. Sections 3-302.11, 3-304.11, 3-301.11, 4-601.11. Shelf order by cooking temperature. Do not use pork, ham or bacon as examples, and no wine or beer: use chicken, beef, fish, eggs, dairy and plant foods.",
     ["fridge-thermometer", "cube-timer", "index-cards"],
     [f"{FS}/contamination-of-food-items-by-other-living-organisms-is-known-as", f"{FS}/which-of-the-following-contaminants-is-a-physical-contaminant", f"{FS}/what-is-the-correct-order-of-steps-for-cleaning-and-sanitizing", f"{FS}/a-food-handler-must-wear-single-use-gloves-when", f"{FS}/what-is-tcs-food"])

page("security-clearance-levels", D, "B2 personnel security: clearance levels", 6600,
     {"secret clearance levels": "6,600 / SD 27", "secret clearance requirements": "2,400 / SD 14", "public trust clearance": "6,600 / SD 40 (cover only as a section)"},
     "a Tulane blog post, usfcr blog x2 (DA 48), fedcas PDF from 2012 (DA 23), Quora, a CRS report, insightglobal (DA 50), texassecurityguardunion (DA 5)",
     "Confidential, Secret, Top Secret, then the things people wrongly call levels (SCI, SAP, polygraph, Public Trust, DOE Q and L), what each lets you see, the investigation tier behind it, and what Secret requires.",
     {"type": "lookup-finder", "idea": "What does this job ad mean? 16-20 phrases from job ads (Active Secret, TS/SCI with CI poly, Interim Secret, Public Trust, Clearable, Q clearance, Yankee White, ability to obtain, Full scope poly, NACLC, Tier 5) with what it means, the investigation tier, and whether you can apply without one."},
     "E.O. 13526 damage definitions, SEAD 4, Federal Investigative Standards tiers 1-5 and the Trusted Workforce 2.0 move to three tiers (check where the rollout stands in late 2026), 10 CFR 710 / DOE O 472.2 for Q and L. Do not repeat how to get one or how long it lasts: link to those pages.",
     ["fireproof-box", "security-plus-book", "cac-reader", "index-cards"],
     [f"{D}/how-to-get-a-security-clearance", f"{D}/how-long-does-a-security-clearance-last", f"{D}/sf-86", f"{G}/the-tier-3-investigation-is-designated-for-the-following-positions", f"{D}/what-is-a-scif"])

page("sf-50", G, "E federal employment records: SF 50", 9900,
     {"sf 50": "9,900 / SD 33", "sf 50 form": "3,600 / SD 15", "sf 50 notification of personnel action": "1,900 / SD 7"},
     "a Facebook group, Reddit x3, a Washington state example PDF, federalpensionadvisors (DA 32), fedsupport (DA 32), signnow, govloop, pdfliner (DA 37)",
     "What the Notification of Personnel Action is, how to read the blocks that matter (tenure, veterans preference, position occupied, service computation date, FLSA, step), how to get a copy as a current or former employee, and which one a USAJOBS announcement wants.",
     {"type": "lookup-finder", "idea": "Read my SF 50: 20-25 blocks and codes (block 5 nature of action codes such as 100, 101, 500, 702, 893, 352; block 24 tenure 0-3; block 34 position occupied 1-4; block 31 service computation date; block 23 veterans preference codes) with the plain meaning and why it matters."},
     "OPM Guide to Processing Personnel Actions (chapter 4 and the nature-of-action tables), OPM eOPF pages, National Archives NPRC page for former employees (SF 180 is not the federal civilian route: check). The form itself on opm.gov. Say what changes when agencies move to a new HR system only if a source confirms it. Never show a real person's form.",
     ["fireproof-box", "cross-cut-shredder", "highlighters", "index-cards"],
     [f"{D}/sf-86", f"{D}/how-to-get-a-security-clearance", f"{G}/the-tier-3-investigation-is-designated-for-the-following-positions"],
     ["what-is-pii"])

page("examples-of-cui", D, "A CUI: categories and examples", 1900,
     {"examples of cui include": "1,900 / SD 24 with two variants at 1,000 / SD 19 and 880 / SD 17"},
     "Quizlet, epa.gov FAQ, secureframe, Brainly, cdse.edu toolkit, knoxsystems (DA 29), transtutors, an ISOO class PDF, complianceforge (DA 32)",
     "The course answer, then 30 real examples sorted by registry group with the category name and marking, plus the look-alikes that are not CUI (classified, public, contractor-owned).",
     {"type": "lookup-finder", "idea": "Which CUI category is it? 22-25 everyday documents (technical drawing, export-controlled spec, tax return, medical record, building floor plan, investigation file, source selection notes, pre-decisional budget, SSN roster) with the registry category, its abbreviation, Basic or Specified, and the authority."},
     "NARA CUI Registry category list and category pages (archives.gov/cui), DoD CUI Registry (dodcui.mil). Copy abbreviations exactly (PRVCY, CTI, EXPT, PROCURE, PROPIN...). Check whether the registry changed in 2026. Find the exact select-all option set of the CUI course question. Do not repeat the legal-basis page: link to it.",
     ["cross-cut-shredder", "fireproof-box", "privacy-screen", "highlighters"],
     [f"{D}/information-may-be-cui-in-accordance-with", f"{D}/cui-basic-vs-cui-specified", f"{D}/correct-banner-marking-for-unclassified-documents-with-cui", f"{D}/who-is-responsible-for-protecting-cui", f"{I}/what-type-of-information-does-this-personnel-roster-represent"],
     ["what-is-pii"])

page("tccc", D, "D: first aid and TCCC (outer bridge)", 8100,
     {"tccc": "8,100 / SD 24", "tccc card": "1,000 / SD 17", "march tccc": "590 / SD 12"},
     "a 2017 quick reference PDF, a Facebook video, a Ukrainian shop (DA 30), dhaj7-cepo (DA 25), onetonline, a 2010s MARADMIN, PubMed, course sellers (DA 10-23)",
     "What Tactical Combat Casualty Care is, the three phases of care, the MARCH order, the four training tiers (who needs which), and the DD 1380 card, with the current guideline date.",
     {"type": "decision-path", "idea": "Which TCCC tier do I need? Role (all service members, combat lifesaver, corpsman or medic, provider, civilian or law enforcement) leads to tier 1-4 or the civilian equivalent (TECC, Stop the Bleed), with what it covers, how long it takes and where the official course lives."},
     "CoTCCC guidelines: find the latest dated version on deployedmedicine.com or the JTS site. DoDI 1322.24 (check current) sets the tiers and frequency. DD Form 1380. Awareness only: say the page does not replace hands-on training, and give no drug doses.",
     ["tourniquet", "first-aid-kit", "cpr-face-shield", "index-cards"],
     [f"{D}/9-line-medevac", "first-aid-cpr/life-threatening-bleeding-is-characterized-by-which-of-the-following", f"{D}/sere-training"])

page("dbids", D, "D physical security: base access and DBIDS", 8100,
     {"dbids": "8,100 / SD 24", "dbids card": "2,400 / SD 24"},
     "Facebook x4, a 2010s base news item, a Civil Air Patrol forum, a Quizlet guide, reginfo.gov PDF: no explainer in the top 10",
     "What the Defense Biometric Identification System is, who needs a DBIDS card or pass and who can use another credential, how to pre-enroll, what to bring, how long it lasts, and why someone is denied.",
     {"type": "decision-path", "idea": "How do I get on base? Who you are (CAC holder, retiree or dependent ID, veteran with VHIC, contractor, one-time visitor, commercial driver) and what ID you hold (REAL ID, passport) lead to: use your card, register it at the visitor center, pre-enroll for a pass, or need a sponsor, with what to bring."},
     "dbids.dmdc.mil and dbids-global.dmdc.mil pages, DoDM 5200.08 Vol. 3 (check current), Purple Heart and Disabled Veterans Equal Access Act of 2018, REAL ID enforcement at federal facilities from May 7, 2025. Rules vary by installation: say so. Public information only: nothing about how to get around a check.",
     ["rfid-sleeves", "cac-reader", "fireproof-box"],
     [f"{D}/common-access-card", f"{I}/which-physical-security-countermeasures-are-designed-to-prevent", f"{D}/how-to-get-a-security-clearance"])

page("what-is-foia", G, "E records and transparency: FOIA", 8100,
     {"foia meaning": "8,100 / SD 22", "all of the following can submit a foia request except": "880 / SD 20"},
     "a small agency guide, an Illinois city FAQ (DA 37), a law library guide, a 1990s user guide, a campus library guide, Illinois legal aid, Facebook",
     "What FOIA means, who can ask (almost anyone) and who cannot, the nine exemptions in plain words, the 20-working-day clock, fees, and what FOIA training expects federal staff to do. Includes the course question on who can submit.",
     {"type": "fill-builder", "idea": "Write your FOIA request: agency component, records wanted, date range, format, fee category and fee limit, expedited processing reason, contact details left as a blank to fill in later; output is a ready letter. Tell the reader not to type personal data they do not need."},
     "5 U.S.C. 552 (including who is excluded: foreign governments asking intelligence agencies, fugitives in case law), FOIA Improvement Act of 2016, foia.gov, DOJ OIP guidance, 32 CFR 286 for DoD, fee categories, appeal period of at least 90 days, OGIS mediation. How FOIA meets CUI: a CUI mark alone is not an exemption (32 CFR 2002.44).",
     ["highlighters", "pocket-constitution", "fireproof-box", "index-cards"],
     [f"{D}/who-can-decontrol-cui", f"{D}/information-may-be-cui-in-accordance-with", f"{G}/which-of-the-materials-listed-are-subject-to-prepublication-review"],
     ["what-is-pii", "examples-of-cui"])

page("protected-health-information", H, "Outer: HIPAA, PHI definition", 6600,
     {"protected health information": "6,600 / SD 23", "protected health information under hipaa": "1,600 / SD 8"},
     "saviynt (DA 44), accountablehq x2 (DA 37), hhs.gov access FAQ, a university glossary, hipaauniversity (DA 17), medstack (DA 36), foxgrp (DA 27)",
     "What makes health information PHI (created or held by a covered entity or business associate, and identifiable), the 18 identifiers, what is not PHI (employment records, education records, de-identified data, your own fitness app), and PHI vs ePHI vs PII.",
     {"type": "lookup-finder", "idea": "Is it PHI? 20-25 items (appointment reminder, lab result with name, patient list without diagnosis, step count in a watch app, sick note in an HR file, school nurse record, X-ray without name, claim number, photo of a wound with a tattoo, record of someone dead 60 years) with verdict, the deciding rule and how to handle it."},
     "45 CFR 160.103 (PHI, individually identifiable health information), 164.514(a)-(b) (de-identification, 18 identifiers), 164.502(f) (50 years after death). HHS OCR guidance. Reproductive health rule was vacated in June 2025: mention only if relevant. Study material, not legal advice.",
     ["privacy-screen", "cross-cut-shredder", "webcam-cover", "fireproof-box"],
     [f"{H}/hipaa-violation-examples", f"{H}/the-hipaa-privacy-rule-applies-to-which-of-the-following", f"{H}/the-hipaa-security-rule-applies-to-which-of-the-following", f"{H}/hipaa-training-for-medical-couriers"],
     ["what-is-pii"])

page("at-the-time-of-creation-of-cui-material", D, "A CUI: creator duties", 1600,
     {"at the time of creation of cui material": "1,600 / SD 18", "at the time of creation of cui": "1,000 / SD 17"},
     "cybersheath (DA 31), Quizlet x3, summit7 (DA 38), petronella (DA 38), askfilo, bighow (DA 29)",
     "The answer (the authorized holder determines category, markings and dissemination instructions at creation), the option set, and a first-ten-minutes routine for a new document. The existing page answers who applies the markings: link to it, do not repeat it.",
     {"type": "fill-builder", "idea": "Build the designation indicator block: controlled by (office placeholder), CUI category, limited dissemination control or distribution statement, point of contact placeholder; output is the four-line block plus the banner line. Warn the reader to use office placeholders and to type no real CUI."},
     "DoDI 5200.48 para 3.4 and 3.6, DoD CUI marking aid, 32 CFR 2002.20. A Marking Builder already exists on cui-basic-vs-cui-specified: read it first. If this tool would duplicate it, use a different type, for example a checklist-sorter 'what must be decided at creation, what can wait, what is not your call'.",
     ["highlighters", "privacy-screen", "fireproof-box", "cross-cut-shredder"],
     [f"{G}/who-is-responsible-for-applying-cui-markings-and-dissemination", f"{D}/correct-banner-marking-for-unclassified-documents-with-cui", f"{D}/cui-basic-vs-cui-specified", f"{D}/who-can-decontrol-cui"],
     ["examples-of-cui"])

page("fema-is-100", F, "FEMA: IS-100 course page", 8100,
     {"incident command 100": "8,100 / SD 16", "fema is 100": "5,400 / SD 26"},
     "a Civil Air Patrol squadron page, a ski patrol help article, Quizlet, Reddit, old IS-100 versions on hsdl.org, bigpowderhornskipatrol (DA 1), a YouTube playlist",
     "What IS-100.c covers lesson by lesson, how to register (FEMA SID), how the final works, how to get the certificate again, what comes next (200, 700, 800, 300, 400) and who needs which. No answer key.",
     {"type": "decision-path", "idea": "Which FEMA course do I need next? Role (field responder, first-line supervisor, command staff, EOC staff, hospital, school, elected official, volunteer) and what you already hold lead to the exact course list with delivery (online or classroom)."},
     "training.fema.gov (check the current host after the move to the National Disaster and Emergency Management University), IS-100.C page, NIMS Training Program (2020 or later). Passing score 75 percent and retake rule: verify. Check course availability notes for 2026. Do not publish or link to exam answers.",
     ["ics-field-guide", "index-cards", "highlighters", "cube-timer"],
     [f"{F}/the-incident-command-system-ics-is", f"{F}/how-many-nims-management-characteristics-are-there", f"{F}/which-nims-component-includes-the-incident-command-system", f"{F}/which-statement-best-describes-ics-form-201", f"{F}/which-statement-below-correctly-describes-how-to-manage-span"],
     ["what-is-nims"])

page("leave-and-earnings-statement", D, "E military pay: reading the LES", 9900,
     {"leave and earnings statement": "9,900 / SD 25"},
     "the myPay login page, military.com, Facebook x2, enactmi training PDF (DA 39), a 2019 sample PDF, dfas.mil home page: one real explainer",
     "How to read an LES line by line, military and civilian versions side by side, what to check every month, and what to do when a line is wrong.",
     {"type": "lookup-finder", "idea": "What does this line mean? 22-25 LES entries (PEBD, ETS, BAS, BAH, FICA, SGLI, TSP, BF BAL, ERND, USED, ETS BAL, USE/LOSE, DIEMS, AFRH, allotment, debt, mid-month pay, retro, SCD leave, T&A) with the plain meaning, what is normal, and who fixes it."},
     "DFAS 'Understanding your military LES' and civilian LES pages (current versions), DoD FMR Vol. 7A, special leave accrual rule (60-day cap and the 2023 change to 120 days: verify), TSP Roth line. Use invented, labeled sample figures only. Never tell the reader to type pay data anywhere.",
     ["cac-reader", "fireproof-box", "cross-cut-shredder", "highlighters"],
     [f"{D}/common-access-card", f"{D}/which-item-is-a-benefit-of-using-the-travel-card"],
     ["sf-50", "joint-travel-regulations", "what-is-pii"])

page("haccp-plan", FS, "Outer: food safety, HACCP plan", 3600,
     {"haccp plan": "3,600 / SD 12", "haccp meaning": "6,600 / SD 17", "what haccp": "5,400 / SD 11", "haccp plan restaurant": "2,900 / SD 14"},
     "a state PDF, tdipacksys (DA 33), bidbionic (DA 5), leafeapp (DA 8), tcisys (DA 29), precongroup (DA 11)",
     "What HACCP means, the seven principles in order, who legally needs a written plan (juice, seafood, meat and poultry plants, and retail processes that need a variance), and a worked example for one dish.",
     {"type": "fill-builder", "idea": "Draft one row of a HACCP plan: process step, hazard, control measure, critical limit, how it is monitored, who, how often, corrective action, verification, record; output is a clean plan row to copy, with common critical limits offered as options and the source named."},
     "FDA HACCP Principles and Application Guidelines, 21 CFR 120 (juice) and 123 (seafood), 9 CFR 417 (USDA), Food Code 3-502.11, 3-502.12 and 8-201.13-14 (use the current edition). FSMA preventive controls are not the same thing: explain in two lines. Use a chicken, beef, fish or plant dish. No pork, ham, bacon, wine or beer.",
     ["fridge-thermometer", "cube-timer", "highlighters", "index-cards"],
     [f"{FS}/what-is-tcs-food", f"{FS}/what-is-one-effective-way-to-calibrate-a-thermometer", f"{FS}/the-first-step-in-cooling-a-large-roast", f"{FS}/a-person-in-charge-pic-must-be-an"],
     ["cross-contamination"])

page("fpcon-levels", D, "D antiterrorism: FPCON levels", 5400,
     {"force protection level": "5,400 / SD 24", "fpcon levels": "5,400 / SD 31", "force protection condition charlie": "2,900 / SD 29"},
     "a base fact sheet, a dvidshub news item, Facebook x2, garrison pages, veteran.com: no page explains levels, who sets them and what changes for a visitor",
     "The five conditions in order (Normal, Alpha, Bravo, Charlie, Delta), what each means, who sets them, what changes at the gate, and how FPCON differs from HPCON, INFOCON/CPCON and the DHS NTAS.",
     {"type": "lookup-finder", "idea": "What changes for me? Pick level and situation (visitor, resident, commuter, school pickup, delivery driver, event organizer) as 15-20 combined options; get what to expect, what to bring and where to check. Only what installations publish themselves."},
     "Use ONLY public sources: base public affairs pages, DVIDS, DoDI O-2000.16 is controlled, so do not quote or describe its measures. JP 3-26 or the DoD Dictionary for the definitions. Check the current national FPCON statements in 2026 and date them, or leave them out. AT Level 1 course asks which level fits which threat: cover it.",
     ["weather-radio", "go-bag", "rfid-sleeves"],
     [f"{D}/individual-antiterrorism-plan", f"{D}/what-is-opsec", f"{I}/which-physical-security-countermeasures-are-designed-to-prevent"],
     ["dbids"])

page("what-is-the-purpose-of-the-isoo-cui-registry", D, "A CUI: the registry", 1600,
     {"what is the purpose of isoo cui registry": "1,600 / SD 23", "purpose of isoo cui registry": "1,000 / SD 19", "isoo cui registry": "1,000 / SD 29"},
     "Quizlet x2, riskprofs (DA 44), rsisecurity (DA 37), archives.gov, LinkedIn, askfilo, Quora",
     "The answer (the government-wide online repository for CUI policy, categories, markings and controls), what you can look up in it, how to read one category page, and how the DoD CUI Registry differs from the ISOO one.",
     {"type": "lookup-finder", "idea": "Where do I look? 14-18 CUI questions (is my topic a category, what marking, which law, who may receive it, is it Specified, DoD-only category, training, how to report misuse, limited dissemination control meaning) with which registry or document answers it, the page to open and what to read there."},
     "archives.gov/cui registry pages, 32 CFR 2002.10, dodcui.mil. Check whether ISOO, the registry address or the CUI executive agent changed in 2025-2026. Find the option set of the DoD CUI training question.",
     ["privacy-screen", "highlighters", "fireproof-box", "index-cards"],
     [f"{D}/what-dod-instruction-implements-the-dod-cui-program", f"{D}/cui-basic-vs-cui-specified", f"{D}/information-may-be-cui-in-accordance-with"],
     ["examples-of-cui", "at-the-time-of-creation-of-cui-material"])

page("ucmj-article-92", D, "Outer: military justice, Article 92", 3600,
     {"ucmj article 92": "3,600 / SD 21", "ucmj articles": "2,900 / SD 17", "ucmj article 91": "1,300 / SD 17"},
     "a 2019 UCMJ PDF, medium.com x2, govinfo, themilitarydefenselawyer (DA 15), Reddit, militarydefense (DA 30), an essay site, servicememberscivilreliefact.com (DA 35)",
     "Failure to obey an order or regulation: the three offenses inside Article 92, the elements of each, maximum punishments in a table, what makes an order lawful, and how it links to mandatory training and security rules (why handling CUI or classified wrongly can be charged here).",
     {"type": "decision-path", "idea": "Which offense would this be? General order or regulation, other lawful order you knew about, order from a superior officer (Article 90) or NCO (Article 91), or dereliction of duty (willful, negligent) lead to the article, the elements to prove and the maximum. Educational, not legal advice."},
     "10 U.S.C. 892, Manual for Courts-Martial 2024 edition or newer (Part IV, para 18), the sentencing parameters that apply to offenses after December 27, 2023. Send readers to the free defense counsel (TDS, ADC, DSO). No advice on a personal case.",
     ["index-cards", "highlighters", "pocket-constitution"],
     [f"{D}/11-general-orders", f"{I}/how-is-a-security-infraction-different-from-a-security-violation", f"{G}/administrative-civil-or-criminal-sanctions-may-be-imposed", f"{G}/authority-to-upgrade-a-discharge-is-approved-by-what-authority"])

page("what-are-bloodborne-pathogens", O, "Outer: bloodborne pathogens definition", 8100,
     {"what are bloodborne pathogens": "8,100 / SD 17", "ppe for bloodborne pathogens": "3,600 / SD 6"},
     "a university page, PubMed, a hospital PDF, esafety (DA 36), a UK course seller (DA 32), a school district page",
     "What they are (HBV, HCV, HIV and others), how they spread at work and how they do not, who is covered by OSHA's standard, the PPE by task, and the first steps after an exposure with the time windows.",
     {"type": "lookup-finder", "idea": "What PPE for this task? 16-20 tasks (drawing blood, cleaning a blood spill, first aid at a workplace, handling laundry, tattooing, dental work, picking up a needle, emptying trash, CPR) with gloves, eye and face protection, gown, what not to do, and the paragraph."},
     "29 CFR 1910.1030 (definitions, (d)(3) PPE, (f) post-exposure), CDC guidance for HBV, HCV and HIV exposure (PEP as soon as possible, within 72 hours), NIOSH. The existing page answers whether blood is the only fluid: link to it. Training annually. Not medical advice: tell the reader to get care right away.",
     ["safety-glasses", "first-aid-kit", "cpr-face-shield", "bls-manual"],
     [f"{O}/is-blood-the-only-fluid-that-carries-pathogens", f"{O}/who-is-responsible-for-training-workers-on-the-use-of-ppe", f"{O}/osha-300-log", f"{FS}/when-cleaning-up-blood-use-cloth-towels-instead-of-paper-towels"])

page("sf-312", D, "B classified: nondisclosure agreement", 3600,
     {"sf 312": "3,600 / SD 23"},
     "PDFs of the form (fas.org, navsea, a contractor, a state guard), Reddit, aloha-isac (DA 12), Scribd, one clearancejobs article: no page explains it",
     "What the Classified Information Nondisclosure Agreement is, when you sign it, who witnesses and accepts it, what you promise and for how long, what the debriefing block does, and what it does not take away (whistleblower rights).",
     {"type": "lookup-finder", "idea": "What did I agree to? 14-18 situations (left the job, writing a book, information already in the press, talking to Congress, reporting waste, refused to sign, lost the copy, new employer, change of name, retired 10 years ago) with what the SF 312 says, the paragraph and what to do."},
     "SF 312 (Rev. 7-2013 or newer: check gsa.gov), 32 CFR 2001.80, 32 CFR 117.7 or 117.8 for contractors, retention of 50 years, digital signatures, the Whistleblower Protection Enhancement Act language. Prepublication review page exists: link to it. Not legal advice.",
     ["fireproof-box", "highlighters", "index-cards"],
     [f"{G}/which-of-the-materials-listed-are-subject-to-prepublication-review", f"{D}/how-to-get-a-security-clearance", f"{G}/administrative-civil-or-criminal-sanctions-may-be-imposed", f"{D}/classified-information-can-be-safeguarded-by-using"],
     ["security-clearance-levels"])

page("army-values", D, "Outer: military recruit knowledge, Army Values", 8100,
     {"army values": "8,100 / SD 26"},
     "a VFW post page (DA 8), odu.edu ROTC, Facebook x2, Quora, a British Army PDF, Scribd, sandboxx (DA 57), X: goarmy/army.mil page is not in the top 10",
     "The seven Army Values (LDRSHIP) with the official one-line meaning and a duty example of each, how they sit beside the Soldier's Creed, Warrior Ethos and the oath, and the core values of the other services in one table.",
     {"type": "quiz-set", "idea": "Which value is it? 12 board-style situations; pick the value; the why gives the phrase in the official definition that decides it (duty vs selfless service, honor vs integrity are the hard pairs)."},
     "army.mil values page, ADP 6-22 (check the current edition), and the official pages for the Navy, Marine Corps, Air Force, Space Force and Coast Guard. US government text may be quoted. Check for 2025-2026 changes to Army doctrine or the values wording.",
     ["index-cards", "highlighters", "cube-timer", "desk-lamp"],
     [f"{D}/11-general-orders", f"{F}/which-of-the-following-demonstrates-a-leader-s-commitment-to-duty", f"{D}/sere-training"],
     ["ucmj-article-92"])

page("exposure-control-plan", O, "Outer: bloodborne pathogens exposure control plan", 2400,
     {"exposure control plan for bloodborne pathogens": "2,400 / SD 16", "blood borne pathogen exposure control plan": "2,400 / SD 6"},
     "sample PDFs from schools and counties, medsafe (DA 26), compliancetrainingpartners (DA 26)",
     "What the plan must contain, who needs one, the yearly review and what must be documented in it, the parts employers forget (input from non-managerial staff, safer devices), and a sample outline.",
     {"type": "fill-builder", "idea": "Draft your exposure control plan outline: workplace type, job titles with exposure, tasks, PPE supplied, hepatitis B vaccination contact, sharps devices considered, post-exposure contact, training month, review date; output is a sectioned plan outline with the paragraph number beside each part. Role names and placeholders only, no personal data."},
     "29 CFR 1910.1030(c)(1)-(2), (f), (g), (h) and the sharps injury log; OSHA publication 3186 (model plans) and directive CPL 02-02-069 (check current). Annual review and update. State-plan states may add rules.",
     ["first-aid-kit", "safety-glasses", "cpr-face-shield", "highlighters"],
     [f"{O}/what-is-an-emergency-action-plan", f"{O}/is-blood-the-only-fluid-that-carries-pathogens", f"{O}/osha-300-log"],
     ["what-are-bloodborne-pathogens"])

page("dd-form-2875", D, "C cyber: system access request (SAAR)", 2400,
     {"dd form 2875": "2,400 / SD 25", "dd 2875 form": "2,900 / SD 29"},
     "agency PDFs for single systems (DLA, AFSAC, USTRANSCOM, Navy), a YouTube video, pdffiller, pdfguru, Scribd: no general explainer",
     "What the System Authorization Access Request is, who fills in which block (user, supervisor, information owner, ISSO, security manager), the order of signatures, the training date that must be on it, and why requests come back.",
     {"type": "lookup-finder", "idea": "Who fills in this block? 18-24 blocks of the current form with who completes it, what goes in, and the mistake that gets it returned."},
     "Find the current edition of DD Form 2875 on esd.whs.mil (MAY 2022 is believed current: check) and its own instructions page; block numbers changed between the 2009 and 2022 editions, so say which edition you describe. DoDI 8500.01, DoDM 8140.03 for privileged users. Annual Cyber Awareness completion date.",
     ["cac-reader", "privacy-screen", "yubikey", "security-plus-book"],
     [f"{D}/cyber-awareness-challenge", f"{D}/common-access-card", f"{I}/evelyn-is-a-system-administrator-at-her-agency", f"{I}/your-organization-has-a-new-requirement-for-annual-security-training"],
     ["what-is-pii"])

page("isoprep", D, "D SERE: personnel recovery paperwork", 3600,
     {"isoprep": "3,600 / SD 29"},
     "instruction PDFs from single commands (Marines, NDU x2, NPS, INDOPACOM), a DLA news tag, Reddit, reginfo.gov, a British company with the same name",
     "What an ISOPREP is (DD Form 1833), why personnel recovery needs it, who must have one before travel, how it is completed through PRMS or the PRO-File, how often it is reviewed, and how it fits with SERE 100.2 and the theater clearance.",
     {"type": "checklist-sorter", "idea": "Ready to travel? 10-14 pre-travel items (ISOPREP reviewed, SERE 100.2, AT Level 1, theater and country clearance, itinerary with a contact, medical, passport) sort into must be done first, needed at the destination, and good practice, with the source and where to do it. General only."},
     "Public sources only: DoDI O-3002.05 is controlled, so use DoDD 3002.01, the DoD Foreign Clearance Guide public page, combatant command public travel pages and the reginfo.gov record for DD 1833. A completed form is CUI: say so. Do not advise on how to write authentication statements beyond 'follow your PR office', and never give sample ones.",
     ["go-bag", "rfid-sleeves", "safety-whistle", "crank-radio"],
     [f"{D}/sere-training", f"{D}/individual-antiterrorism-plan", f"{G}/prior-to-foreign-travel-all-dod-government-personnel-must", f"{G}/when-providing-proof-of-life-what-information-should-you-include"],
     ["joint-travel-regulations"])

page("standard-precautions-vs-universal-precautions", O, "Outer: infection control, standard vs universal precautions", 6600,
     {"how are standard precautions different than universal precautions": "6,600 / SD 21", "universal precautions": "8,100 / SD 20"},
     "healthnet PDF (DA 34), a school PDF, journals, Quizlet x2, nursa (DA 42)",
     "The one-line difference (universal: blood and certain fluids; standard: all body fluids except sweat, broken skin and mucous membranes, for every patient), a side-by-side table, the short history (CDC 1985-87, 1996, 2007), what OSHA's rule still says, and transmission-based precautions on top.",
     {"type": "quiz-set", "idea": "Universal, standard or transmission-based? 10-12 care or workplace situations; pick what applies; each why names the CDC or OSHA source."},
     "CDC 2007 Isolation Precautions guideline (check updates and the newer HICPAC work), CDC core practices, 29 CFR 1910.1030(d)(1). Explain that OSHA still uses the older term. Study material, not clinical advice.",
     ["safety-glasses", "first-aid-kit", "cpr-face-shield", "nclex-book"],
     [f"{O}/is-blood-the-only-fluid-that-carries-pathogens", f"{O}/who-is-responsible-for-training-workers-on-the-use-of-ppe"],
     ["what-are-bloodborne-pathogens", "exposure-control-plan"])

page("opsec-is-a-dissemination-control-category-within-the-cui-program", D, "D OPSEC, bridge to A CUI", 1000,
     {"opsec is a dissemination control category within the cui program": "1,000 / SD 21", "who should unit members contact when reporting opsec concerns": "1,300 / SD 20"},
     "Quizlet x3, a 2020 DAF slide PDF, Brainly, dodcui.mil Operations Security page (DA 37), coursesidekick, Chegg, a spam page (DA 30)",
     "The course answer (True in the DAF baseline OPSEC course), then the precise picture: in the CUI registries Operations Security is a CUI category, while the limited dissemination controls are a separate list. Includes the sister question on who to report OPSEC concerns to.",
     {"type": "lookup-finder", "idea": "Category, dissemination control or neither? 16-20 terms (OPSEC, NOFORN, FED ONLY, FEDCON, NOCON, DL ONLY, REL TO, DISPLAY ONLY, PRVCY, CTI, EXPT, Distribution Statement D, FOUO, SECRET, LES) with what it is, where it appears in the marking, and the source."},
     "Verify on dodcui.mil/Intelligence/Operations-Security/ and archives.gov/cui whether Operations Security is a listed CUI category, its abbreviation (OPSEC), its authority, and Basic or Specified. LDC list on archives.gov/cui/registry/limited-dissemination. Say clearly that the course marks the statement true and that the registry wording is more exact.",
     ["privacy-screen", "cross-cut-shredder", "highlighters", "index-cards"],
     [f"{D}/what-is-opsec", f"{D}/cui-basic-vs-cui-specified", f"{D}/correct-banner-marking-for-unclassified-documents-with-cui"],
     ["which-of-the-following-are-included-in-the-opsec-cycle", "examples-of-cui", "what-is-the-purpose-of-the-isoo-cui-registry"])

SCHEDULE = json.load(open("tools/gems/schedule.json", encoding="utf8"))
order = [f"{p['subject']}/{p['slug']}" for p in P]
bad = []
for i, p in enumerate(P):
    if order[i] not in SCHEDULE:
        bad.append(f"{p['slug']}: not in schedule.json"); continue
    p["publishAt"] = SCHEDULE[order[i]]
    p["position"] = 31 + i
    ref = {x.split("/")[1]: x for x in order[:i]}
    want = p.pop("_batch")
    bad += [f"{p['slug']}: {w} is not published earlier" for w in want if w not in ref]
    p["links_after"] = [f"/study-guides/{ref[w]}" for w in want if w in ref]
    bad += [f"{p['slug']}: no such page {l}" for l in p["links"] if not os.path.exists("src/content" + l + ".md")]
    if os.path.exists(f"src/content/study-guides/{order[i]}.md") and "--allow-existing" not in sys.argv:
        bad.append(f"{order[i]} already exists")
keys = json.load(open("src/content/products.json", encoding="utf8"))
bad += [f"{p['slug']}: unknown product {k}" for p in P for k in p["products"] if k not in keys]
print("\n".join(bad) or "no problems", f"({len(P)} pages)")
json.dump(P, open("tools/gems/batch2.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
for p in P:
    print(p["position"], p.get("publishAt", "")[:16], p["volume"], p["subject"], p["slug"])
