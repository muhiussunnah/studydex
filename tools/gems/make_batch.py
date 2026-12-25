"""Builds tools/gems/batch.json: keyword evidence, plan and publish slot for each page of the gem batch.

Run from the repo root: python -I tools/gems/make_batch.py
Publish times come from tools/gems/schedule.json (written by tools/gems/schedule.py).
"""
import json, os

SCHEDULE = json.load(open("tools/gems/schedule.json", encoding="utf8"))  # written by tools/gems/schedule.py

D, I, G, F, H = "dod-security-training", "it-cybersecurity", "government-civics", "fema-ics-nims", "health-medicine"
HUB = {D: "/study-guides/dod-security-training", F: "/study-guides/fema-ics-nims", H: "/study-guides/health-medicine"}

CUI_LIVE = [f"{D}/cui-basic-vs-cui-specified", f"{D}/what-dod-instruction-implements-the-dod-cui-program", f"{D}/information-may-be-cui-in-accordance-with",
            f"{G}/who-is-responsible-for-applying-cui-markings-and-dissemination", f"{I}/cui-documents-must-be-reviewed-according-to-which-procedures"]
CLASS_LIVE = [f"{D}/steps-in-derivative-classification", f"{G}/what-coversheet-is-attached-to-help-protect-a-secret-document", f"{G}/your-new-material-may-aggregate-or-bring-together",
              f"{I}/how-is-a-security-infraction-different-from-a-security-violation", f"{I}/when-opening-and-closing-a-security-container-complete-the", f"{I}/which-of-the-following-is-true-of-transmitting-sensitive"]
CLEAR_LIVE = [f"{G}/the-personnel-security-program-protects-national-security", f"{G}/the-tier-3-investigation-is-designated-for-the-following-positions",
              f"{G}/which-periodic-reinvestigation-is-required-for-continued-secret", f"{G}/which-of-the-following-information-must-be-reported", f"{G}/prior-to-foreign-travel-all-dod-government-personnel-must"]
CYBER_LIVE = [f"{I}/which-of-the-following-is-true-of-spillage", f"{I}/which-of-the-following-is-true-of-removable-media-and-portable", f"{I}/evelyn-is-a-system-administrator-at-her-agency",
              f"{I}/which-of-the-following-is-an-example-of-two-factor-authentication", f"{I}/which-personally-owned-peripherals-can-you-use-with-government", f"{I}/which-of-the-following-is-not-an-example-of-pii"]
SERE_LIVE = [f"{F}/when-are-personnel-always-authorized-to-escape", f"{F}/actions-to-take-when-capture-is-imminent-include", f"{G}/when-providing-proof-of-life-what-information-should-you-include",
             f"{G}/what-should-you-not-do-during-a-hostage-rescue-attempt", f"{G}/what-are-the-goals-of-using-a-disguise"]
NIMS_LIVE = [f"{F}/which-of-the-following-correctly-describes-nims", f"{F}/which-of-the-following-is-not-part-of-the-nims-management", f"{F}/which-nims-guiding-principle-supports-interoperability-among",
             f"{F}/which-item-is-included-in-the-nims-management-characteristic", f"{F}/one-of-the-benefits-of-ics-is-that-it-provides-an-orderly-systematic", f"{F}/which-statement-below-correctly-describes-how-to-manage-span",
             f"{F}/establishment-of-the-ics-modular-organization-is-the-responsibility"]

# In publish order. sv/sd are Ubersuggest US figures read in December 2026; serp is what ranked.
P = []
def page(slug, subject, node, volume, kws, serp, angle, tool, notes, products, live, batch=()):
    P.append(dict(slug=slug, subject=subject, map_node=node, volume=volume, keywords=kws, serp_now=serp, angle=angle, tool=tool,
                  notes_to_verify=notes, products=products, hub=HUB[subject], links=[f"/study-guides/{x}" for x in live], _batch=list(batch)))

page("who-can-decontrol-cui", D, "A CUI: decontrol", 14800,
     {"who can decontrol cui": "14,800 / SD 9", "who can decontrol controlled unclassified information": "14,800 / SD 16"},
     "Quizlet, cybersheath (DA 31), rsisecurity (DA 37), CourseHero, fissionpoint (DA 3), wilmarth-associates (DA 18)",
     "The exam answer, then who really holds the authority in DoD and in other agencies, automatic decontrol triggers, and what decontrol does and does not allow (public release is a separate step).",
     {"type": "decision-path", "idea": "Can you decontrol this CUI yourself? Role (designating agency official, authorized holder, contractor) and trigger (law no longer requires it, public release, FOIA, date or event) lead to: yes, request it, or not you, with the steps."},
     "The DoD CUI training question has a 'select the best answer' option set; find it. Rules: 32 CFR 2002.18 and the decontrol part of DoDI 5200.48. Check whether the instruction names originator, OCA (when in a security classification guide) and designated offices.",
     ["cross-cut-shredder", "privacy-screen", "fireproof-box", "index-cards"], CUI_LIVE)
