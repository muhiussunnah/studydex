# StudyDex topical map (Koray Tugberk GUBUR semantic model)

Version 1, 2026-12-15. Every new page gets a place in this map before it is written. Each page states which node it serves, its parent and the pages it links to.

## 1. Frame

| Element | Definition for StudyDex |
|---|---|
| **Source context** | StudyDex is a study app plus a library of answer-first study guides for US mandatory training and certification courses. It earns from Amazon (study and compliance gear) and ads. |
| **Central entity** | US federal and DoD mandatory training: the annual and initial courses employees, service members and contractors must pass (JKO, CDSE, DISA Cyber Awareness, VA TMS, FEMA EMI). |
| **Central search intent** | "Understand the rule well enough to answer the course question and do the job right." Every page gives the verified answer first, then the rule behind it, from the official source. |
| **Core section** | DoD and federal security training (CUI, classification, cyber awareness, insider threat, OPSEC, antiterrorism, SERE, travel card, records). |
| **Outer section** | Healthcare compliance (VA TMS, HIPAA), FEMA IS courses, workplace safety certifications, then the legacy academic subjects. |
| **Monetization bridge** | Each cluster maps to real gear: CAC readers (telework training), shredders (CUI destruction), privacy screens (handling CUI outside the office), fire-resistant boxes, Security+ books. |

**Rule:** the core section gets about 80% of new pages until Google indexes it. Outer pages are only updated, not added, unless a Bing impression query asks for them.

## 2. Core section: DoD and federal security training

Hub URL: `/study-guides/dod-security-training`

### Pillar A: Controlled Unclassified Information (CUI)

Attributes to cover (EAV): definition, legal basis, categories, Basic vs Specified, markings (banner, portion, designation indicator), limited dissemination controls, safeguarding, access (lawful government purpose), destruction, decontrol, misuse and incidents, training frequency, contractor rules (DFARS 7012, NIST 800-171, CMMC), legacy FOUO.

| Node | Type | Status | Main query |
|---|---|---|---|
| What is CUI `dod-security-training/what-is-cui` | Pillar page of the cluster (what do I do with this document) | scheduled 2027-01-27 | what is cui (14,800) |
| CUI Basic vs CUI Specified + Marking Builder | Cluster (tool) | ✅ published | what is cui basic / specified |
| What DoD instruction implements the DoD CUI program | Cluster (dataset) | ✅ published | what dod instruction implements the dod cui program |
| Information may be CUI in accordance with (legal basis) + Is it CUI? authority finder | Cluster (tool) | ✅ published 2026-12-15 | information may be cui in accordance with (8,100) |
| Who is responsible for applying CUI markings | Cluster | live (legacy, upgrade) | who is responsible for applying cui markings |
| Who is responsible for protecting CUI `dod-security-training/who-is-responsible-for-protecting-cui` | Cluster (role finder) | scheduled 2026-12-29 | who is responsible for protecting cui (6,600) |
| What is the goal of destroying CUI `dod-security-training/what-is-the-goal-of-destroying-cui` | Cluster (media destruction finder) | scheduled 2026-12-28 | what is the goal of destroying cui (6,600) |
| Who can decontrol CUI `dod-security-training/who-can-decontrol-cui` | Cluster (decision tool) | scheduled 2026-12-27 | who can decontrol cui (14,800) / who can decontrol controlled unclassified information (14,800) |
| Correct banner marking for unclassified documents with CUI `dod-security-training/correct-banner-marking-for-unclassified-documents-with-cui` | Supportive (banner finder) | scheduled 2026-12-30 | the correct banner marking for unclassified documents with cui (3,600) / cui documents should always have a designation indicator (210) |
| CUI documents must be reviewed according to which procedures | Supportive | live (legacy) | cui documents must be reviewed according to which procedures |
| Examples of CUI `dod-security-training/examples-of-cui` | Cluster (category finder) | scheduled 2027-01-16 | examples of cui include (1,900) |
| Deciding category and markings at creation `dod-security-training/at-the-time-of-creation-of-cui-material` | Supportive (creator tool) | scheduled 2027-01-18 | at the time of creation of cui material (1,600) |
| Purpose of the ISOO CUI Registry `dod-security-training/what-is-the-purpose-of-the-isoo-cui-registry` | Supportive (where-to-look finder) | scheduled 2027-01-21 | what is the purpose of isoo cui registry (1,600) |
| OPSEC as a CUI category `dod-security-training/opsec-is-a-dissemination-control-category-within-the-cui-program` | Contextual bridge to Pillar D (category or control finder) | scheduled 2027-01-25 | opsec is a dissemination control category within the cui program (1,000) |
| CUI vs FOUO, legacy markings | Supportive | planned | fouo vs cui |
| CUI for contractors: CMMC levels, NIST 800-171, DFARS 7012 `dod-security-training/cmmc-level-2-requirements` | Contextual bridge to IT security (decision tool) | scheduled 2027-01-03 | cmmc level 2 (3,600) / cmmc level 1 (1,600) |

