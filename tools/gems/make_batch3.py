"""Builds tools/gems/batch3.json: keyword evidence, plan and publish slot for gem pages 61-90.

Run from the repo root: python -I tools/gems/make_batch3.py [--allow-existing]
Publish times come from tools/gems/schedule.json (written by tools/gems/schedule3.py, which reads the page order here).
sv/sd are Ubersuggest US figures read on December 25, 2026; serp_now is what ranked.
In the notes, "official" means the official page or file was opened on December 25, 2026; "secondary" means the fact was
read in a news report or on a third-party page and still has to be checked against the official document.
"""
import datetime as dt, json, os, re, sys

M, D, O, C, G, FP = ("military-standards", "dod-security-training", "osha-safety", "first-aid-cpr",
                     "government-civics", "fitness-pe")
P = []


def page(slug, subject, node, volume, kws, serp, angle, tool, notes, products, live, batch=()):
    P.append(dict(slug=slug, subject=subject, map_node=node, volume=volume, keywords=kws, serp_now=serp, angle=angle, tool=tool,
                  notes_to_verify=notes, products=products, hub=f"/study-guides/{subject}", links=[f"/study-guides/{x}" for x in live], _batch=list(batch)))


# Facts several pages share. Repeated in each entry because a writer reads only their own entries.
DOW = (" DoD-wide frame (secondary: Military Times, Sept 9, 2026, and fitnessvolt.com): the fitness and body composition instruction 1308.03 was "
       "reissued on August 31, 2026 and replaces the 2022 edition. All services: waist-to-height ratio below 0.55, checked twice a year (Guard and Reserve once); "
       "a service may be stricter; service body fat limits must sit between 18% and 26% for men and 26% and 36% for women; active-duty troops take a second, "
       "combat-readiness test each year. The PDF on esd.whs.mil answers 403 to automated reading.")
PAY = (" Pay: the 2026 table (3.8% raise, effective January 1, 2026) is final. The 2027 raise was not settled on December 25, 2026: the President's alternative plan of "
       "August 26, 2026 is 7% for E-1 to E-5, 6% for E-6 to O-3 and 5% for O-4 and up, and MOAA reported that the Senate left on December 20 without passing the FY2027 defense bill. "
       "Print the 2026 figures with the year next to every number, say in one line that the 2027 table replaces them on January 1, and never print projected 2027 pay as fact.")