page("how-do-insider-threat-programs-defend-against-insider-threats", D, "C insider threat: programs", 6600,
     {"how do insider threat programs defend against insider threats": "6,600 / SD 21", "what is insider threat": "1,900 / SD 22"},
     "CourseHero x2, syteca (DA 37), CliffsNotes, exabeam, Quora, leaksid (DA 17), cayosoft (DA 38)",
     "The Cyber Awareness answer (gather information from many sources and analyze it for indicators) plus how a real program works: E.O. 13587, the National Insider Threat Policy and Minimum Standards, DoDD 5205.16, the NISPOM rule for contractors, and the DoD hub process.",
     {"type": "decision-path", "idea": "You noticed something about a coworker: what now? Kind of concern and immediacy lead to who to report to (911/security forces, security office, insider threat hub, supervisor or EAP), with what to report and what not to do."},
     "Exact option in the Cyber Awareness Challenge; whether DoDD 5205.16 has been reissued; 32 CFR 117.7 contractor program duties; DITMAC's role under DCSA.",
     ["privacy-screen", "security-plus-book", "webcam-cover", "index-cards"], CYBER_LIVE + [f"{G}/which-of-the-following-information-must-be-reported"])
page("what-is-the-goal-of-destroying-cui", D, "A CUI: destruction", 6600,
     {"what is the goal of destroying cui": "6,600 / SD 19"},
     "cdse.edu toolkit, Quizlet x3, summit7 (DA 38), Brainly x2, petronellatech (DA 38)",
     "Answer: make it unreadable, indecipherable and irrecoverable. Then what that means for paper, hard drives, SSDs, phones, optical discs and cloud copies.",
     {"type": "lookup-finder", "idea": "How do I destroy this? 14-20 media types, each with the NIST SP 800-88 method (clear, purge, destroy), particle size where a rule gives one, what does not count (recycle bin, strip-cut, delete key), and who usually does it."},
     "32 CFR 2002.14(f). NIST SP 800-88 has a newer revision (Rev. 2, 2025): confirm and use the current one. ISOO notice on single-step cross-cut shredding 1 mm x 5 mm. Whether a P-4 shredder alone meets the single-step standard (believed: no).",
     ["micro-cut-shredder", "cross-cut-shredder", "fireproof-box", "privacy-screen"], CUI_LIVE, ["who-can-decontrol-cui"])
page("which-item-is-a-benefit-of-using-the-travel-card", D, "E travel card", 3600,
     {"which item is a benefit of using the travel card": "3,600 / SD 7", "government travel card": "5,400 / SD 28", "travel card 101 quizlet": "880 / SD 25", "requires split disbursement to the travel card vendor": "880 / SD 22"},
     "Travel Card 101 queries show only Quizlet sets, plus Citi pages and an old Scott AFB slide PDF for the broader term",
     "The Travel Card 101 answer, then what the card really gives the traveler (no out-of-pocket cost, ATM cash advance, rental and travel insurance, tax exemption in some states) and what it does not.",
     {"type": "lookup-finder", "idea": "Can I put this on my GTCC? 16-22 purchases (lodging, rental car, gas, meals, ATM cash for incidentals, conference fee, spouse's ticket, gym, gift, PCS costs) with verdict, rule and what to use instead."},
     "Option set in the DTMO 'Travel Card Program (Travel Card 101) [Mandatory]' course. Governing rule: DoD GTCC Regulations (check the current date), JTR, DoD FMR Vol. 9. Split disbursement rule. Card bank is Citi. No alcohol examples: use other misuse examples.",
     ["rfid-sleeves", "index-cards", "go-bag"], ["accounting-finance/why-should-you-log-into-your-online-or-mobile-app-account", "accounting-finance/what-should-you-do-if-there-are-incorrect-transactions", f"{G}/which-statement-is-not-true-about-receipts"])