### Pillar B: Classified information (EO 13526 / 32 CFR 2001)

Attributes: levels (Confidential, Secret, Top Secret), original vs derivative classification, OCA, security classification guide, markings and authority block, cover sheets (SF 703/704/705), storage and transmission, SCI, compilation, declassification, challenges, sanctions, training.

| Node | Type | Status |
|---|---|---|
| Steps in derivative classification (EXCEPT question) | Cluster | ✅ published |
| What is derivative classification (original vs derivative) `dod-security-training/what-is-derivative-classification` | Cluster (original, derivative or neither) | scheduled 2027-01-13: derivative classification is (4,400) |
| Cover sheets: SF 703 / 704 / 705 | Cluster | live (legacy, merge duplicate pair, upgrade) |
| Transmitting SCI | Cluster | live (legacy; Bing's best page, 21% CTR) |
| Security classification guides `dod-security-training/what-is-a-security-classification-guide` | Supportive (source finder) | scheduled 2026-12-31: what is a security classification guide (12,100) / what is a security classification guide cyber awareness 2026 (2,900) |
| Safeguarding classified information `dod-security-training/classified-information-can-be-safeguarded-by-using` | Cluster (situation finder) | scheduled 2027-01-08: classified information can be safeguarded by using (3,600) |
| Separation of SCI `dod-security-training/how-can-you-identify-the-separation-of-sensitive-compartmented-information` | Supportive (marking decoder) | scheduled 2027-01-02: how can you identify the separation of sensitive compartmented information (4,400) / which of the following describes sensitive compartmented information (390) |
| What is a SCIF `dod-security-training/what-is-a-scif` | Cluster (item finder) | scheduled 2027-01-03: scif (27,100) / scif meaning (12,100) |
| SF 312 nondisclosure agreement `dod-security-training/sf-312` | Supportive (what did I agree to) | scheduled 2027-01-22: sf 312 (3,600) |
| Classification authority block builder | Tool | planned (sibling of the CUI Marking Builder) |

### Pillar B2: Personnel security and clearances

Attributes: eligibility and access, sponsor, SF 86 / eApp, investigation tiers, adjudicative guidelines, continuous vetting, reciprocity, reporting duties. Existing neighbors: tier 3 positions, periodic reinvestigation for Secret, information that must be reported, foreign travel.

| Node | Type | Status |
|---|---|---|
| How to get a security clearance (covers Top Secret) `dod-security-training/how-to-get-a-security-clearance` | Pillar page (route finder) | scheduled 2026-12-31: how get security clearance (9,900) / how to get a security clearance (8,100) |
| SF 86 `dod-security-training/sf-86` | Cluster (look-back date planner) | scheduled 2027-01-02: sf 86 (14,800) / sf 86 form (6,600) |
| How long a clearance lasts `dod-security-training/how-long-does-a-security-clearance-last` | Supportive (date planner) | scheduled 2027-01-05: how long does security clearance last (1,600) / how long is a clearance good for (1,000) |
| Security clearance levels `dod-security-training/security-clearance-levels` | Cluster (job-ad decoder) | scheduled 2027-01-15: secret clearance levels (6,600) |

### Pillar C: Cyber Awareness Challenge

Attributes: spillage, insider threat, social engineering and phishing, removable media, PII/PHI, physical security, telework, mobile devices, home computer security, identity authentication (CAC).

| Node | Type | Status |
|---|---|---|
| Which of the following is true of spillage | Cluster | live (legacy, upgrade) |
| How can you prevent spillage `dod-security-training/how-can-you-prevent-spillage` | Cluster (before-you-send check) | scheduled 2026-12-30: how can you prevent spillage (5,400) / how can you prevent spillage cyber awareness (1,900) |
| Cyber Awareness Challenge: topics and practice drill `dod-security-training/cyber-awareness-challenge` | Pillar page (quiz) | scheduled 2027-01-01: cyber awareness challenge 2026 answers (6,600) / cyber awareness challenge 2026 (5,400) |
| Insider threat programs `dod-security-training/how-do-insider-threat-programs-defend-against-insider-threats` | Pillar inside C (reporting tool) | scheduled 2026-12-27: how do insider threat programs defend against insider threats (6,600) / what is insider threat (1,900) |
| Insider threat indicators; harm to national security `dod-security-training/which-of-the-following-is-a-potential-insider-threat-indicator` | Cluster (is this an indicator) | scheduled 2027-01-11: which of the following is a potential insider threat indicator (5,400) / how does an insider threat harm national security (3,600) |
| Foreign intelligence entity threats `dod-security-training/foreign-intelligence-entity-threats` | Cluster, bridge to D (report-it check) | scheduled 2027-01-06: what are some examples of foreign intelligence entity threats (3,600) / counterintelligence awareness and reporting course for dod (1,900) |
| Common Access Card and CAC reader setup `dod-security-training/common-access-card` | Supportive, commercial bridge (problem fixer) | scheduled 2027-01-05: common access card (12,100) / cac card (12,100) |
| What is PII `it-cybersecurity/what-is-pii` | Cluster, hub of the privacy attribute (is it PII finder) | scheduled 2027-01-13: personally identifiable information (33,100) |
| DD Form 2875 system access request `dod-security-training/dd-form-2875` | Supportive (block-by-block finder) | scheduled 2027-01-24: dd form 2875 (2,400) |
| DBIDS and base access `dod-security-training/dbids` | Cluster, bridge to physical security (gate route finder) | scheduled 2027-01-17: dbids (8,100) |

### Pillar D: OPSEC, Antiterrorism Level 1, SERE 100.2

| Node | Type | Status |
|---|---|---|
| What is OPSEC: meaning, 5-step process, CALI + OPSEC post checker | Pillar page (tool) | ✅ published 2026-12-15 | opsec meaning / opsec mean / what is opsec (~39K family) |
| OPSEC cycle, purpose, countermeasures `dod-security-training/which-of-the-following-are-included-in-the-opsec-cycle` | Cluster (step quiz) | scheduled 2027-01-14 | which of the following are included in the opsec cycle (3,600) |
| Individual antiterrorism plan and AT Level 1 `dod-security-training/individual-antiterrorism-plan` | Cluster (plan check) | scheduled 2027-01-04: individual antiterrorism plan (5,400) / level 1 antiterrorism training (1,300) |
| FPCON levels `dod-security-training/fpcon-levels` | Cluster (what changes for me) | scheduled 2027-01-20 | force protection level (5,400) / fpcon levels (5,400) |
| SERE training levels and SERE 100.2 `dod-security-training/sere-training` | Pillar page (level finder) | scheduled 2027-01-07: sere training (18,100) / sere training for civilians (1,600) |
| General orders by branch `dod-security-training/11-general-orders` | Supportive (quiz) | scheduled 2027-01-09: 11 general orders (5,400) / general orders marines (8,100) |
| 9-line MEDEVAC request `dod-security-training/9-line-medevac` | Supportive, bridge to first aid (request builder) | scheduled 2027-01-08: 9 line medevac (8,100) / 9 line medevac card (2,400) |
| ISOPREP and personnel recovery paperwork `dod-security-training/isoprep` | Supportive to SERE (travel check) | scheduled 2027-01-24 | isoprep (3,600) |
| TCCC tiers, phases and MARCH `dod-security-training/tccc` | Supportive, bridge to first aid (tier finder) | scheduled 2027-01-16 | tccc (8,100) |
| UCMJ Article 92 `dod-security-training/ucmj-article-92` | Supportive: what happens when an order or regulation is not followed (offense finder) | scheduled 2027-01-21 | ucmj article 92 (3,600) |
| Army Values `dod-security-training/army-values` | Supportive, recruit knowledge (value quiz) | scheduled 2027-01-23 | army values (8,100) |

### Military standards and recruit knowledge (cluster next to Pillar D)

Hub URL: `/study-guides/military-standards`. It grew out of the recruit-knowledge pages of Pillar D (general orders, Army Values, UCMJ Article 92), which stay where they are; the hub links to them.

Why it is core: the same readers (recruits, service members, reservists) meet these rules in the same weeks as SERE 100.2 and the Cyber Awareness Challenge. Source context stays the same: the current regulation first, then a tool that applies it.

Attributes to cover (EAV): service, regulation and date, who it applies to, sex and age scale, minimum, measurement method, consequence of a fail, grade, rate and rating, form of address, insignia, training phase, official wording.

**Rule for this cluster:** one page per service and attribute. A fitness page gives the score, a body composition page gives the measurement; neither repeats the other's table. Every page names the regulation it was checked against, because most of these rules changed in 2026.

#### Fitness tests

| Node | Type | Status | Main query |
|---|---|---|---|
| Air Force PFT (PFRA) calculator `military-standards/air-force-pft-calculator` | Cluster (score calculator) | scheduled 2027-01-26 | air force pft calculator (14,800) |
| Army Fitness Test calculator `military-standards/army-fitness-test-calculator` | Cluster (score calculator) | scheduled 2027-02-02 | army aft calculator (4,400) / army fitness test (40,500) |
| Navy PRT calculator `military-standards/navy-prt-calculator` | Cluster (score calculator) | scheduled 2027-01-29 | navy prt calculator (12,100) / navy prt standards (6,600) |
| Marine PFT and CFT calculator `military-standards/marine-pft-calculator` | Cluster (score calculator) | scheduled 2027-01-31 | marine pft calculator (8,100) |

#### Body composition

| Node | Type | Status | Main query |
|---|---|---|---|
| Army height and weight standards (waist-to-height rule in force) `military-standards/army-height-and-weight-standards` | Cluster (screening calculator) | scheduled 2027-01-30 | army height and weight standards (14,800) |
| Army body fat calculator (retired tape test) `military-standards/army-body-fat-calculator` | Supportive to the Army standard (formula calculator) | scheduled 2027-01-27 | army body fat calculator (18,100) |
| Navy body fat calculator (two-step assessment) `military-standards/navy-body-fat-calculator` | Cluster (formula calculator) | scheduled 2027-02-01 | navy body fat calculator (6,600) |
| Air Force height and weight standards `military-standards/air-force-height-and-weight-standards` | Cluster (ratio and points calculator) | scheduled 2027-02-07 | air force height and weight standards (2,400) |
| Marine Corps height and weight standards (compares all services) `military-standards/marine-corps-height-and-weight-standards` | Cluster (screening calculator) | scheduled 2027-02-09 | marine corps height and weight standards (2,900) |

#### Ranks

| Node | Type | Status | Main query |
|---|---|---|---|
| Marine Corps ranks `military-standards/marine-corps-ranks` | Cluster (rank and pay finder) | scheduled 2027-01-26 | marine corps ranks (5,400) / usmc rank and pay (2,900) |
| Coast Guard ranks, rates and ratings `military-standards/coast-guard-ranks` | Cluster (rate decoder) | scheduled 2027-01-30 | officer ranks in coast guard (2,400) |
| Space Force ranks `military-standards/space-force-ranks` | Cluster (equivalent rank finder) | scheduled 2027-02-08 | space force ranks (12,100) |

#### Basic training

| Node | Type | Status | Main query |
|---|---|---|---|
| Marine boot camp schedule `military-standards/marine-boot-camp-schedule` | Cluster (date planner) | scheduled 2027-02-04 | marine recruit boot camp (9,900) / marine boot camp schedule (1,600) |
| Marine Corps Crucible `military-standards/marine-corps-crucible` | Supportive to the Marine schedule (stage explorer) | scheduled 2027-02-03 | marine corps crucible (4,400) |
| Coast Guard basic training `military-standards/coast-guard-basic-training` | Cluster (readiness check) | scheduled 2027-02-01 | coast guard basic training (6,600) |

#### Shared knowledge and creeds

| Node | Type | Status | Main query |
|---|---|---|---|
| Military alphabet `military-standards/military-alphabet` | Cluster (letter and number finder) | scheduled 2027-02-06 | military alphabet (165,000) |
| Military time converter `military-standards/military-time-converter` | Cluster (time converter) | scheduled 2027-01-28 | 18 00 military time (40,500) |
| NCO Creed `military-standards/nco-creed` | Supportive (fill-the-gap quiz) | scheduled 2027-02-05 | nco creed (40,500) |
| Airman's Creed `military-standards/airmans-creed` | Supportive (next-line finder) | scheduled 2027-02-08 | airmans creed (14,800) |

#### Service rules, oath and career

| Node | Type | Status | Main query |
|---|---|---|---|
| Types of military discharge `military-standards/types-of-military-discharge` | Cluster, bridge to Pillar E benefits and to UCMJ Article 92 (benefit decision path) | scheduled 2027-02-02 | types of military discharge / dishonorable discharge (8,100) |
| Army hair regulations `military-standards/army-hair-regulations` | Supportive (style finder) | scheduled 2027-02-04 | army hair regulations (2,900) |
| Oath of enlistment and oath of office `military-standards/oath-of-enlistment` | Supportive (phrase finder) | scheduled 2027-02-06 | oath of enlistment (9,900) |
| Army promotion points `military-standards/army-promotion-points` | Cluster, career (points estimator) | scheduled 2027-02-09 | army promotion points (8,100) |

Still open: Army and Navy ranks, Air Force ranks, Army basic training, Navy boot camp, Coast Guard fitness test (wait for the published tables), ASVAB scores.

### Pillar E: Other DoD and federal annual training

GTCC travel card benefit page `dod-security-training/which-item-is-a-benefit-of-using-the-travel-card` (scheduled 2026-12-28), Joint Travel Regulations `dod-security-training/joint-travel-regulations` (scheduled 2027-01-12), reading an LES `dod-security-training/leave-and-earnings-statement` (scheduled 2027-01-19), SF 50 `government-civics/sf-50` (scheduled 2027-01-15), FOIA `government-civics/what-is-foia` (scheduled 2027-01-17). Still open: records management, No FEAR Act, ethics, VHA privacy and integrity (VA TMS, strong Bing demand), HIPAA for federal staff.

### Batch 4 (February 10 to March 31, 2027): core additions

Most remaining DoD course questions are under 1,000 searches or SD 20-25, so this batch follows the same reader into pay, awards, justice, federal employment and benefits.

#### Awards and decorations

Military standards, open since Pillar D: official pages rarely rank, shops and forums do. `military-ribbons` is the hub; each medal page answers who qualifies and who approves, not the rack order.

| Node | Type | Status | Main query |
|---|---|---|---|
| `military-standards/military-ribbons` | Hub of the group | scheduled 2027-02-10 | military ribbons (3,600 / SD 10) |
| `military-standards/combat-action-badge` | Cluster | scheduled 2027-02-14 | combat action badge (110,000 / SD 17) |
| `military-standards/presidential-unit-citation` | Cluster | scheduled 2027-02-17 | presidential unit citation (18,100 / SD 14) |
| `military-standards/gwot-service-medal` | Cluster | scheduled 2027-02-19 | gwot service medal (9,900 / SD 14) |
| `military-standards/army-service-ribbon` | Cluster | scheduled 2027-02-28 | army service ribbon (6,600 / SD 13) |
| `military-standards/army-achievement-medal` | Cluster | scheduled 2027-03-05 | army achievement medal (5,400 / SD 13) |
| `military-standards/purple-heart-award` | Cluster | scheduled 2027-03-07 | purple heart award (12,100 / SD 18) |
| `military-standards/army-good-conduct-medal` | Cluster | scheduled 2027-03-12 | army good conduct medal (5,400 / SD 16) |
| `military-standards/usmc-ribbons` | Cluster | scheduled 2027-03-16 | usmc ribbons (4,400 / SD 16) |
| `military-standards/navy-cross` | Cluster | scheduled 2027-03-26 | navy cross (6,600 / SD 19) |

#### Uniforms

`asu-army-uniform` = which uniform and until when; `agsu-uniform` = where each item goes, in inches.

| Node | Type | Status | Main query |
|---|---|---|---|
| `military-standards/marine-dress-blues` | Hub of the group | scheduled 2027-02-23 | marine dress blues (27,100 / SD 19) |
| `military-standards/asu-army-uniform` | Cluster | scheduled 2027-02-25 | asu army uniform (22,200 / SD 19) |
| `military-standards/agsu-uniform` | Cluster | scheduled 2027-03-22 | agsu (9,900 / SD 17) |

#### Pay, moves and service life

Bridge from `leave-and-earnings-statement` and `joint-travel-regulations`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `military-standards/military-pay-calculator` | Hub of the group | scheduled 2027-02-12 | military pay calculator (60,500 / SD 20) |
| `veterans-benefits/skillbridge-program` | Cluster | scheduled 2027-03-04 | skillbridge program (3,600 / SD 12) |
| `dod-security-training/per-diem-calculator` | Cluster | scheduled 2027-03-08 | calculate per diem (4,400 / SD 15) |
| `military-standards/what-is-a-pcs` | Cluster | scheduled 2027-03-13 | what is a pcs (6,600 / SD 18) |
| `military-standards/apo-address` | Cluster | scheduled 2027-03-23 | apo address (4,400 / SD 17) |
| `dod-security-training/tdy-meaning` | Cluster | scheduled 2027-03-30 | military tdy meaning (3,600 / SD 16) |

#### Military justice

Next to `ucmj-article-92` and `types-of-military-discharge`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `military-standards/court-martial` | Hub of the group | scheduled 2027-02-11 | court martial (18,100 / SD 14) |
| `military-standards/article-15` | Cluster | scheduled 2027-03-18 | article 15 military (4,400 / SD 16) |
| `military-standards/awol` | Cluster | scheduled 2027-03-31 | awol in the military (1,900 / SD 12) |

#### Shared military knowledge

`zulu-time` owns the live clock and the date-time group; `military-time-converter` keeps the 24-hour chart.

| Node | Type | Status | Main query |
|---|---|---|---|
| `boating-license/port-and-starboard` | Hub of the group | scheduled 2027-02-25 | port and starboard on a boat (9,900 / SD 14) |
| `military-standards/asvab-score-range` | Cluster | scheduled 2027-03-03 | asvab score range (8,100 / SD 18) |
| `military-standards/zulu-time` | Cluster | scheduled 2027-03-10 | zulu time now (22,200 / SD 20) |
| `military-standards/nautical-flags` | Cluster | scheduled 2027-03-20 | nautical flags (6,600 / SD 16) |
| `military-standards/how-to-fold-a-flag` | Cluster | scheduled 2027-03-28 | how to fold a flag (4,400 / SD 19) |

#### JROTC and ROTC

High school and college cadets; bridge to `nco-creed` and `oath-of-enlistment`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `military-standards/what-is-jrotc` | Hub of the group | scheduled 2027-03-27 | what does jrotc stand for (3,600 / SD 15) |
| `military-standards/cadet-creed` | Cluster | scheduled 2027-03-29 | rotc creed (3,600 / SD 14) |
| `military-standards/jrotc-ranks` | Cluster | scheduled 2027-03-30 | cadet ranks (1,900 / SD 15) |

#### Classified access and clearances

Pillar B and B2.

| Node | Type | Status | Main query |
|---|---|---|---|
| `dod-security-training/polygraph-examination` | Hub of the group | scheduled 2027-02-22 | polygraph examination (14,800 / SD 15) |
| `dod-security-training/required-to-access-classified-information` | Cluster | scheduled 2027-03-11 | which of the following is required to access classified information (2,900 / SD 5) |

#### Alert levels

Next to `fpcon-levels`; one system per page.

| Node | Type | Status | Main query |
|---|---|---|---|
| `dod-security-training/defcon-levels` | Hub of the group | scheduled 2027-02-27 | defcon levels today (5,400 / SD 13) |
| `dod-security-training/cpcon-levels` | Cluster | scheduled 2027-03-31 | under which cyberspace protection condition (1,900 / SD 16) |

#### Cyber Awareness and IT security

Pillar C.

| Node | Type | Status | Main query |
|---|---|---|---|
| `it-cybersecurity/social-engineering` | Hub of the group | scheduled 2027-02-16 | social engineering (14,800 / SD 13) |
| `it-cybersecurity/call-spoofing` | Cluster | scheduled 2027-03-01 | call spoofing (14,800 / SD 15) |
| `it-cybersecurity/poam` | Cluster | scheduled 2027-03-06 | poam (5,400 / SD 12) |
| `it-cybersecurity/password-strength-test` | Cluster | scheduled 2027-03-14 | password strength test (5,400 / SD 12) |
| `dod-security-training/dod-safe` | Cluster | scheduled 2027-03-17 | dod safe drop off (2,900 / SD 18) |
| `it-cybersecurity/information-system-security-officer` | Cluster | scheduled 2027-03-21 | information system security officer (6,600 / SD 17) |

#### Export control and contractors

Bridge from CUI and `cmmc-level-2-requirements`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `dod-security-training/itar-regulations` | Hub of the group | scheduled 2027-02-13 | itar regulations (22,200 / SD 14) |
| `dod-security-training/cage-code` | Cluster | scheduled 2027-02-20 | cage code (8,100 / SD 12) |
| `dod-security-training/eccn` | Cluster | scheduled 2027-03-24 | eccn (3,600 / SD 12) |

#### Federal employment

Pillar E, next to `sf-50`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `government-civics/fers-retirement` | Hub of the group | scheduled 2027-02-15 | fers retirement (12,100 / SD 11) |
| `government-civics/fers-retirement-calculator` | Cluster | scheduled 2027-02-21 | fers retirement calculator (12,100 / SD 23) |
| `government-civics/gs-pay-calculator` | Cluster | scheduled 2027-02-26 | gs pay scale 2026 with locality calculator (1,900 / SD 8) |
| `government-civics/protected-veteran` | Cluster | scheduled 2027-03-02 | what is a protected veteran (8,100 / SD 18) |
| `government-civics/sdvosb` | Cluster | scheduled 2027-03-27 | sdvosb (2,900 / SD 13) |
| `government-civics/no-fear-act` | Cluster | scheduled 2027-03-29 | no fear act (1,900 / SD 20) |

#### Veterans benefits

New subject `veterans-benefits`, bridged from `types-of-military-discharge`. `va-math-calculator` is the hub. Rating pages read 38 CFR Part 4; no medical or legal advice.

| Node | Type | Status | Main query |
|---|---|---|---|
| `veterans-benefits/va-math-calculator` | Hub of the group | scheduled 2027-02-18 | va math calculator (2,900 / SD 14) |
| `veterans-benefits/tdiu` | Cluster | scheduled 2027-02-24 | tdiu (5,400 / SD 12) |
| `veterans-benefits/migraine-va-rating` | Cluster | scheduled 2027-03-09 | migraine va rating (8,100 / SD 16) |
| `veterans-benefits/aid-and-attendance` | Cluster | scheduled 2027-03-15 | aid and attendance (2,900 / SD 11) |
| `veterans-benefits/gerd-va-rating` | Cluster | scheduled 2027-03-19 | gerd va rating (5,400 / SD 13) |
| `veterans-benefits/yellow-ribbon-program` | Cluster | scheduled 2027-03-25 | yellow ribbon program (5,400 / SD 16) |
| `veterans-benefits/va-certificate-of-eligibility` | Cluster | scheduled 2027-03-28 | va certificate of eligibility (5,400 / SD 16) |

## 3. Outer section

- **FEMA EMI IS courses** (IS-100, 200, 700, 800): low volume per Ubersuggest, but it is a contextual bridge from the core section. Three ICS/NIMS definition pages with real demand: `fema-ics-nims/how-many-nims-management-characteristics-are-there` (scheduled 2027-01-01), `fema-ics-nims/the-incident-command-system-ics-is` (scheduled 2027-01-04), `fema-ics-nims/which-nims-component-includes-the-incident-command-system` (scheduled 2027-01-07). Pillar page `fema-ics-nims/what-is-nims` (scheduled 2027-01-11) and course page `fema-ics-nims/fema-is-100` (scheduled 2027-01-19).
- **Workplace safety certifications** (OSHA, food handler, first aid and CPR, boating, DMV). New in the January 2027 batch: `osha-safety/osha-300-log` (scheduled 2026-12-29), `osha-safety/what-is-an-emergency-action-plan` (scheduled 2027-01-09), `food-safety/what-is-tcs-food` (scheduled 2027-01-10). Second half of January 2027: `osha-safety/ghs-pictograms` (scheduled 2027-01-12), `osha-safety/what-are-bloodborne-pathogens` (scheduled 2027-01-22), `osha-safety/exposure-control-plan` (scheduled 2027-01-23), `osha-safety/standard-precautions-vs-universal-precautions` (scheduled 2027-01-25), `food-safety/cross-contamination` (scheduled 2027-01-14), `food-safety/haccp-plan` (scheduled 2027-01-20). From late January 2027: `osha-safety/how-to-use-a-fire-extinguisher` (scheduled 2027-01-28), `osha-safety/do-osha-10-and-osha-30-cards-expire` (scheduled 2027-01-31), `osha-safety/fire-extinguisher-inspection` (scheduled 2027-02-05), `osha-safety/trir-calculator` (scheduled 2027-02-07, supportive to `osha-300-log`), and for first aid `first-aid-cpr/how-long-is-cpr-certification-good-for` (scheduled 2027-01-29) and `first-aid-cpr/bls-vs-cpr` (scheduled 2027-02-03).
- **HIPAA**: `health-medicine/hipaa-training-for-medical-couriers` (scheduled 2027-01-06), `health-medicine/hipaa-violation-examples` (scheduled 2027-01-10), `health-medicine/protected-health-information` (scheduled 2027-01-18).
- **Academic subjects** (math, sciences, finance and so on): no new pages. Update only, and decide on the Google-only noindex test (AUDIT-AND-PLAN section 6.4).

### Batch 4 (February 10 to March 31, 2027): outer additions

#### HIPAA and research ethics

Mandatory staff training.

| Node | Type | Status | Main query |
|---|---|---|---|
| `health-medicine/hipaa-meaning` | Hub of the group | scheduled 2027-02-10 | hipaa means (40,500 / SD 16) |
| `health-medicine/business-associate-agreement` | Cluster | scheduled 2027-02-14 | business associate agreement (27,100 / SD 14) |
| `research-ethics-citi/good-clinical-practice` | Cluster | scheduled 2027-03-13 | good clinical practice (135,000 / SD 15) |

#### Workplace safety

OSHA training.

| Node | Type | Status | Main query |
|---|---|---|---|
| `osha-safety/what-is-ppe` | Hub of the group | scheduled 2027-02-23 | what is ppe (14,800 / SD 20) |
| `osha-safety/types-of-forklifts` | Cluster | scheduled 2027-03-02 | types of forklifts (6,600 / SD 12) |
| `osha-safety/hierarchy-of-controls` | Cluster | scheduled 2027-03-09 | hierarchy of controls (8,100 / SD 19) |
| `osha-safety/what-is-an-arc-flash` | Cluster | scheduled 2027-03-14 | what is an arc flash (6,600 / SD 13) |
| `osha-safety/handrail-height` | Cluster | scheduled 2027-03-21 | deck handrail height (6,600 / SD 12) |
| `osha-safety/what-does-sds-stand-for` | Cluster | scheduled 2027-03-23 | what does sds stand for (4,400 / SD 14) |
| `osha-safety/safety-topics-for-work` | Cluster | scheduled 2027-03-25 | safety topics (6,600 / SD 18) |

#### Laboratory and radiation safety

Lives in `osha-safety`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `osha-safety/fume-hood` | Hub of the group | scheduled 2027-02-18 | fume hood (12,100 / SD 12) |
| `osha-safety/autoclave-sterilization` | Cluster | scheduled 2027-03-07 | autoclave sterilization (8,100 / SD 14) |
| `osha-safety/radiation-safety-officer` | Cluster | scheduled 2027-03-18 | what is radiation safety officer (18,100 / SD 19) |

#### Transportation safety

New subject `transportation-safety` (49 CFR licence and compliance training).

| Node | Type | Status | Main query |
|---|---|---|---|
| `transportation-safety/what-is-hazmat` | Hub of the group | scheduled 2027-02-11 | hazmat (27,100 / SD 14) |
| `transportation-safety/what-is-a-twic-card` | Cluster | scheduled 2027-02-13 | what is a twic card (14,800 / SD 9) |
| `transportation-safety/what-is-a-commercial-motor-vehicle` | Cluster | scheduled 2027-02-17 | what is commercial motor vehicle (9,900 / SD 14) |
| `transportation-safety/dot-number` | Cluster | scheduled 2027-02-22 | dot number (9,900 / SD 13) |
| `transportation-safety/cdl-permit-test-questions` | Cluster | scheduled 2027-02-24 | questions on cdl permit test (14,800 / SD 14) |
| `transportation-safety/dot-inspection` | Cluster | scheduled 2027-03-03 | dot inspection (5,400 / SD 12) |
| `transportation-safety/class-a-vs-class-b-cdl` | Cluster | scheduled 2027-03-05 | class a and class b cdl (14,800 / SD 19) |
| `transportation-safety/eldt` | Cluster | scheduled 2027-03-11 | eldt (4,400 / SD 12) |
| `transportation-safety/hazmat-practice-test` | Cluster | scheduled 2027-03-15 | hazmat practice test (6,600 / SD 12) |
| `transportation-safety/what-is-gvwr` | Cluster | scheduled 2027-03-17 | what does gvwr mean (4,400 / SD 16) |
| `transportation-safety/dot-physical-requirements` | Cluster | scheduled 2027-03-24 | dot physical requirements (2,900 / SD 12) |

#### EMS and first aid

Course content only, no medical advice.

| Node | Type | Status | Main query |
|---|---|---|---|
| `first-aid-cpr/good-samaritan-law` | Hub of the group | scheduled 2027-02-12 | good samaritan law (22,200 / SD 13) |
| `first-aid-cpr/rule-of-nines` | Cluster | scheduled 2027-02-15 | rule of nines (33,100 / SD 20) |
| `first-aid-cpr/degrees-of-burns` | Cluster | scheduled 2027-02-19 | 4 degree burn (22,200 / SD 15) |
| `first-aid-cpr/emt-vs-paramedic` | Cluster | scheduled 2027-02-21 | paramedic versus emt (27,100 / SD 16) |
| `first-aid-cpr/recovery-position` | Cluster | scheduled 2027-02-27 | recovery position (18,100 / SD 15) |
| `first-aid-cpr/what-is-an-aed` | Cluster | scheduled 2027-03-06 | what is aed defibrillator (14,800 / SD 16) |
| `first-aid-cpr/avpu` | Cluster | scheduled 2027-03-08 | avpu (8,100 / SD 15) |
| `first-aid-cpr/how-to-become-an-emt` | Cluster | scheduled 2027-03-12 | how to become an emt (9,900 / SD 15) |
| `first-aid-cpr/emergency-medical-responder` | Cluster | scheduled 2027-03-16 | emergency medical responder (40,500 / SD 17) |
| `first-aid-cpr/glasgow-coma-scale-calculator` | Cluster | scheduled 2027-03-22 | glasgow coma scale calculator (3,600 / SD 13) |

#### Healthcare staff training

Annual competencies; lives in `anatomy-nursing`.

| Node | Type | Status | Main query |
|---|---|---|---|
| `anatomy-nursing/morse-fall-scale` | Hub of the group | scheduled 2027-02-16 | morse fall scale (12,100 / SD 11) |
| `anatomy-nursing/braden-scale` | Cluster | scheduled 2027-02-28 | braden scale (40,500 / SD 16) |
| `anatomy-nursing/rights-of-medication-administration` | Cluster | scheduled 2027-03-04 | 5 rights of medication administration (8,100 / SD 14) |
| `anatomy-nursing/order-of-draw` | Cluster | scheduled 2027-03-19 | order of draw (18,100 / SD 19) |
| `anatomy-nursing/hospital-codes` | Cluster | scheduled 2027-03-26 | hospital codes (14,800 / SD 20) |

#### Emergency management

FEMA and public safety communication.

| Node | Type | Status | Main query |
|---|---|---|---|
| `fema-ics-nims/shelter-in-place` | Hub of the group | scheduled 2027-02-20 | shelter in place (9,900 / SD 15) |
| `fema-ics-nims/10-codes` | Cluster | scheduled 2027-02-26 | 10 codes (9,900 / SD 13) |
| `fema-ics-nims/fema-is-classes` | Cluster | scheduled 2027-03-20 | fema is classes (6,600 / SD 15) |

#### Food safety

Food handler training.

| Node | Type | Status | Main query |
|---|---|---|---|
| `food-safety/temperature-danger-zone` | Hub of the group | scheduled 2027-03-01 | food danger zone (8,100 / SD 20) |
| `food-safety/servsafe-practice-questions` | Cluster | scheduled 2027-03-10 | servsafe practice questions (14,800 / SD 17) |

## 4. Internal linking rules

1. Every cluster page links up to its pillar hub and across to 2-4 sibling clusters with descriptive anchors (the question itself, not "click here").
2. Every pillar links down to all its clusters.
3. Legacy pages in the same attribute link to the new cluster page in the first 3 paragraphs.
4. Contextual bridges (for example CUI → NIST 800-171 → IT security) link only when the sentence talks about both entities.
5. Product boxes never replace an internal link; they sit in the section where the gear is used.

## 5. Publishing order

1. Finish Pillar A (CUI): 4 pages.
2. Pillar C insider threat and spillage: 4 pages (highest volumes after CUI).
3. Pillar B upgrades: merge the cover sheet duplicates, add the authority block tool.
4. Pillar D (SERE, AT Level 1, OPSEC): Bing already sends traffic here.
   Then the military standards cluster next to it (23 pages from 2027-01-26): calculators first, creeds and career last.
5. Pillar E (VA TMS, GTCC) upgrades.

Pace: 0-3 pages a day at irregular times, each with a non-commodity element, a diagram and an infographic.