page("air-force-pft-calculator", M, "Fitness tests: Air Force PFRA calculator", 14800,
     {"air force pft calculator": "14,800 / SD 8", "second variant of the same calculator query": "18,100 / SD 21"},
     "app stores, Reddit, DA 13-16 calculator sites",
     "The calculator for the test in force since 2026, now called the Physical Fitness Readiness Assessment (PFRA): four components, 100 points, the lowest passing row for each, and what happens after a fail. Lead with the pass rule, then the tool, then the minimums table by age and sex. Differs from air-force-height-and-weight-standards (published later): here the waist-to-height ratio is only one of four scores; how it is measured and the body fat second step belong to that page.",
     {"type": "score-calculator", "idea": "Pick sex and age group, enter the 2-mile run time or HAMR shuttles, one strength event, one core event and the waist-to-height ratio. Result: points per component, total, category, and which minimum was missed. Show the next rep or time that earns more points."},
     "Current manual: AFMAN 36-2905, March 24, 2026, replacing the April 2022 edition (secondary). Official scoring charts 'cao 17 Mar 26' on afpc.af.mil. Components: cardio 50, waist-to-height ratio 20, strength 15, core 15; pass is 75 with every exercise minimum met; Excellent is 90. Diagnostic period March 1 to June 30, 2026, scored testing since July 1, 2026, test twice a year. TRAP: at least three chart versions circulate (September 2025, one marked 'Effective 1 Mar 26' that an ROTC site still hosts, and March 17, 2026) and they disagree, above all on the ratio points: 0.52 earns 17 points in the Air & Space Forces Magazine report of March 2, 2026 but 7.5 in the 1 Mar 26 file. Use the March 17, 2026 chart or a later one, name it on the page, and check whether AFPC changed the charts again after the diagnostic period. If the full official table cannot be read for an event, leave that event out of the calculator; never interpolate. afpc.af.mil, af.mil and e-publishing.af.mil refuse automated reading. Space Force has its own manual (SPFMAN 36-2905): say that this page does not cover Guardians." + DOW,
     ["jump-rope", "resistance-bands", "fitbit", "cube-timer"],
     [f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{D}/11-general-orders"])

page("marine-corps-ranks", M, "Ranks: Marine Corps", 5400,
     {"marine corps ranks": "5,400 / SD 8", "usmc rank and pay": "2,900 / SD 5"},
     "Quizlet, Fandom, Quora, a DA 3 site",
     "Every Marine rank in order with grade, abbreviation, how to address the person, the insignia described in words, and 2026 basic pay at entry to the grade. The parts people get wrong: E-8 and E-9 split into a command and a technical track, lance corporal is not an NCO, and a master gunnery sergeant is not called 'master sergeant'. Differs from coast-guard-ranks (rate and rating) and space-force-ranks (cross-service equivalents): this page is about identifying, addressing and pay.",
     {"type": "lookup-finder", "idea": "Marine rank finder, 27 entries (complete set, so more than 25 is fine): 12 enlisted titles, 5 warrant officer grades, 10 officer grades. Each: grade, abbreviation, insignia in words, how to address, usual role, 2026 basic pay at under 2 years or at the shortest service the table shows for that grade."},
     "Rank list and insignia: marines.mil and defense.gov insignia pages; the uniform regulations (number remembered as MCO 1020.34) and an official Marine source for forms of address: find a public source for each claim. Enlisted: Pvt, PFC, LCpl, Cpl, Sgt, SSgt, GySgt, MSgt / 1stSgt, MGySgt / SgtMaj / SgtMajMC. Pay from the DFAS tables (dfas.mil refuses automated reading; myarmybenefits.us.army.mil and military.com carry the same 2026 tables; E-1 $2,407.20 and O-1 $4,150.20 were seen there). Senior grades have no 'under 2 years' cell that a real person would draw: say which column you use." + PAY,
     ["index-cards", "highlighters", "cube-timer", "desk-lamp"],
     [f"{D}/11-general-orders", f"{D}/leave-and-earnings-statement", f"{D}/ucmj-article-92", f"{G}/the-keys-to-success-in-joint-assignments-are"])

page("what-is-cui", D, "A CUI: definition (pillar page)", 14800,
     {"what is cui": "14,800 / SD 9"},
     "government pages plus vendor blogs with DA 23-55",
     "The pillar page of the CUI cluster: the definition in one sentence, why the program exists (E.O. 13556, 32 CFR Part 2002, DoDI 5200.48), what it is not (not classified, not a classification level, not everything labeled FOUO), and one short section per question with a link to the page that answers it in full: Basic or Specified, who protects it, marking, access, destruction, decontrol, contractors. Do not repeat the option tables, the category lists or the document examples of those pages. Differs from information-may-be-cui-in-accordance-with (legal basis, authority finder) and examples-of-cui (document examples): this page is the map and the first ten minutes with a CUI document.",
     {"type": "decision-path", "idea": "I have a document that says CUI (or might be): what do I do with it now? Who are you (DoD, other agency, contractor, no government link), is it marked, and what do you want to do (store, email, print, share, destroy, report a mistake). Each result: three steps, the rule, and the StudyDex guide for that task. It routes; it does not decide whether something is CUI, because the existing finders do that."},
     "Definition: 32 CFR 2002.4(h). DoDI 5200.48, March 6, 2020: no reissue found on December 25, 2026, but check again. New in 2026, so say what is current: ISOO Notices 2026-07 (executive agent guidance on implementing the CUI program) and 2026-08 (waivers), both signed September 2, 2026, on archives.gov; the FAR CUI rule is still a PROPOSED rule (published June 23, 2026, replacing the January 2025 proposal, comments closed July 23, 2026); one law firm reported in July 2026 that CMMC implementation was paused: verify before repeating it. The registry lives at archives.gov/cui and dodcui.mil. The cmmc-level-2 page is the place for contractor detail.",
     ["privacy-screen", "cross-cut-shredder", "cac-reader", "fireproof-box"],
     [f"{D}/cui-basic-vs-cui-specified", f"{D}/information-may-be-cui-in-accordance-with", f"{D}/who-is-responsible-for-protecting-cui", f"{D}/correct-banner-marking-for-unclassified-documents-with-cui", f"{D}/who-can-decontrol-cui", f"{D}/what-is-the-goal-of-destroying-cui"])

page("army-body-fat-calculator", M, "Body composition: Army body fat estimate (retired tape test)", 18100,
     {"army body fat calculator": "18,100 / SD 9"},
     "DA 6-45 calculator sites, most still showing the old neck and hip method",
     "The honest answer first: since July 7, 2026 the Army no longer uses body fat percentage. Army Directive 2026-13 ended the height and weight tables, the tape test and every supplemental body fat method, and the only standard is a waist-to-height ratio below 0.55. Then give people what they came for: the last Army equation (one-site, 2023), what it estimates, what the old limits were by age and sex, and why the number no longer decides anything. Differs from army-height-and-weight-standards (published later): that page is the standard in force, how it is measured and what follows; this one explains the body fat number and its history, with the current rule in one short section.",
     {"type": "formula-calculator", "idea": "Sex, age, weight and waist at the navel. Output: estimated body fat % by the 2023 one-site equation, next to the old AR 600-9 limit for that age, clearly labelled 'retired July 7, 2026: for information', plus one line with the ratio that counts now if height is entered."},
     "Official: ABCP FAQ on army.mil (opened): tape test rescinded, WHtR is the sole authorized method, DA Form 5501 no longer used, the 465-point AFT exemption ended. The FAQ says 'Directive 2026-06' in one place; the directive itself and army.mil articles say 2026-13. AD 2026-13 rescinds AD 2023-11 (one-site tape) and AD 2023-08. EQUATION NOT CONFIRMED IN A SOURCE TODAY: the 2023 one-site equations are remembered as men = -26.97 - (0.12 x weight lb) + (1.99 x waist in) and women = -9.15 - (0.015 x weight lb) + (1.27 x waist in): confirm on DA Form 5500 (2023), AD 2023-11 or the army.mil articles of June 2023 before using them, and drop the equation if it cannot be confirmed. Same for the old limits (men 20/22/24/26%, women 30/32/34/36% by age group in AR 600-9, July 16, 2019). TIMING: the Army's 180-day review of the new standard ends around January 3, 2027; its result may change the rule before this page goes live, so mark the sentence that depends on it and tell the editor." + DOW,
     ["fitbit", "jump-rope", "resistance-bands", "index-cards"],
     [f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{D}/army-values"])

page("how-to-use-a-fire-extinguisher", O, "Outer: fire safety, using an extinguisher", 3600,
     {"how to use a fire extinguisher": "3,600 / SD 9"},
     "Facebook, city and vendor pages with DA 26-46",
     "Whether to fight the fire at all, then PASS step by step with distances, then which class of extinguisher suits which fire (A, B, C, D, K) and which mix makes it worse. Written for employees who had the annual training and want the decision, not the slogan. Differs from fire-extinguisher-inspection (published later): that one is about checking and testing the unit; nothing about inspection intervals here beyond a look at the gauge.",
     {"type": "decision-path", "idea": "Fight or leave? Is the alarm pulled and are people out, is the fire smaller than a wastebasket and not spreading, is your exit behind you, what is burning (paper, liquid, live electrical, cooking oil, metal, lithium-ion battery), do you have the right extinguisher and have you been trained. Results: use PASS now, close the door and leave, or never use this extinguisher on this fire."},
     "OSHA eTool 'Fight or Flee' and 29 CFR 1910.157: (g)(1)-(2) training on hire and every year, (g)(3)-(4) for designated employees; 1910.157(b) lets an employer choose full evacuation. Class definitions from NFPA 10 (2026 edition is current) and usfa.fema.gov. Check the distance advice (6 to 8 feet is common) and say it follows the label. Lithium-ion batteries and class D metals: use USFA or NFPA wording only; do not promise that a normal extinguisher stops thermal runaway. Portable units empty in seconds: give the range with a source.",
     ["marine-extinguisher", "first-aid-kit", "go-bag", "weather-radio"],
     [f"{O}/what-is-an-emergency-action-plan", f"{O}/which-of-the-following-is-true-of-an-arc-flash", f"{O}/ghs-pictograms", f"{O}/why-must-you-be-cautious-of-chemical-exposure-in-the-workplace"])

page("military-time-converter", M, "Shared military knowledge: military time", 40500,
     {"18 00 military time": "40,500 / SD 8", "other single times such as 15 00 or 21 00": "SD 1-9", "military time": "head term, time.gov ranks"},
     "militarytimechart (DA 33); time.gov for the head term; weak pages for single times",
     "The converter first, then the full 24-row chart in the body so that every single-time question (1800, 1500, 2100, 0000) is answered in text. How to say it, when to add 12, midnight as 0000 or 2400, and the zone letters: Zulu, the US zones in standard and daylight time, and Juliett for local. No filler history. This is the only time page of the site; do not make per-hour sections that repeat the chart.",
     {"type": "time-converter", "idea": "Two-way: type 6:45 pm or 1845, get the other form, how to say it aloud, and the same moment in Zulu and in the four US zones with their letters (standard and daylight time)."},
     "Zone letters: ACP 121 (current edition letter to be checked) is the source everyone cites; NIST and time.gov for UTC. Eastern is Romeo in standard time and Quebec in daylight time, Central Sierra / Romeo, Mountain Tango / Sierra, Pacific Uniform / Tango: check each. J (Juliett) is not a zone but local time. Service habits differ on 'hours' and on writing a colon: cite a service style source or leave it out. Midnight: 0000 starts a day, 2400 ends one: cite a manual. NATO spelling is Juliett and Alfa. A date-time group example must be fictional.",
     ["index-cards", "cube-timer", "fitbit", "highlighters"],
     [f"{D}/9-line-medevac", f"{D}/11-general-orders", f"{D}/what-is-opsec"])

page("navy-prt-calculator", M, "Fitness tests: Navy PRT calculator", 12100,
     {"navy prt calculator": "12,100 / SD 9", "navy prt standards": "6,600 / SD 8"},
     "mynavyhr.navy.mil, then DA 8-30 sites",
     "Score calculator for the current Physical Readiness Test: push-ups, forearm plank and a cardio event, points per event, the average that gives the category, and the rule that one event below Probationary fails the test. Then what 2026 changed: two cycles a year, failures reset, separation after three failures in four years, and a combat fitness assessment for combat arms ratings. Differs from navy-body-fat-calculator (published later): body composition is one line here with the ratio limit.",
     {"type": "score-calculator", "idea": "Sex, age group, push-ups in 2 minutes, plank time, cardio event (1.5-mile run or 2,000 m row; others only if their full table is confirmed). Result: points and category per event, overall category, pass or fail and why."},
     "Governing documents (secondary: fitnessvolt.com, usamm.com, Military Times, USNI): OPNAVINST 6110.1L CH-1 (July 21, 2026), Guide-5A Physical Readiness Test (December 30, 2025), NAVADMIN 264/25 (December 30, 2025), Guide-1 (August 2026), FY26 PRP FAQ (September 2026). Twelve levels from Outstanding High (100 points) to Probationary (45, the lowest pass). 2026 cycles: January 1 to June 30 and July 1 to December 31: look for a NAVADMIN with the 2027 cycles. Altitude tables above 5,000 feet are separate: say so. usamm.com prints tables copied from Guide-5A but only one row per band: a calculator needs every row. If the complete table cannot be read, calculate only category cut-offs and say it. mynavyhr.navy.mil refuses automated reading. Combat fitness assessment for special warfare and EOD ratings: once a year, sex-neutral; check the name now used." + DOW,
     ["fitbit", "jump-rope", "resistance-bands", "cube-timer"],
     [f"{G}/the-navy-enlisted-advancement-system-has-what-primary-objective", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{D}/11-general-orders"],
     ["air-force-pft-calculator"])

page("how-long-is-cpr-certification-good-for", C, "Outer: CPR cards, validity and renewal", 5400,
     {"how long is cpr certification good for": "5,400 / SD 7"},
     "DA 6-44 blogs and course sellers",
     "Two years for nearly every card, then what the short answer hides: whether the card runs to the end of the month or to the exact day, whether there is any grace period, when you can still take the shorter renewal class, and why an employer may ask for a yearly skills check. One table by provider (American Heart Association, Red Cross, HSI, National Safety Council) and card type. Differs from bls-vs-cpr (published later): that page is about which class to take, this one about dates.",
     {"type": "date-planner", "idea": "Pick the card (AHA BLS, AHA Heartsaver, AHA ACLS or PALS, Red Cross Adult and Pediatric First Aid/CPR/AED, Red Cross BLS, HSI, NSC) and the issue date: last valid day, when to book the renewal (60 days before), and the date from which a full course may be needed."},
     "Official: redcross.org renewal page (two years; renewal class only while the card is still valid or within the window it states). AHA: cpr.heart.org or the AHA eCard and training memos for 'valid through the end of the month'. HSI and NSC: their own pages. Only secondary sources gave the exact-day rule for the Red Cross: verify or leave it out. The date-planner counts exact years, so the 'end of month' rule must be a note in the row, not a wrong date. OSHA: 1910.151 and its Appendix A set no expiry for CPR cards; OSHA letters recommend yearly practice: cite the letter. State rules for childcare, lifeguards or nursing vary: say who to ask. Study material, not medical advice.",
     ["bls-manual", "cpr-face-shield", "first-aid-kit", "tourniquet"],
     [f"{C}/which-of-these-best-describes-the-purpose-for-hands-only-cpr", f"{C}/during-cpr-chest-compression-fraction-should-be-at-least", f"{C}/for-purposes-of-cpr-aed-a-child-is-defined-as-someone-between-which", f"{C}/when-using-a-pocket-mask-where-should-the-rescuer-be-positioned"])

page("coast-guard-ranks", M, "Ranks: Coast Guard ranks, rates and ratings", 2400,
     {"officer ranks in coast guard": "2,400 / SD 5", "coast guard ranks": "family head term"},
     "Quizlet, Reddit, Facebook",
     "The officer ranks in order (the main query), then the enlisted side, where the real confusion is: rank is the grade, rating is the job, rate is both together (BM2 = Boatswain's Mate Second Class). Includes the color groups of non-rates, the missing E-1 to E-3 'petty officer', and warrant officers starting at CWO2. Differs from marine-corps-ranks: the tool decodes ratings and rates, not ranks, and the ranks are a body table without pay columns; one line sends pay questions to the LES guide.",
     {"type": "lookup-finder", "idea": "Decode a Coast Guard rate: 20-25 current rating abbreviations (BM, MK, OS, YN, HS, CS, GM, ME, EM, DC, ET, IT, IS, MST, SK, PA, MU, AMT, AET, AST and any new one) with the full name, what the job does, an example rate written out (BM2, BMC), and where to train."},
     "Rank list: uscg.mil and defense.gov insignia pages, 14 U.S.C. for the grades. Ratings change: check the current official rating list, and whether Force Design 2028 or 2025-2026 ALCOASTs added or merged ratings (a cyber or robotics rating was talked about: include it only with an official source). Coast Guard warrant officers begin at CWO2 (secondary): confirm the top grade in use. forcecom.uscg.mil and mycg.uscg.mil refuse automated reading; content.govdelivery.com carries the ALCOASTs in plain text. The Coast Guard belongs to Homeland Security, not the DoD: the pay table is the same.",
     ["index-cards", "highlighters", "safety-whistle", "cube-timer"],
     [f"{D}/11-general-orders", f"{D}/leave-and-earnings-statement", f"{G}/the-navy-enlisted-advancement-system-has-what-primary-objective"],
     ["marine-corps-ranks"])

page("army-height-and-weight-standards", M, "Body composition: Army standard in force", 14800,
     {"army height and weight standards": "14,800 / SD 9"},
     "weak calculators built on the old tables",
     "There is no Army weight table for serving Soldiers any more. The page gives the rule that replaced it (waist at the navel divided by height, below 0.55, three decimals, not rounded), the largest waist that passes for each height in a table you compute, how a check is run, and what happens after a fail: second team the same duty day, flag, Army Body Composition Program. Differs from army-body-fat-calculator: no body fat percentages here, only a link. Say clearly what this page does not settle: the limits for people who want to enlist.",
     {"type": "formula-calculator", "idea": "Height and waist in inches. Output: ratio cut to three decimals, pass or not, the largest waist that passes at that height, and the next step. Bands: below 0.55 meets the standard; 0.55 and above means a confirmation measurement the same duty day."},
     "Official: ABCP FAQ and two army.mil articles (293753 of July 7, 2026, and 295487), all opened: less than 0.55; .549 passes and .550 fails; screened at least twice per calendar year; recorded on DA Form 5500 and in ATIS; at least 7 days between an AFT or CFT and the screening; commanders may order a check at any time; exemption for pregnant and postpartum Soldiers; applies to USMA and Senior ROTC cadets; no separations until a 180-day review is finished. AR 600-9 (July 16, 2019) still governs the rest until it is rewritten. TIMING: 180 days from July 7, 2026 end around January 3, 2027, before this page goes live: mark the affected sentences and tell the editor to re-check. Recruits: no official source found for how applicants are screened at MEPS now (AR 40-501, the DoD accession instruction 6130.03, USAREC): search again, and if nothing official turns up, say so and send readers to a recruiter. Do not print the old weight table as if it were valid." + DOW,
     ["fitbit", "jump-rope", "resistance-bands", "index-cards"],
     [f"{D}/army-values", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical"],
     ["army-body-fat-calculator"])

page("marine-pft-calculator", M, "Fitness tests: Marine PFT and CFT calculator", 8100,
     {"marine pft calculator (with CFT)": "8,100 / SD 13"},
     "app stores, DA 14-20 sites, Reddit",
     "One calculator for both Marine tests, with the class and the two different pass lines of 2026: the sex- and age-based score for most Marines, and for combat arms specialties the male, age-based tables with at least 210 of 300 on the PFT. Explain why push-ups cap at 70 points and pull-ups do not. Differs from the Air Force, Navy and Army calculators by service; body composition is one line, and marine-corps-height-and-weight-standards (published later) covers it.",
     {"type": "score-calculator", "idea": "Choose PFT or CFT, sex, age group and combat arms yes or no. PFT: pull-ups or push-ups, plank, 3-mile run. CFT: movement to contact, ammunition can lift, maneuver under fire. Result: points per event, total, class, and whether the 210 line applies and is met."},
     "MCO 6100.13A with its latest administrative change (one page cites change 5 of May 28, 2025: check) holds the tables; MARADMIN 613/25 (December 18, 2025) sets the combat arms rule from January 1, 2026: male, age-normed standard and 210 points; Marines below 210 get remedial training and may face reclassification, with no punitive action until more guidance. Classes 235 / 200 / 150 are secondary: confirm, and confirm the minimum for each event. Whether the CFT also has a combat arms line: nothing found, so check MARADMINs of 2026 and the August 31, 2026 instruction, which calls for a yearly combat field test. The list of combat arms specialties is in the MARADMIN: link, do not copy it whole. marines.mil and fitness.marines.mil refuse automated reading; usamm.com and fitnessvolt.com print tables: compare two before using any row. Never interpolate." + DOW,
     ["jump-rope", "resistance-bands", "fitbit", "cube-timer"],
     [f"{D}/11-general-orders", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical"],
     ["marine-corps-ranks", "navy-prt-calculator"])

page("do-osha-10-and-osha-30-cards-expire", O, "Outer: OSHA Outreach cards", 1900,
     {"do osha 10 cards expire / do osha 30 cards expire": "1,900 / SD 9"},
     "course sellers, who gain from saying yes",
     "Federal answer: OSHA prints no expiry date on construction and general industry cards. Then the reason people hear five years: places and employers that only accept a recent card, the five-year limit on replacement cards, and the maritime card, which does expire. A table by place with the statute. Differs from how-long-is-cpr-certification-good-for: that is a dated certification, this is a card without a date and a map of exceptions.",
     {"type": "lookup-finder", "idea": "Where do you work? 14-18 entries: federal rule, New York City (Site Safety Training card), New York State public work, Connecticut public works, Nevada construction, Nevada entertainment industry, Massachusetts, Rhode Island, New Hampshire, Missouri, Pennsylvania (Philadelphia), West Virginia, Miami-Dade, maritime cards, disaster site worker cards, 'my employer or the contract says five years'. Each: does the card run out there, which law, what renews it."},
     "Opened: NYC DOB FAQ of May 2019 (the site safety card expires after five years, and the OSHA training used for it must be from the past five years: check the newer renewal notice). Seen only as a search excerpt of the official page, so open each: New York State DOL: no renewal needed for Article 8 public work (Labor Law 220-h, contracts of $250,000 or more); Connecticut Labor Department: a completion document older than five years when the project starts is not accepted (Conn. Gen. Stat. 31-53b, $100,000 and up, with refresher rules for electricians and plumbers); Missouri Labor Department: cards do not expire (RSMo 292.675). NEVADA TRAP: most sellers still say five years, but SB 233 ended expiry for construction cards on June 10, 2015 (SCATS notice opened). The entertainment industry law of 2017 (NRS 618.9901 onward) is separate and a state FAQ gives five years: read the current NRS 618.9911. OSHA's own FAQ (osha.gov refuses automated reading) limits replacement cards to five years and one per class; find its exact words on expiry. Leave out any place whose statute you cannot read. Not legal advice.",
     ["hard-hat", "safety-glasses", "hi-vis-vest", "ear-plugs"],
     [f"{O}/which-of-the-following-are-safety-and-health-resources-workers-can", f"{O}/guardrails-or-personal-fall-arrest-systems-are-required-on-scaffolds", f"{O}/osha-300-log", f"{O}/how-does-a-well-implemented-safety-and-health-program-affect"],
     ["how-long-is-cpr-certification-good-for"])

page("navy-body-fat-calculator", M, "Body composition: Navy two-step assessment", 6600,
     {"navy body fat calculator": "6,600 / SD 6"},
     "DA 6-14 sites, nearly all with the old neck, waist and hip equation",
     "What the Navy does now: step 1 is the waist-to-height ratio (0.5499 or less is within standards), and only a Sailor at 0.55 or more goes to step 2, a body fat estimate, with limits of 26% for men and 36% for women. Say which equation the current guide uses and why the well-known 'Navy method' found on fitness sites gives another number. Differs from army-body-fat-calculator: in the Army the estimate is gone, in the Navy it is still the second chance. Differs from navy-prt-calculator: no fitness events here.",
     {"type": "formula-calculator", "idea": "Sex, height, waist and weight. Step 1 result with the rounding the guide uses; if it is 0.55 or more, step 2 estimate from the current guide and the limit. A small extra line may show the classic neck, waist, height estimate, labelled 'civilian estimate, not used by the Navy now', only if the equation is confirmed."},
     "Guide-4 Body Composition Assessment (June 26, 2026) and OPNAVINST 6110.1L CH-1 (July 21, 2026), both secondary. TRAP: two secondary pages say step 2 no longer uses neck and hip but tables 2 and 3 of Guide-4, read from 'height minus waist' and body weight. The task sheet assumed the circumference equation: follow the current guide. The classic Hodgdon-Beckett equations are remembered as men = 86.010 x log10(waist - neck) - 70.041 x log10(height) + 36.76 and women = 163.205 x log10(waist + hip - neck) - 97.684 x log10(height) - 78.387 (inches): confirm in the older Guide-4 on netc.navy.mil or a Naval Health Research Center paper before printing. If the new tables cannot be read, let the tool do step 1 and the largest waist that passes, and explain step 2 in words. Rounding reported: waist down and height up to the nearest half inch, ratio cut to four decimals. Performance exemption: Outstanding-Low overall with Excellent-Medium in each event: check. mynavyhr.navy.mil refuses automated reading." + DOW,
     ["fitbit", "resistance-bands", "jump-rope", "index-cards"],
     [f"{G}/the-navy-enlisted-advancement-system-has-what-primary-objective", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{FP}/why-is-it-important-to-create-a-consistent-schedule"],
     ["navy-prt-calculator", "army-body-fat-calculator"])

page("coast-guard-basic-training", M, "Basic training: Coast Guard", 6600,
     {"coast guard basic training": "6,600 / SD 6"},
     "Facebook, Reddit, YouTube, a DA 7 site",
     "Eight weeks at Training Center Cape May, New Jersey: what is officially known about each stage, what a recruit must pass to graduate, and what to have ready before the bus. Mark which week details come from the Coast Guard and which only from news or recruit accounts. Differs from marine-boot-camp-schedule (a dated calendar) and marine-corps-crucible (one event): this page is about being ready to report and to graduate.",
     {"type": "checklist-sorter", "idea": "Ready for Cape May? 12-16 items (swim ability, fitness test events, the required knowledge in the Helmsman, documents, direct deposit, medical and dental records, prescriptions, phone, clothing, jewelry, debts and family plan) sorted into must be done before you ship, will be handled at Cape May, and leave at home, with the source and what to do instead."},
     "Official: gocoastguard.com basic training page (opened): eight weeks, new classes most weeks, entrance fitness test in week 1, assignment wish list at the midpoint with orders about a week later, study The Helmsman. The Cape May pages on forcecom.uscg.mil refuse automated reading: use gocoastguard.com, the Helmsman PDF if it opens, and govdelivery ALCOASTs. New since July 1, 2026: the service-wide Physical Fitness Test under the Physical Readiness Program (ALCOAST 168/26, opened, which gives no scores). Events reported: push-ups, plank and 1.5-mile run on the boat crew standard: confirm the events and the recruit minimums. Do not print old numbers (sit-ups, 12-minute swim) without a 2026 source. Body composition: COMDTINST 1020.8I still applies and the service has not adopted the waist-to-height ratio (ALCOAST 319/26, October 1, 2026, opened). Graduation dates change: link the official page, do not list them.",
     ["jump-rope", "index-cards", "resistance-bands", "fitbit"],
     [f"{D}/11-general-orders", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{D}/leave-and-earnings-statement"],
     ["coast-guard-ranks", "military-time-converter"])

page("types-of-military-discharge", M, "Discipline and separation: discharge types", 8100,
     {"types of military discharge / dishonorable discharge": "8,100 / SD 8"},
     "law firm blogs that sell upgrades",
     "The five discharges people mean plus the two they forget (uncharacterized entry-level separation and an officer's dismissal), who can give each one (command or court-martial), and what each means for VA benefits, in one table with the rule for every cell. The key point most pages miss: a bad conduct discharge from a special court-martial and one from a general court-martial are not treated the same. Differs from authority-to-upgrade-a-discharge (which board decides an upgrade): link to it, do not repeat it.",
     {"type": "decision-path", "idea": "What does this discharge mean for benefits? First the characterization on the DD 214 (honorable, general, other than honorable, bad conduct, dishonorable or dismissal, uncharacterized), for bad conduct which court, then what you want to know (GI Bill, VA health care and compensation, home loan). Result: usually yes, VA decides case by case, or barred, with the law and the next step."},
     "Best source opened: CRS report R48907, 'Military Discharges: Character of Service and Eligibility for VA Benefits', April 15, 2026 (everycrsreport.com): honorable and general bind the VA; the Post-9/11 GI Bill needs honorable; OTH and special court-martial bad conduct are decided case by case; general court-martial bad conduct and dishonorable are barred for nearly everything; mental health, military sexual trauma and some housing help stay open. Law: 38 U.S.C. 101(2), 5303; 38 CFR 3.12 as amended from June 25, 2024 (ecfr.gov opens). Military side: DoDI 1332.14 for enlisted separations and 1332.30 for officers (check the current change and the length of entry-level status: 180 or 365 days), Manual for Courts-Martial, R.C.M. 1003 for punitive discharges. General information, not legal advice; name free help (accredited Veterans Service Organizations). Neutral, respectful wording.",
     ["fireproof-box", "index-cards", "highlighters", "cross-cut-shredder"],
     [f"{G}/authority-to-upgrade-a-discharge-is-approved-by-what-authority", f"{D}/ucmj-article-92", f"{D}/leave-and-earnings-statement"])

page("army-fitness-test-calculator", M, "Fitness tests: Army AFT calculator", 4400,
     {"army aft calculator": "4,400 / SD 14", "army fitness test (head term)": "40,500 / SD 34"},
     "DA 3-18 sites plus nationalguard.com",
     "Score calculator for the Army Fitness Test from the official tables: five events, 60 points in each, 300 in total on the general standard (by sex and age) and 350 on the combat standard (one scale for men and women). Then who falls under which, how often you test, and how the AFT differs from the Combat Field Test that combat specialties also take since 2026. Differs from army-promotion-points (published later): the conversion to promotion points belongs there; differs from army-height-and-weight-standards: a high AFT score no longer excuses anyone from the ratio.",
     {"type": "score-calculator", "idea": "Sex, age group, standard (general or combat), 3-repetition deadlift, hand-release push-ups, sprint-drag-carry, plank and 2-mile run. Result: points per event, total, pass or fail against 300 or 350, the weakest event, and how much more is needed for the next points there."},
     "Official tables: AFT_Scoring_Scales_250601.pdf on army.mil downloads with status 200 and converts to text (columns M|C and F, ages 17-21 to over 62, effective June 1, 2025): build the tool data from this file by script and spot-check 20 cells by eye against the PDF. army.mil/aft for updates (promotion use of the combat standard from January 1, 2026; updated ATP 7-22.01). Army Directive 2025-06 (April 17, 2025); Army Directive 2026-07 (April 17, 2026) added three specialties, 24 in all, and the Combat Field Test (seven tasks in sequence, 30 minutes, pass or fail, once a year, no adverse action in the first 365 days; army.mil article 291880). Regular Army and AGR: two tests a year, or one AFT and one CFT in combat specialties; other reserve soldiers one a year. Check that no newer score table came out." + DOW,
     ["resistance-bands", "jump-rope", "fitbit", "cube-timer"],
     [f"{D}/army-values", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical"],
     ["army-height-and-weight-standards", "marine-pft-calculator"])

page("bls-vs-cpr", C, "Outer: BLS or CPR class", 2900,
     {"bls vs cpr": "2,900 / SD 7"},
     "redcross.org, heart.org, then DA 18-38 training companies",
     "CPR is the skill; BLS is the healthcare-provider course that teaches it with two rescuers, bag-mask ventilation, pulse checks and team roles. The page tells people which class their job accepts, shows the two courses side by side, and names the mistake that costs money: a Heartsaver or lay-rescuer card when a hospital or nursing school wants BLS. Differs from how-long-is-cpr-certification-good-for: no expiry dates here, only a link.",
     {"type": "decision-path", "idea": "Which class do I need? Why you need it (hospital or clinic job, nursing or EMT school, childcare, coach or lifeguard, construction or office first aider, for myself), what the notice says word for word (BLS, healthcare provider, CPR/AED, first aid), and whether a hands-on check is required. Results: BLS, CPR/AED (with first aid), ask before you pay, or Hands-Only practice is enough."},
     "American Heart Association BLS and Heartsaver course pages, Red Cross BLS and Adult and Pediatric First Aid/CPR/AED pages; the 2025 AHA guidelines are current: use them for any rate or ratio. Online-only cards: most employers want a hands-on skills check: cite AHA or OSHA wording. Do not name a class 'OSHA approved': OSHA approves none. Course prices change: leave them out. Study material, not medical advice.",
     ["bls-manual", "cpr-face-shield", "stethoscope", "first-aid-kit"],
     [f"{C}/which-of-these-best-describes-the-purpose-for-hands-only-cpr", f"{C}/what-is-the-preferred-method-for-pulse-check-in-an-infant", f"{C}/how-can-you-increase-chest-compression-fraction-during-a-code", f"{C}/which-team-role-makes-treatment-decisions-and-assigns-roles"],
     ["how-long-is-cpr-certification-good-for"])

page("marine-corps-crucible", M, "Basic training: the Crucible", 4400,
     {"marine corps crucible": "4,400 / SD 7"},
     "Facebook and Quora only",
     "What happens in the 54 hours, in order: the start in the night, the marches, the warrior stations named after Medal of Honor or combat citations, the night events, the final hike and the emblem ceremony, at both depots. A table of the numbers that sources disagree on (miles, meals, hours of sleep) with who says what. Differs from marine-boot-camp-schedule (published later): that page places the Crucible in the calendar; this one goes inside it.",
     {"type": "lookup-finder", "idea": "Crucible explorer: 12-16 stages or stations in order (step-off, day movement course, team obstacle stations, casualty evacuation, night infiltration or resupply, core values talks, sleep, last meal, final hike, emblem ceremony, warrior's breakfast), each with when it comes, what the team does, which value or lesson it trains, and at which depot."},
     "marines.com (opened): 54 hours, 45 miles of marching; it lists the Crucible under two different phases. Navy Medicine and MCRD San Diego stories say 54 hours; about eight hours of sleep and two and a half meals are secondary; other pages say 40, 48 or 55 miles: show the spread. Best detail: Depot Order 1513.8B 'Crucible Order' of MCRD Parris Island and the MCRD San Diego Crucible page (marines.mil hosts refuse automated reading; dvidshub.net stories and photo captions from the depots are public and open). San Diego recruits do it at Edson Range, Camp Pendleton, with the last hike up 'the Reaper'. The warrior's breakfast: no pork in any example. Use a station name only with a source.",
     ["index-cards", "first-aid-kit", "safety-whistle", "highlighters"],
     [f"{D}/11-general-orders", f"{D}/tccc", f"{FP}/why-is-it-important-to-create-a-consistent-schedule"],
     ["marine-corps-ranks", "marine-pft-calculator"])

page("army-hair-regulations", M, "Appearance: Army hair rules", 2900,
     {"army hair regulations": "2,900 / SD 5"},
     "weak pages, many still describing 2021 or 2014",
     "The hair rules in force for women and men, measured in inches, style by style, with the date of each rule so that readers can see which web page is out of date. Only hair: facial hair, nails, makeup and tattoos get one line with the directive. Nothing else on the site covers appearance.",
     {"type": "lookup-finder", "idea": "Is this style allowed? 18-24 styles for women and men (one ponytail, one braid, two braids, bun, locs, cornrows, twists, short sides with a long top, shaved head, fade, line cut into the hair, highlights, unnatural color, extensions, wig, hair past the collar, hair clips, helmet fit, sideburns) with allowed, not allowed or depends, the measurement, the uniform it applies to and the paragraph."},
     "Opened: the army.mil grooming one-page graphic of the 2025 update. Women: ponytail at most 6 inches from the top of the collar, one braided or unbraided ponytail in ACU or APFU, braids, twists, locs and cornrows in a ponytail or up to two braids no wider than 2 inches; short sides with a long top: bulk 2 inches on top and 1 inch at the sides, and then no bun, braid or ponytail; natural colors only; no cut-in designs. Men: bulk 2 inches on top and 1 inch at the sides, no braids, twists, locs or cornrows. Source documents: Army Directive 2025-18 (Appearance, Grooming and ABCP standards), AR 670-1 and DA PAM 670-1 (January 26, 2021), Army Directive 2025-13 on facial hair (July 7, 2025). Check for a 2026 revision of AR 670-1 and for changes after the department-wide grooming memo of September 30, 2025. Religious and medical exemptions exist: name the process neutrally.",
     ["index-cards", "highlighters", "desk-lamp"],
     [f"{D}/army-values", f"{D}/ucmj-article-92", f"{D}/11-general-orders"],
     ["army-height-and-weight-standards"])

page("marine-boot-camp-schedule", M, "Basic training: Marine recruit training calendar", 9900,
     {"marine recruit boot camp": "9,900 / SD 9", "marine boot camp schedule": "1,600 / SD 6"},
     "top 10 not available",
     "Thirteen weeks as a calendar: enter the ship date and see when each phase, the Crucible, Family Day and graduation should fall. The body explains what each phase is for, how Parris Island and San Diego differ, and why a date can slip (receiving days, holidays, being held back). Differs from marine-corps-crucible (inside the 54 hours) and coast-guard-basic-training (readiness): this page is the timeline families search for.",
     {"type": "date-planner", "idea": "Case 1 Parris Island, case 2 San Diego. Date = arrival at the depot. Rows: first training day after receiving, end of each of the four phases, water survival, rifle qualification, Crucible, Family Day (Thursday), graduation (Friday). Notes: 'about', and that the depot's own graduation list decides."},
     "marines.com (opened): 13 weeks and four phases named Foundation, Immersion, Transformation and Transition. Week-level detail: MCRD Parris Island 'Training Summary by Week' and the FY25 training matrix PDF (January 7, 2025), MCRD San Diego training fact sheet; all marines.mil pages refuse automated reading, so check for the same facts on dvidshub.net, marines.com or military.com and say where they come from. The Crucible week is given as 10 or 11 in different sources, and San Diego moved it one week earlier at some point: give a range. Family Day Thursday and graduation Friday are on the Parris Island site (secondary). Look for the FY27 matrix. Offsets are whole days from arrival, so weekday results may be off: tell readers to take the nearest Friday.",
     ["index-cards", "jump-rope", "fitbit", "highlighters"],
     [f"{D}/11-general-orders", f"{D}/leave-and-earnings-statement", f"{D}/common-access-card"],
     ["marine-corps-crucible", "marine-corps-ranks", "marine-pft-calculator"])

page("nco-creed", M, "Creeds and oaths: Army NCO Creed", 40500,
     {"nco creed": "40,500 / SD 21"},
     "weak study sites",
     "The full official text once, then a way to learn it: the three paragraphs and what each is about, the opening letters that board members use (No one is..., Competence is..., Officers of my unit...), the words people drop, and where it comes from. Written for a Soldier facing a promotion or Soldier of the Month board. Differs from airmans-creed (published later): another service, another tool; differs from army-values (seven values, ADP 6-22): link to it.",
     {"type": "quiz-set", "idea": "Fill the gap: 12 lines of the creed with one phrase missing and four close options, in order; each answer names the paragraph and gives a memory cue. Vary the position of the correct option."},
     "Official text: army.mil/values/nco.html (status 200). It is a US government text, so the full wording may be printed once with the source; copy it exactly, character by character, and make every quiz line match it. History: written at Fort Benning in 1973 by a group of NCOs, first printed on a wide scale in 1974 and in a field manual in 1985: check with army.mil or the NCO Journal. Current doctrine that carries it: TC 7-22.7 (check the edition) and ATP 6-22 family. Other services have their own NCO creeds: one line.",
     ["index-cards", "highlighters", "cube-timer", "nc-headphones"],
     [f"{D}/army-values", f"{D}/11-general-orders", f"{G}/the-keys-to-success-in-joint-assignments-are"],
     ["army-hair-regulations"])

page("fire-extinguisher-inspection", O, "Outer: fire safety, inspection and testing", 18100,
     {"fire extinguisher inspection": "18,100 / SD 34, top 10 has DA 7-37", "how often should fire extinguishers be inspected": "1,600 / SD 8"},
     "DA 7-37 service companies",
     "Four different jobs with four intervals: the monthly look anyone can do, the yearly maintenance by a certified person, the six-year internal check, and the hydrostatic test at 5 or 12 years. The body gives the monthly checklist, what the tag must show and the OSHA table by type. Differs from how-to-use-a-fire-extinguisher: no firefighting steps here, only a link.",
     {"type": "date-planner", "idea": "Pick the extinguisher (ABC dry chemical stored pressure, CO2, water or wet chemical, foam or AFFF, cartridge dry chemical, clean agent, non-rechargeable) and the date of manufacture or last test: next monthly look, yearly maintenance, six-year internal maintenance if it applies, hydrostatic test, and end of life for throw-away units."},
     "Opened: 29 CFR 1910.157 on law.cornell.edu: (e)(2) visual inspection monthly, (e)(3) maintenance yearly with a record kept one year after the last entry or the life of the shell, whichever is less, (e)(4) stored pressure dry chemical units with a 12-year test are emptied and maintained every six years, Table L-1 test intervals: 5 years for CO2, water, wetting agent, loaded stream, foam, AFFF and stainless steel dry chemical; 12 years for dry chemical in mild steel, brazed brass or aluminum shells, halon and dry powder. The table does not name kitchen wet chemical (class K) units: take that interval from NFPA 10 or the maker. NFPA 10: the 2026 edition is current and is reported to accept electronic monitoring in place of the 30-day look where the local authority agrees: verify, and note that OSHA's text still says monthly. The 12-year limit for non-rechargeable units is NFPA 10, not OSHA: check. State fire marshals add rules on who may service units.",
     ["marine-extinguisher", "safety-glasses", "hi-vis-vest", "first-aid-kit"],
     [f"{O}/what-is-an-emergency-action-plan", f"{O}/osha-300-log", f"{O}/how-does-a-well-implemented-safety-and-health-program-affect", f"{O}/one-responsibility-of-the-employer-is-to-consider"],
     ["how-to-use-a-fire-extinguisher"])

page("military-alphabet", M, "Shared military knowledge: phonetic alphabet", 165000,
     {"military alphabet": "165,000 / SD 23, top 10 has DA 22, 50 and 38"},
     "weak for the volume",
     "All 26 words with how to say them, the ten figures (tree, fower, fife, niner), and the use people come for: spelling a name or a serial number on the phone or radio. Explains the odd official spellings (Alfa, Juliett), which older alphabet (Able, Baker) people mix in, and the slang that is not official. Chart high on the page, readable on a phone. Differs from military-time-converter, which only uses the letters as time zones.",
     {"type": "lookup-finder", "idea": "Letter and number finder, 36 entries (complete set, so more than 25 is fine): code word, how to say it with the stressed syllable, the pre-1956 word, the letter or number it is confused with, and the time zone it stands for. Preferred tool if a fitting widget exists by then: type a name or code and get it spelled out. No current widget type does that, so ask the editor before building around it."},
     "Official sources: ACP 121 / ACP 125 for military use, FAA Aeronautical Information Manual section 4-2 table (faa.gov) for words and pronunciation, NATO's public alphabet sheet of January 2018 (nato.int), ICAO Annex 10. Spelling Alfa and Juliett is official. Pronunciation of 4, 5 and 9 is fower, fife, niner; FAA and ICAO differ slightly on others: compare. The older alphabet (Able, Baker, Charlie...) was replaced in 1956: check. No drinking slang in the examples. Example names must be invented.",
     ["index-cards", "highlighters", "nc-headphones", "cube-timer"],
     [f"{D}/9-line-medevac", f"{D}/11-general-orders", f"{D}/what-is-opsec"],
     ["military-time-converter"])

page("oath-of-enlistment", M, "Creeds and oaths: oath of enlistment and oath of office", 9900,
     {"oath of enlistment": "9,900 / SD 20", "military oath": "Facebook, Reddit and Quora rank"},
     "Facebook, Reddit, Quora for the military oath",
     "Both oaths in full from the US Code, side by side, and the difference that matters: the enlisted oath names obedience to the President and to officers, the officer oath does not. Then who may give it, swear or affirm, whether 'So help me God' can be left out, the National Guard version, and when it is repeated (reenlistment, commissioning). Differs from nco-creed and airmans-creed: an oath is law and binds; a creed is a statement of values.",
     {"type": "lookup-finder", "idea": "Phrase by phrase: 14-18 phrases from both oaths ('support and defend the Constitution', 'all enemies, foreign and domestic', 'bear true faith and allegiance', 'obey the orders of the President', 'according to regulations and the Uniform Code of Military Justice', 'without any mental reservation or purpose of evasion', 'faithfully discharge the duties of the office') with which oath has it, plain meaning and the law behind it."},
     "10 U.S.C. 502 (uscode.house.gov opens): the enlisted oath, who may administer it (President, Vice President, Secretary of Defense, any commissioned officer, or another person designated by regulation), and the 1962 text; 5 U.S.C. 3331: the oath for officers and federal civilians; 32 U.S.C. 304 and 312: National Guard, which add the state constitution and the governor: read each current text. Public law texts may be printed in full. 'So help me God' may be omitted by a person who affirms: cite a service regulation or DD Form 4. Check amendments of 2025-2026, for example to department names. Stay out of politics: no commentary on current events.",
     ["pocket-constitution", "index-cards", "highlighters", "desk-lamp"],
     [f"{D}/ucmj-article-92", f"{D}/army-values", f"{G}/sf-50"],
     ["nco-creed", "types-of-military-discharge"])

page("air-force-height-and-weight-standards", M, "Body composition: Air Force standard", 2400,
     {"air force height and weight standards": "2,400 / SD 29"},
     "Reddit, Facebook, a DA 8 site; the rule changed",
     "The Air Force does not weigh Airmen against a table: it scores a waist-to-height ratio as 20 of the 100 fitness points, and a ratio of 0.55 or more leads to a body fat check. The page shows the points for each ratio, the waist at each height for the full 20 points and for 0.549, how the waist is measured (midpoint between the ribs and the hip bone, not at the navel as in the Army), and what applicants face at the recruiter. Differs from air-force-pft-calculator: body composition only, with the measuring rules; no push-up or run scores.",
     {"type": "formula-calculator", "idea": "Height and waist in inches, rounded the way the manual says. Output: ratio cut to two decimals, fitness points for it, risk group, whether the body fat check follows, and the waist that would reach the next score."},
     "AFMAN 36-2905 (March 24, 2026) and the AFPC charts of March 17, 2026 (both secondary; af.mil hosts refuse automated reading). Reported: three waist readings, each rounded down to the half inch, averaged and rounded down again; ratio cut to two decimals; 20 points at 0.49 or less, 2.5 points at 0.59, none from 0.60; body fat limits 26% for men and 36% for women in the second step. TRAP: a file marked 'Effective 1 Mar 26' on an ROTC site gives other points (none from 0.54). Use the March 17 chart or a later one and name it; keep the values identical to those on /study-guides/military-standards/air-force-pft-calculator. The Department memo of December 18, 2025 set the measuring method. Applicants: find an airforce.com or recruiting source for entry limits; if none is official, say so." + DOW,
     ["fitbit", "jump-rope", "resistance-bands", "index-cards"],
     [f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{D}/11-general-orders"],
     ["air-force-pft-calculator", "army-height-and-weight-standards"])

page("trir-calculator", O, "Outer: OSHA recordkeeping, incident rates", 1300,
     {"trir calculator": "1,300 / SD 25", "trir family": "about 8,000 in total"},
     "DA 7-22 calculator pages",
     "TRIR = recordable cases x 200,000 / hours worked, with the DART rate next to it and the comparison that makes the number useful: the latest Bureau of Labor Statistics rate for your industry (2025 data, published November 18, 2026). Explains the 200,000, which cases count, why one case ruins the rate of a small firm, and what a client's prequalification form asks. Differs from osha-300-log: that page decides which case is recordable; this one starts from the finished log.",
     {"type": "formula-calculator", "idea": "Recordable cases, DART cases and hours worked. Output: TRIR and DART rate to two decimals, how they compare with the chosen industry's 2025 BLS rate, and how many cases would bring the firm to that rate. Bands: below, near or above the industry rate."},
     "Official: BLS release USDL-26-1712, November 18, 2026 (bls.gov/news.release/OSH.nr0.htm opens): private industry 2025: 2.3 total recordable cases and 0.8 cases with days away per 100 full-time workers; health care and social assistance 3.2; real estate 2.0; transportation equipment manufacturing 2.9. The rates by industry (construction, manufacturing, warehousing, DART) are in Table 1 of the release or the 2025 summary tables: read them there and quote the 2025 column only; bls.gov PDFs and some table pages refuse scripts. Formula: BLS 'How to compute your firm's incidence rate' and OSHA's own guidance. Columns G to J of Form 300 give the cases: G + H + I + J = recordable, H + I = DART. Hours worked exclude leave. OSHA sets no legal TRIR limit: say so. BLS does not publish DART under that name everywhere: 'cases with days away, restriction or transfer'.",
     ["hard-hat", "safety-glasses", "hi-vis-vest", "first-aid-kit"],
     [f"{O}/osha-300-log", f"{O}/how-does-a-well-implemented-safety-and-health-program-affect", f"{O}/which-of-the-following-tactics-can-reduce-the-likelihood-of-injury", f"{O}/what-are-the-main-causes-of-injuries-when-using-forklifts"],
     ["do-osha-10-and-osha-30-cards-expire"])

page("space-force-ranks", M, "Ranks: Space Force", 12100,
     {"space force ranks": "12,100 / SD 30"},
     "Reddit, Facebook, DA 16-67",
     "Specialist 1 to 4, then sergeants, then officers: every rank with grade, abbreviation and insignia in words, and the question behind most searches: what is that in the Army, Navy or Air Force? Says what is different (no 'Airman' titles, no 'Staff Sergeant', E-5 is simply Sergeant) and what is the same as the Air Force. Differs from marine-corps-ranks (address and pay) and coast-guard-ranks (ratings): the tool translates from another service.",
     {"type": "lookup-finder", "idea": "What would I be in the Space Force? 20-25 entries by the title of another service (Army Specialist, Navy Petty Officer 2nd Class, Marine Corporal, Air Force Staff Sergeant, Navy Captain...) with grade, the Space Force title, abbreviation, how to address the person, and the trap (Captain is O-3 in the Space Force and O-6 in the Navy)."},
     "Space Force release on rank names, effective February 1, 2021 (spaceforce.mil refuses automated reading; Air & Space Forces Magazine's 2026 almanac page on rank insignia is a good second source); insignia unveiled September 20, 2021. Enlisted: Specialist 1-4 (E-1 to E-4), Sergeant, Technical Sergeant, Master Sergeant, Senior Master Sergeant, Chief Master Sergeant, Chief Master Sergeant of the Space Force. Officers as in the Air Force, up to General; the Chief of Space Operations is a post, not a rank. Warrant officers: the Air Force brought them back in 2024; check whether the Space Force has any. Abbreviations: Spc1 to Spc4, Sgt, TSgt, MSgt, SMSgt, CMSgt: check. Look for changes in 2026.",
     ["index-cards", "highlighters", "telescope", "cube-timer"],
     [f"{D}/leave-and-earnings-statement", f"{D}/common-access-card", f"{G}/the-keys-to-success-in-joint-assignments-are"],
     ["marine-corps-ranks", "coast-guard-ranks"])

page("airmans-creed", M, "Creeds and oaths: Airman's Creed", 14800,
     {"airmans creed": "14,800 / SD 26"},
     "airforce.com, Wikipedia, Reddit",
     "The full official text once, its four stanzas and what each says, how trainees learn it, and two facts people mix up: it dates from 2007 and replaced the older Air Force creeds, and it is not the NCO creed. For trainees who must recite it in basic training. Differs from nco-creed: that page is a fill-the-gap quiz for a promotion board; here the reader picks the line they are stuck on.",
     {"type": "lookup-finder", "idea": "What comes next? 16-20 entries, one per line of the creed in order. Pick the last line you remember and see the next line, its plain meaning and a cue that links the two. Must not be a quiz-set: the NCO Creed page uses that."},
     "Official text: af.mil or airforce.com, or Air Force Handbook 1 'Airman' (a 2026 edition came out in November 2026, secondary). It is a US government text, so the full wording may be printed once with the source; copy it exactly and count the lines yourself. Introduced in April 2007 by General T. Michael Moseley, replacing the earlier creeds (NCO, senior NCO and others): confirm with an official page. No sign of new wording in 2026: check once more. Guardians do not recite it: check what the Space Force uses before saying anything.",
     ["index-cards", "highlighters", "nc-headphones", "cube-timer"],
     [f"{D}/11-general-orders", f"{D}/army-values", f"{D}/sere-training"],
     ["nco-creed", "oath-of-enlistment", "air-force-pft-calculator"])

page("marine-corps-height-and-weight-standards", M, "Body composition: Marine Corps standard", 2900,
     {"marine corps height and weight standards": "2,900 / SD 28"},
     "Reddit, Instagram; the rule changed in 2026",
     "The Marine Corps has the strictest line of all services: a waist-to-height ratio of 0.52 or less, the same for every Marine, instead of the old height and weight chart. A Marine above it is not failed yet: a body fat evaluation follows, with limits by age and sex and allowances for high fitness scores. The page gives the largest waist per height, the second step and the allowances in one table. Differs from the Army page (no second step, 0.55) and the Air Force page (points): say so in one comparison table, the only one on the site that puts all six services side by side.",
     {"type": "formula-calculator", "idea": "Height, waist, sex and age, and optionally PFT and CFT scores. Output: ratio, pass at 0.52 or go to the body fat evaluation, the body fat limit that applies, and the higher limit if both scores are 250 or 285 and up."},
     "MARADMIN 066/26 (February 26, 2026, effective back to January 1, 2026) and its Change 2 (reported as MARADMIN 073/26, which is said to set the 0.52 line); MCO 6110.3A for the rest. Secondary: Military Times, February 27, 2026: Marines with 285 or more on both PFT and CFT are capped at 26% (men) and 36% (women); 250 on both adds 1%, within the same caps; tape test or bioelectrical impedance decides; evaluated twice a year. The age limits (remembered as men 18 to 21% and women 26 to 29% in four age groups; a later change for women) are NOT confirmed: read the current MCO table, and leave the ages out if you cannot. A later MARADMIN covers recording the data in MCTIMS. A Corps body composition study was planned for 2026: look for its result. Coast Guard for the comparison: still weight, body fat and waist under COMDTINST 1020.8I, waist-to-height under study (ALCOAST 319/26, opened). marines.mil refuses automated reading; dvidshub.net carries the press release." + DOW,
     ["fitbit", "jump-rope", "resistance-bands", "index-cards"],
     [f"{FP}/why-does-a-physically-active-job-not-guarantee-better-physical", f"{FP}/why-is-it-important-to-create-a-consistent-schedule", f"{D}/11-general-orders"],
     ["marine-pft-calculator", "army-height-and-weight-standards", "air-force-height-and-weight-standards", "navy-body-fat-calculator"])

page("army-promotion-points", M, "Career: Army promotion points", 8100,
     {"army promotion points": "8,100 / SD 22"},
     "cutoffscores.com (DA 20)",
     "The 800-point worksheet for sergeant and staff sergeant: the five categories, the cap in each, and what one more school, award or fitness point is worth when a category is already full. For the semi-centralized system only; staff sergeants moving to sergeant first class go before a board. Differs from army-fitness-test-calculator: that page scores the test, this one turns the total into promotion points. Do not publish cutoff scores: they change every month, so link the official list.",
     {"type": "formula-calculator", "idea": "Choose SGT or SSG, enter points per category (weapons, AFT, awards, military education, civilian education). Output: each category cut at its cap, total out of 800, room left per category, and which category still has the most room."},
     "AR 600-8-19 'Enlisted Promotions and Demotions', March 6, 2026, effective April 6, 2026, replacing June 21, 2024 (secondary: fitnessvolt.com, cutoffscores.com; check armypubs.army.mil). Caps reported and adding up to 800: SGT weapons 160, AFT 120, awards 145, military education 240, civilian education 135; SSG weapons 110, AFT 120, awards 165, military education 245, civilian education 160. A Hawaii National Guard annex of 2026 gives the same AFT, awards and education figures for its boards. Paragraphs 3-15 to 3-18 and Table 3-4 (AFT total 300-500 to 1-120 points). The worksheet moved from DA Form 3355 to the system (IPPS-A): check what Soldiers see now. Sub-caps inside military education (resident and online courses): read the regulation. The National Guard uses its own list process: say so. HRC publishes the monthly cutoff scores.",
     ["index-cards", "highlighters", "nc-headphones", "cube-timer"],
     [f"{D}/army-values", f"{D}/leave-and-earnings-statement", f"{G}/the-keys-to-success-in-joint-assignments-are"],
     ["army-fitness-test-calculator", "nco-creed"])

SCHEDULE = json.load(open("tools/gems/schedule.json", encoding="utf8"))
TYPES = {"lookup-finder", "checklist-sorter", "decision-path", "date-planner", "fill-builder", "quiz-set",
         "score-calculator", "formula-calculator", "time-converter"}
order = [f"{p['subject']}/{p['slug']}" for p in P]
older = {p["slug"] for f in ("batch.json", "batch2.json") for p in json.load(open("tools/gems/" + f, encoding="utf8"))}
bad = []
if len(P) != 30 or len(set(order)) != 30:
    bad.append(f"{len(P)} pages, {len(set(order))} different")


def published(link):
    m = re.search(r'^publishAt:\s*"?([^"\r\n]+)', open("src/content" + link + ".md", encoding="utf8").read(), re.M)
    return dt.datetime.fromisoformat(m.group(1).replace("Z", "+00:00"))


for i, p in enumerate(P):
    if p["slug"] in older:
        bad.append(f"{p['slug']}: already in an earlier batch")
    if order[i] not in SCHEDULE:
        bad.append(f"{p['slug']}: not in schedule.json"); continue
    p["publishAt"] = SCHEDULE[order[i]]
    p["position"] = 61 + i
    at = dt.datetime.fromisoformat(p["publishAt"].replace("Z", "+00:00"))
    if i and SCHEDULE.get(order[i - 1], "") >= p["publishAt"]:
        bad.append(f"{p['slug']}: not later than the page before it")
    ref = {x.split("/")[1]: x for x in order[:i]}
    want = p.pop("_batch")
    bad += [f"{p['slug']}: {w} is not published earlier" for w in want if w not in ref]
    p["links_after"] = [f"/study-guides/{ref[w]}" for w in want if w in ref]
    if not 3 <= len(p["links"]) <= 6:
        bad.append(f"{p['slug']}: {len(p['links'])} links")
    for l in p["links"]:
        if not os.path.exists("src/content" + l + ".md"):
            bad.append(f"{p['slug']}: no such page {l}")
        elif published(l) >= at:
            bad.append(f"{p['slug']}: {l} is published later")
    if not 3 <= len(p["products"]) <= 4:
        bad.append(f"{p['slug']}: {len(p['products'])} products")
    if p["tool"]["type"] not in TYPES:
        bad.append(f"{p['slug']}: unknown tool type {p['tool']['type']}")
    if os.path.exists(f"src/content/study-guides/{order[i]}.md") and "--allow-existing" not in sys.argv:
        bad.append(f"{order[i]} already exists")
keys = json.load(open("src/content/products.json", encoding="utf8"))
bad += [f"{p['slug']}: unknown product {k}" for p in P for k in p["products"] if k not in keys]
print("\n".join(bad) or "no problems", f"({len(P)} pages)")
json.dump(P, open("tools/gems/batch3.json", "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
for p in P:
    print(p.get("position"), p.get("publishAt", "")[:16], p["volume"], p["subject"], p["slug"], "|", p["tool"]["type"])