page("who-is-responsible-for-protecting-cui", D, "A CUI: responsibility", 6600,
     {"who is responsible for protecting cui": "6,600 / SD 13"},
     "Quizlet x2, preveil (DA 42), fortra, doi.gov, exostar (DA 42), petronellatech (DA 38), etactics (DA 37), askfilo",
     "Answer in the course: DoD military, civilians and contractors, i.e. every authorized holder. Then who does which job: creator, holder, recipient, component program manager, contracting officer, system owner, contractor.",
     {"type": "lookup-finder", "idea": "What is my CUI duty? Pick a role (15+ roles from new hire and teleworker to subcontractor, IT admin, courier, FOIA officer) and get the duty, the rule and the one mistake to avoid."},
     "Exact option wording; DoDI 5200.48 responsibilities section; 32 CFR 2002.14; DFARS 252.204-7012; NIST SP 800-171 revision that DFARS currently requires.",
     ["privacy-screen", "cross-cut-shredder", "fireproof-box", "index-cards"], CUI_LIVE, ["who-can-decontrol-cui", "what-is-the-goal-of-destroying-cui"])
page("how-can-you-prevent-spillage", D, "C spillage: prevention", 5400,
     {"how can you prevent spillage": "5,400 / SD 22", "how can you prevent spillage cyber awareness": "1,900 / SD 24", "how can you prevent spillage cyber awareness 2026": "1,300 / SD 24"},
     "CliffsNotes, Quizlet x2, ccslearningacademy (DA 28), a page about liquid spills (DA 30), weegy, itque (DA 25), CourseHero x2",
     "The Cyber Awareness answer (label all files, removable media and subject headers with classification markings; check content before sending) and a before-you-send routine. Do not repeat the existing page on what spillage is and what to do after it: link to it.",
     {"type": "checklist-sorter", "idea": "Before you hit send: tick what is true of the file or email. Items sort into stop, fix first, and fine, each with the reason and the safe action."},
     "Option sets across the 2023-2026 challenge versions; DoDM 5200.01 Vol. 3; CNSSI 1001; how email subject lines and banner lines are marked.",
     ["privacy-screen", "cac-reader", "security-plus-book", "index-cards"], CYBER_LIVE + CUI_LIVE[:1] + CLASS_LIVE[:1])
page("correct-banner-marking-for-unclassified-documents-with-cui", D, "A CUI: banner marking", 3600,
     {"the correct banner marking for unclassified documents with cui": "3,600 / SD 6", "cui documents should always have a designation indicator": "210 / SD 24"},
     "Quizlet x3, a dodcui.mil training aid PDF, askfilo, summit7 (DA 38), Brainly, isidefense (DA 24)",
     "Answer: CUI, at the top and bottom of every page. Then the cases people get wrong: portion marks, designation indicator block, email subject, slides, spreadsheets, forms, commingled with classified, dissemination controls.",
     {"type": "lookup-finder", "idea": "What goes in the banner? 14-18 documents (memo, email, slide deck, spreadsheet, photo, form, web page, CUI Specified file, NOFORN, Secret document that also holds CUI, legacy FOUO) with the exact banner text, where it goes, and the rule."},
     "DoD practice differs from the NARA handbook (DoD does not use CUI//SP- in many cases): verify in DoDI 5200.48 and the DoD CUI marking aid. The site already has a marking builder on the CUI Basic vs Specified page: link to it, do not rebuild it.",
     ["fireproof-box", "highlighters", "privacy-screen", "cross-cut-shredder"], CUI_LIVE, ["who-is-responsible-for-protecting-cui", "who-can-decontrol-cui"])
page("what-is-a-security-classification-guide", D, "B classified: classification guides", 12100,
     {"what is a security classification guide": "12,100 / SD 19", "what is a security classification guide cyber awareness 2026": "2,900 / SD 20", "security classification guide": "about 5,000 more in close variants, SD 20-28"},
     "Brainly x2, ideasshelter (DA 41), dodcui.mil policy list, Reddit, archives.gov PDF, askfilo, Quizlet, a hacked legacy.cfmt.org PDF",
     "Answer for the Cyber Awareness question, then how a guide is built, who signs it, how to read an entry (element, level, reason, downgrade date), and where guides are kept.",
     {"type": "lookup-finder", "idea": "Which source do I use? 12-16 situations a derivative classifier meets (guide covers it, guide silent, guide conflicts with source document, guide expired or cancelled, compilation, two guides disagree, contractor with only a DD 254) with the right move and the citation."},
     "E.O. 13526 sec. 2.2, 32 CFR 2001.15, DoDM 5200.45 (check reissue), review cycle (5 years), DTIC index, DD Form 2024. Exact Cyber Awareness option wording. Use only invented, clearly unclassified sample entries and say they are samples.",
     ["highlighters", "security-plus-book", "fireproof-box", "index-cards"], CLASS_LIVE, ["who-can-decontrol-cui"])
page("how-to-get-a-security-clearance", D, "B/personnel security: getting cleared", 9900,
     {"how get security clearance": "9,900 / SD 8", "how to get a security clearance": "8,100 / SD 26", "how to obtain top secret security clearance": "2,900 / SD 6", "top secret clearance": "4,400 / SD 25"},
     "cybersecurityguide.org (DA 44), a law firm page (DA 42), LinkedIn post, intelligencecareers.gov, YouTube, Quora, Reddit, federalcontractingcenter (DA 13), spiceworks",
     "You cannot apply on your own: a job that needs it and a sponsor come first. Then each stage with who acts, real current timelines and what slows it down.",
     {"type": "decision-path", "idea": "What is your route to a clearance? Situation (job offer, contractor employee, joining the military, student, non-citizen, held one before, wants one without a job) leads to the route, next step, and cost (none to the applicant)."},
     "Use current names: eApp in NBIS (e-QIP retired), DCSA adjudication, SEAD 4 guidelines, Trusted Workforce 2.0 tiers, interim eligibility, E.O. 12968 citizenship rule and Limited Access Authorization. Use DCSA's latest published processing times with their date, or leave them out.",
     ["security-plus-book", "fireproof-box", "cac-reader", "index-cards"], CLEAR_LIVE)
page("how-many-nims-management-characteristics-are-there", F, "FEMA: NIMS management characteristics", 4400,
     {"how many nims management characteristics are there": "4,400 / SD 19", "how many nims management characteristics": "880 / SD 25"},
     "Quizlet x2, studocu x3, weegy x2, brainscape, shaynly (DA 7), Brainly: no real guide on the page",
     "Answer: 14. List them in order with one plain line and the exam wording that points to each.",
     {"type": "quiz-set", "idea": "Name that characteristic: 10-12 scenario or definition prompts, pick the characteristic, with why it is not the look-alike (unified command vs unity of command, chain of command vs unity of command, IAP vs management by objectives)."},
     "NIMS doctrine, third edition (October 2017): check whether FEMA has issued a newer edition. IS-100/IS-700 course version letters.",
     ["ics-field-guide", "index-cards", "weather-radio", "highlighters"], NIMS_LIVE)
page("cyber-awareness-challenge", D, "C cyber awareness: pillar", 6600,
     {"cyber awareness challenge 2026 answers": "6,600 / SD 21", "cyber awareness challenge 2026": "5,400 / SD 20", "cyber awareness 2026 knowledge check": "590 / SD 24", "dod cyber awareness challenge": "720 / SD 7"},
     "cyber.mil, Quizlet, JKO, pmcsinc (DA 13) for the name; YouTube, docsity x5, quizzma (DA 30), Instagram for 'answers'",
     "The pillar page: what the course is, who must take it and how often, current version, what each topic teaches, how the knowledge check works, certificate, and a link to our explanation for each topic. Explain the rule behind each topic; do not present a leaked answer key. Year only in the title.",
     {"type": "quiz-set", "idea": "12-question practice drill, one per course topic, written by you from the public course outline and DoD rules (not copied from the test), each with the rule and the topic name."},
     "Which version is current on 23 December 2026 (2026 or 2027)? Check public.cyber.mil / cyber.mil and dl.dod.cyber.mil. Topic list, time to complete, frequency requirement and authority (DoDM 8140.03 or its successor), CUI and spillage topics.",
     ["cac-reader", "privacy-screen", "webcam-cover", "security-plus-book"], CYBER_LIVE + [f"{I}/how-can-you-protect-your-home-computer-cyber-awareness", f"{I}/which-of-the-following-is-true-of-compressed-urls", f"{I}/which-of-the-following-is-an-example-of-a-strong-password", f"{I}/how-can-you-prevent-viruses-and-malicious-code"],
     ["how-can-you-prevent-spillage", "how-do-insider-threat-programs-defend-against-insider-threats", "what-is-a-security-classification-guide"])
page("sf-86", D, "Personnel security: SF 86", 14800,
     {"sf 86": "14,800 / SD 24", "sf 86 form": "6,600 / SD 23", "sf 85 vs sf 86": "320 / SD 34"},
     "pdffiller, YouTube, progovjobs (DA 31), clearancejobs, Reddit, an old Berkeley copy, clearance law firms (DA 10-34), a 2008 PDF",
     "What the SF 86 asks, section by section, with the look-back period for each and the documents to gather first. State whether the form is still in use or being replaced by the Personnel Vetting Questionnaire (PVQ).",
     {"type": "date-planner", "idea": "SF 86 look-back dates: enter your signing date and see how far back each section reaches (residence, employment, education, foreign travel, drug involvement, police record, finances...), split by section group."},
     "A Federal Register notice of 2026-07-09 (2026-13868) concerns renewal of the SF 86: read it. PVQ status. Exact look-back years per section from the current form. Sections with an 'ever' question cannot be shown as a date: list them in the body.",
     ["fireproof-box", "index-cards", "highlighters", "security-plus-book"], CLEAR_LIVE, ["how-to-get-a-security-clearance"])
page("how-can-you-identify-the-separation-of-sensitive-compartmented-information", D, "B classified: SCI", 4400,
     {"how can you identify the separation of sensitive compartmented information": "4,400 / SD 18", "which of the following describes sensitive compartmented information": "390 / SD 21"},
     "cdse.edu PDFs x2, secomllc (DA 20), Quizlet x2, a course PDF, academized, Quora, nhimg (DA 38), Brainly",
     "Answer (by the markings: control system markings in the banner and portion marks), then how SCI control systems and compartments are written, using only the public CAPCO/ISOO examples.",
     {"type": "lookup-finder", "idea": "Decode a marking: 12-16 pieces that appear in public marking guides (//SI, //TK, NOFORN, ORCON, REL TO, HCS, SAP, compartments and sub-compartments, US classification level) with what each says and does not say."},
     "Exact option in the current Cyber Awareness Challenge. Use only unclassified public documents: ISOO Marking Booklet, ICD 710, IC markings register public release, DoDM 5200.01 Vol. 2, CDSE SCI100 guide. If something is not in a public official document, leave it out.",
     ["privacy-screen", "index-cards", "highlighters", "security-plus-book"], CLASS_LIVE, ["what-is-a-security-classification-guide"])
page("what-is-a-scif", D, "B classified: SCIF", 12100,
     {"scif": "27,100 / SD 40", "scif meaning": "12,100 / SD 33", "what is a scif": "2,900 / SD 13", "scif room": "1,300 / SD 17", "what does scif stand for": "1,000 / SD 26"},
     "docsie (DA 35), a CDSE PDF, archived commerce.gov, howstuffworks, secomllc (DA 20), cooperbuilds (DA 15), sbprosecurity (DA 6), mgac (DA 42), tonex (DA 29)",
     "Meaning, what makes a room a SCIF, who accredits it, types (fixed, temporary, tactical, SAPF compared), and what you may not bring in.",
     {"type": "lookup-finder", "idea": "Can I bring it into a SCIF? 18-25 everyday items (phone, smartwatch, fitness tracker, wireless earbuds, hearing aid, insulin pump, car key fob, laptop, e-reader, paper notebook, CD, food, medical device) with verdict, reason and what to do."},
     "ICD 705, ICS 705-1/705-2, IC Tech Spec for ICD/ICS 705 (check current version), DoDM 5105.21. Medical-device rules: approval by the SSO or accrediting official. Say local SSO rules decide.",
     ["rfid-sleeves", "privacy-screen", "index-cards", "security-plus-book"], CLASS_LIVE, ["how-can-you-identify-the-separation-of-sensitive-compartmented-information", "how-to-get-a-security-clearance"])
page("cmmc-level-2-requirements", D, "A CUI: contractors (bridge to IT security)", 3600,
     {"cmmc level 2": "3,600 / SD 12", "cmmc level 1": "1,600 / SD 24", "cmmc level 1 requirements": "590 / SD 15", "cmmc level 2 requirements": "590 / SD 19"},
     "a law firm article, secureframe (DA 48), a 2021 DoD PDF, cybersheath (DA 31), bitlyft (DA 23), cynomi (DA 31), cmmccompliance.us (DA 17), peakinfosec (DA 12): vendors selling services",
     "A neutral page with nothing to sell: which level applies, what the 110 requirements are by family, self-assessment vs C3PAO, scoring, POA&M rules and the phase-in dates.",
     {"type": "decision-path", "idea": "Which CMMC level and which kind of assessment? FCI only or CUI, prime or sub, COTS only, prioritized acquisition, DIBCAC cases lead to level, assessment type, how often, and first three steps."},
     "32 CFR Part 170, the DFARS rule (48 CFR, effective November 10, 2025), phase dates (Phase 2 in November 2026: check what actually happened and any 2026 change), NIST SP 800-171 Rev. 2 vs Rev. 3, 110 requirements in 14 families, minimum score for conditional status.",
     ["security-plus-book", "yubikey", "cross-cut-shredder", "privacy-screen"], CUI_LIVE, ["who-is-responsible-for-protecting-cui", "correct-banner-marking-for-unclassified-documents-with-cui", "what-is-the-goal-of-destroying-cui"])
page("the-incident-command-system-ics-is", F, "FEMA: ICS definition", 6600,
     {"the incident command system ics is": "6,600 / SD 15", "incident command system": "8,100 / SD 33"},
     "Quizlet x2, hpsm (DA 36), portalcip PDF (DA 32), harkcon (DA 19), thelightningpress (DA 33), kyro.ai (DA 22), scenariotrainer (DA 13), Facebook",
     "The IS-100 answer (a standardized approach to incident management that ...), then the structure: Command, General Staff, sections, when it is used, and what ICS is not.",
     {"type": "lookup-finder", "idea": "Who does this in ICS? 18-24 tasks (order more engines, brief the press, write the IAP, track costs, set objectives, run the staging area, check in, food for responders, safety stop) with the position, section and the form used."},
     "Exact IS-100.c / IS-200 option wording. ICS forms booklet numbers. NIMS 2017 doctrine and any later edition; intelligence/investigations function.",
     ["ics-field-guide", "hi-vis-vest", "weather-radio", "index-cards"], NIMS_LIVE + [f"{F}/who-designates-the-process-for-transferring-command", f"{F}/which-general-staff-member-prepares-incident-action-plans"], ["how-many-nims-management-characteristics-are-there"])
page("individual-antiterrorism-plan", D, "D antiterrorism: individual plan", 5400,
     {"individual antiterrorism plan": "5,400 / SD 23", "level 1 antiterrorism training": "1,300 / SD 23 and about 5,000 more in quiz variants, SD 22-26"},
     "a Navy base contact page, an AFRICOM entry summary, the JKO library page, army.mil articles, a PACOM docx, an Army travel packet: nothing explains the plan itself",
     "What an individual AT plan (IATP) is, who needs one, what goes in it, how long approval takes, and how it links to AT Level 1 training and APACS/Foreign Clearance Guide.",
     {"type": "checklist-sorter", "idea": "Is your plan complete? Tick what you already have (AT Level 1 certificate, lodging, routes, emergency contacts, embassy details, comms plan, medical...). Better: tick what is still missing and get what to do and who provides it, grouped by before, during and after travel."},
     "Which commands require it (USINDOPACOM TT-AT plan, USSOUTHCOM, USAFRICOM...), names differ by command; DoDI O-2000.16 is not fully public: use the public DoDI 2000.12, FCG public page and command web pages. Never publish a real plan.",
     ["rfid-sleeves", "go-bag", "first-aid-kit", "index-cards"], [f"{G}/prior-to-foreign-travel-all-dod-government-personnel-must", f"{D}/what-is-opsec"] + SERE_LIVE[2:4])
page("how-long-does-a-security-clearance-last", D, "Personnel security: duration", 1600,
     {"how long does security clearance last": "1,600 / SD 12", "how long is a clearance good for": "1,000 / SD 16"},
     "an archived 2009-2017 State Department FAQ, isidefense (DA 24), Reddit, ccsglobaltech (DA 28), a law blog (DA 34), an old Army PDF, getclearmatch (DA 8), divedeepsec (DA 5)",
     "Old answer (5/10/15 years) vs today's (no fixed expiry while you are enrolled in continuous vetting), and what happens after you leave: active, current, expired.",
     {"type": "date-planner", "idea": "Is my clearance still usable? Pick the case (left a cleared job, clearance suspended?, moving agency, investigation date) and enter the date to see when the 24-month window closes and which older milestones apply."},
     "The 24-month break-in-access rule and its source; whether Trusted Workforce 2.0 changed the window (some guidance extends re-establishing trust to 36 months or 5 years: verify); reciprocity in SEAD 7. The existing page on the Secret periodic reinvestigation covers T3R: link, do not repeat.",
     ["fireproof-box", "index-cards", "security-plus-book"], CLEAR_LIVE, ["how-to-get-a-security-clearance", "sf-86"])
page("common-access-card", D, "C cyber awareness: CAC and identity authentication", 12100,
     {"common access card": "12,100 / SD 24", "cac card": "12,100 / SD 24", "cac card reader": "3,600 / SD 37", "cac card appointment": "5,400 / SD 36", "what is cac card": "1,900 / SD 35"},
     "a Facebook video, a cac.mil test page, Reddit x1, cardlogix (DA 34), an old Fort Monterey PDF, justanswer, Quora, eBay",
     "What a CAC is, who gets one, how to get, renew, unlock and return it, what is on the chip, and how to use it at home with a reader.",
     {"type": "decision-path", "idea": "What is wrong with my CAC? Lost, expired, locked after wrong PINs, reader not seen, certificate not trusted, name or contractor status change lead to the fix, who does it and what to bring."},
     "cac.mil, RAPIDS site, FIPS 201-3, TWMS/TASS for contractors, certificates on current cards, PIN attempts before lock. Cyber Awareness rule: never leave it, remove it when you step away.",
     ["cac-reader", "cac-reader-usbc", "rfid-sleeves", "yubikey"], CYBER_LIVE, ["cyber-awareness-challenge"])
page("foreign-intelligence-entity-threats", D, "C/D counterintelligence: FIE", 3600,
     {"what are some examples of foreign intelligence entity threats": "3,600 / SD 21", "counterintelligence awareness and reporting course for dod": "1,900 / SD 19 and about 2,300 more in variants, SD 18-24"},
     "CourseHero, Quizlet x3, askfilo, an hsdl.org record, gauthmath, a Scribd upload, Brainly x2",
     "The CI awareness course answer (select all that apply), then how each method looks to an ordinary employee and what must be reported under DoDD 5240.06.",
     {"type": "checklist-sorter", "idea": "Do I have to report this? Tick what happened (odd LinkedIn job offer, request for non-public details at a conference, unreported foreign contact, found device...), sorted into report now, report to security, and note and stay alert, with the DoDD 5240.06 basis."},
     "DoDD 5240.06 (check current version) and its reportable contacts, activities and behaviors tables; failure to report is punishable under UCMJ Art. 92; DCSA's 'Targeting U.S. Technologies' latest report for collection methods.",
     ["privacy-screen", "webcam-cover", "rfid-sleeves", "index-cards"], [f"{D}/what-is-opsec"] + CLEAR_LIVE[3:], ["how-do-insider-threat-programs-defend-against-insider-threats"])
page("hipaa-training-for-medical-couriers", H, "Outer: HIPAA for couriers", 8100,
     {"hipaa certification for medical couriers": "8,100 / SD 15", "hipaa training for medical couriers": "8,100 / SD 15 (close variants 6,600 / SD 21 and 5,400 / SD 7)"},
     "courseforhipaa (DA 14), msihealthsolutions (DA 17), Facebook groups x3, accountablehq (DA 38), hipaatraining.us (DA 17), hazmatschool (DA 34): course sellers",
     "A neutral page: there is no official HIPAA certificate, who really must train a courier (covered entity, business associate, the conduit exception), and what else applies (OSHA bloodborne pathogens, DOT/PHMSA Category B UN3373, Division 6.2).",
     {"type": "decision-path", "idea": "What training do I need for my courier work? What you carry (specimens, records, pharmacy, equipment, sealed parcels), for whom, employee or independent contractor lead to HIPAA role, required training, who must provide it, and proof to keep."},
     "45 CFR 160.103, 164.530(b), 164.308(a)(5); HHS conduit guidance; 29 CFR 1910.1030; 49 CFR 172.704 and 173.199 (Category B hazmat employee training exception: read it closely). HHS statement on certification. Do not name or rate course sellers.",
     ["first-aid-kit", "safety-glasses", "index-cards", "fireproof-box"], [])
page("which-nims-component-includes-the-incident-command-system", F, "FEMA: NIMS components", 2900,
     {"which nims component includes the incident command system": "2,900 / SD 21", "which nims component includes the incident command system (ics) structures": "1,900 / SD 24", "which major nims component describes": "720 / SD 20 and 590 / SD 21"},
     "Quizlet, bomzon (DA 15), a New York State page, USDA PDF, Brainly x2, nimslogic (DA 6), CourseHero, weegy",
     "Answer: Command and Coordination. Then the three components with what sits inside each, and why ICS, EOCs, MAC Groups and JIS are in this one.",
     {"type": "quiz-set", "idea": "Sort it into the right component: 10-12 items (resource typing, JIS, EOC, credentialing, common operating picture, mutual aid, incident reports) with why."},
     "Current NIMS edition; IS-700.b option wording; the ICS definition question is on a sibling page: do not repeat it.",
     ["ics-field-guide", "index-cards", "weather-radio"], NIMS_LIVE, ["how-many-nims-management-characteristics-are-there", "the-incident-command-system-ics-is"])
page("sere-training", D, "D SERE: pillar", 18100,
     {"sere training": "18,100 / SD 28", "sere training for civilians": "1,600 / SD 21", "sere training air force": "3,600 / SD 27", "what is sere training": "1,900 / SD 45", "sere 100.2 (course family)": "about 3,000 in variants, SD 13-31"},
     "seretraining.us (DA 16), YouTube x2, Quora x2, a ROTC page, the JKO course listing, Wikipedia, operationmilitarykids (DA 50)",
     "The pillar page: what SERE stands for, levels A, B and C, who must take which, SERE 100.2 on JKO vs the resident schools, and what civilians and contractors need. Not a how-to on resistance techniques.",
     {"type": "decision-path", "idea": "Which SERE level do you need? Service member, DoD civilian, contractor, aircrew or special operations, travel to which kind of place lead to the level, where it is taken, how long it stays valid, and what to bring to registration."},
     "DoDI 1300.21 / 1300.23 or their replacements, Joint Personnel Recovery Agency pages, JKO course numbers and hours, validity by combatant command. Keep to public, unclassified facts; leave out resistance techniques and exploitation details.",
     ["go-bag", "first-aid-kit", "tourniquet", "safety-whistle"], SERE_LIVE, ["individual-antiterrorism-plan"])
page("classified-information-can-be-safeguarded-by-using", D, "B classified: safeguarding", 3600,
     {"classified information can be safeguarded by using": "3,600 / SD 24"},
     "Quizlet x5, helprange (DA 17) at #2, docsity, YouTube, an eCFR part for another agency, a CDSE PDF",
     "The DoD annual security refresher answer (GSA-approved storage containers, protective cover sheets, secure communications...; find the option set), then the full chain: use, store, copy, talk, send, carry, destroy.",
     {"type": "lookup-finder", "idea": "How do I protect it when... 14-18 moments (stepping away for five minutes, end of day, a phone call, taking it to another building, copying, shipping Secret, lost combination, fire alarm) with the rule for Confidential, Secret and Top Secret."},
     "DoDM 5200.01 Vol. 3 (check for a reissue in 2025-2026), 32 CFR 2001 subpart E, SF 700/701/702, optional form 89, NSA evaluated products lists for destruction devices. A home or office safe sold on Amazon is not a GSA-approved container: say so.",
     ["index-cards", "highlighters", "security-plus-book"], CLASS_LIVE, ["what-is-a-security-classification-guide", "what-is-a-scif", "how-can-you-identify-the-separation-of-sensitive-compartmented-information"])

# Slots 25-30 are added here once the last research round is judged.
EXTRA = "tools/gems/extra_pages.py"
if os.path.exists(EXTRA):
    exec(compile(open(EXTRA, encoding="utf8").read(), EXTRA, "exec"))

order = [f"{p['subject']}/{p['slug']}" for p in P]
bad = []
for i, p in enumerate(P):
    p["publishAt"] = SCHEDULE[order[i]]
    p["position"] = i + 1
    ref = {x.split("/")[1]: x for x in order[:i]}
    want = p.pop("_batch")
    for w in want:
        if w not in ref:
            bad.append(f"{p['slug']}: {w} is not published earlier")
    p["links_after"] = [f"/study-guides/{ref[w]}" for w in want if w in ref]
    for l in p["links"]:
        if not os.path.exists("src/content" + l + ".md"):
            bad.append(f"{p['slug']}: no such page {l}")
    if os.path.exists(f"src/content/study-guides/{order[i]}.md") and "--allow-existing" not in os.sys.argv:
        bad.append(f"{order[i]} already exists")
keys = json.load(open("src/content/products.json", encoding="utf8"))
for p in P:
    for k in p["products"]:
        if k not in keys:
            bad.append(f"{p['slug']}: unknown product {k}")
print("\n".join(bad) or "no problems")
json.dump(P, open("tools/gems/batch.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
for p in P:
    print(p["position"], p["publishAt"][:16], p["volume"], p["slug"])
