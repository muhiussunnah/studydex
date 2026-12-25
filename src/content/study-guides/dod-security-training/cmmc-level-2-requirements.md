---
title: "CMMC Level 2 Requirements: The 110 Controls, Scoring and Current Status"
slug: "cmmc-level-2-requirements"
subject: "dod-security-training"
volume: 3600
answer: "CMMC Level 2 requires all 110 security requirements in NIST SP 800-171 Revision 2, for DoD contractors that handle CUI. A self-assessment or a third-party assessment (C3PAO) checks them every three years, with a yearly affirmation. DoD suspended Phase 2 on July 13, 2026, so new solicitations may ask only for Level 1 (Self) or Level 2 (Self)."
updated: "2027-01-03"
publishAt: "2027-01-03T19:24:00.000Z"
metaTitle: "CMMC Level 2 Requirements: 110 Controls and Scoring"
metaDescription: "CMMC Level 2 requirements are the 110 controls of NIST SP 800-171 Rev. 2. See points by family, POA&M limits, the Phase 2 pause and a level finder."
products: ["yubikey", "security-plus-book", "cross-cut-shredder", "privacy-screen"]
figures:
  diagram: {alt: "Bar chart of the most points a contractor can lose in each of the 14 NIST SP 800-171 families at CMMC Level 2: Access Control 54, System and Communications 42, Configuration Management 33, System Integrity 31, Identification 27, Media 23, Audit 19, Maintenance 18, Physical 14, Security Assessment 13, Training 11, Incident Response 11, Risk 9, Personnel 8", caption: "Most points you can lose per family, 313 in total. Our count from NIST SP 800-171 Rev. 2 and the point values in 32 CFR 170.24.", width: 1600, height: 900}
  infographic: {alt: "CMMC Level 2 score, gaps and current status: a score of 105 with one 5-point gap earns no status while 88 with 22 permitted 1-point gaps is Conditional for 180 days; six requirements never allowed on an action plan; four phases with Phase 2 suspended July 13, 2026; DoD cost estimates of $37,196 and $104,670; and five steps from scope to yearly affirmation", caption: "Score limits, barred gaps, phase status as of December 23, 2026, and DoD cost estimates. Sources: 32 CFR Part 170, 89 FR 83092 and the July 2026 suspension.", width: 1200, height: 3930}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Which CMMC level and which assessment?", "prompt": "Answer two or three questions. The result reflects the Phase 2 suspension as of December 23, 2026.", "start": "q1", "questions": {"q1": {"question": "What will your systems hold for this DoD contract?", "help": "FCI is non-public information provided by or made for the Government under a contract. CUI is information a law, regulation or government-wide policy says to protect.", "options": [{"label": "FCI only, no CUI", "next": "r_l1"}, {"label": "CUI", "next": "q2"}, {"label": "We only sell unmodified off-the-shelf (COTS) items", "next": "r_cots"}, {"label": "I do not know yet", "next": "r_ask"}]}, "q2": {"question": "Do you hold the prime contract or a subcontract?", "help": "Requirements flow down by the information you handle, not by company size.", "options": [{"label": "Prime contractor or bidder", "next": "q3"}, {"label": "Subcontractor or supplier", "next": "q4"}]}, "q3": {"question": "What does the solicitation or contract say now?", "help": "Look for the CMMC level in the DFARS 252.204-7021 clause or the 252.204-7025 provision.", "options": [{"label": "Level 2 (Self), or no level yet", "next": "r_self"}, {"label": "Level 2 (C3PAO) or Level 3, still open for bids", "next": "r_open"}, {"label": "Level 2 (C3PAO) or Level 3, already awarded", "next": "r_award"}, {"label": "We hold a perfect DIBCAC High Assessment", "next": "r_high"}]}, "q4": {"question": "What level does the prime contract require?", "help": "Ask the prime in writing. The prime must pass the requirement down.", "options": [{"label": "Level 2 (Self), or not stated", "next": "r_sub"}, {"label": "Level 2 (C3PAO) or Level 3 (DIBCAC)", "next": "r_subc"}]}}, "results": {"r_l1": {"badge": "Level 1 (Self)", "tone": "yes", "title": "Level 1 self-assessment, every year", "summary": "You check yourself against 15 basic safeguards. All 15 must be met, because Level 1 allows no action plan. The same level applies to a subcontractor that handles only FCI.", "steps": ["List every system, person and place that touches FCI", "Test the 15 safeguards with the NIST SP 800-171A objectives", "Post the result and a senior official's affirmation in SPRS, then repeat each year"], "url": "https://www.ecfr.gov/current/title-32/section-170.15", "urlLabel": "32 CFR 170.15"}, "r_cots": {"badge": "No CMMC level", "tone": "no", "title": "COTS-only contracts are outside CMMC", "summary": "The rule excludes contracts exclusively for commercially available off-the-shelf items. A modified product, or a service sold with it, can bring the contract back in.", "steps": ["Confirm in writing that every line item is COTS", "Check for any FCI or CUI in drawings, tickets or support work", "Recheck when an option or a new line item is added"], "url": "https://www.ecfr.gov/current/title-32/section-170.3", "urlLabel": "32 CFR 170.3(c)"}, "r_ask": {"badge": "Ask first", "tone": "maybe", "title": "Settle the information type before you pick a level", "summary": "The program office, not the contractor, chooses the CMMC status for a contract. The type of information decides which one is possible.", "steps": ["Ask the contracting officer or prime which information is CUI and under which category", "Search what you already received for CUI banners and distribution statements", "Treat unmarked information as CUI while you wait if it appears to qualify"], "url": "https://www.ecfr.gov/current/title-32/section-170.5", "urlLabel": "32 CFR 170.5(b)"}, "r_self": {"badge": "Level 2 (Self)", "tone": "yes", "title": "Level 2 self-assessment, every three years", "summary": "This is the highest level a new DoD solicitation may ask for during the Phase 2 suspension. You need 110 points for Final status, or at least 88 with an allowed action plan for Conditional status.", "steps": ["Write the system security plan first; without one the assessment cannot be completed", "Score all 110 requirements and fix the 3-point and 5-point gaps", "Post the score in SPRS and affirm it now and every year"], "url": "https://www.ecfr.gov/current/title-32/section-170.16", "urlLabel": "32 CFR 170.16"}, "r_open": {"badge": "Expect an amendment", "tone": "maybe", "title": "The third-party requirement should come out", "summary": "Contracting officers were told to amend open solicitations as soon as practicable, so that they ask only for Level 1 (Self) or Level 2 (Self).", "steps": ["Ask the contracting officer for the amendment and its date", "Do not assume it is gone until the amendment is issued", "Have a current Level 2 self-assessment and affirmation in SPRS before award"], "url": "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-240/2026-O0025_Rev3_TAB_A_Deviation_Memo.pdf", "urlLabel": "Class Deviation 2026-O0025, Revision 3"}, "r_award": {"badge": "Clause still applies", "tone": "maybe", "title": "Your contract governs until it is modified", "summary": "The suspension did not rewrite signed contracts. Contracting officers are to modify them before the next option or at the next scheduled administrative modification.", "steps": ["Read the CMMC level in your current clause", "Ask the contracting officer when the modification is planned", "Keep any assessment booking until the modification is signed"], "url": "https://www.war.gov/News/Releases/Release/Article/4542329/forging-the-arsenal-of-freedom-department-of-war-suspends-cmmc-phase-ii-require/", "urlLabel": "Department of War release, July 13, 2026"}, "r_high": {"badge": "Counts as C3PAO", "tone": "yes", "title": "Your DIBCAC result can stand in for a C3PAO", "summary": "A perfect score with no open action plan, earned before the CMMC rule took effect, becomes Final Level 2 (C3PAO). It lasts three years from the date of the original assessment.", "steps": ["Check that SPRS shows the status", "Work out the three-year end date from the assessment date", "File the yearly affirmation; the status alone is not enough"], "url": "https://www.ecfr.gov/current/title-32/section-170.20", "urlLabel": "32 CFR 170.20"}, "r_sub": {"badge": "Level 2 (Self) minimum", "tone": "yes", "title": "A subcontractor with CUI needs at least Level 2 (Self)", "summary": "The floor depends on the CUI in your hands. It does not matter how small your share of the work is.", "steps": ["Get the CUI categories and the required level from the prime", "Ask whether you can do the work without receiving CUI at all", "If not, complete the same 110-point self-assessment as a prime"], "url": "https://www.ecfr.gov/current/title-32/section-170.23", "urlLabel": "32 CFR 170.23(a)(2)"}, "r_subc": {"badge": "Level 2 (C3PAO) minimum", "tone": "maybe", "title": "The rule sets a third-party floor for you", "summary": "When the prime contract requires Level 2 (C3PAO) or Level 3, a subcontractor with CUI needs Level 2 (C3PAO). The prime contract may be about to change because of the suspension.", "steps": ["Ask the prime whether its contract has been modified", "Get the answer in writing before you book a C3PAO", "Keep your self-assessment current either way"], "url": "https://www.ecfr.gov/current/title-32/section-170.23", "urlLabel": "32 CFR 170.23(a)(3) and (4)"}}, "footnote": "This is an orientation, not legal advice. Your solicitation or contract sets the level that applies to you."}
  caption: "Built from 32 CFR Part 170, the DFARS CMMC clauses and the July 2026 suspension of Phase 2. No vendor or assessor was involved."
faq:
  - q: "Is CMMC Level 2 required right now?"
    a: "Level 2 (Self) can be. Phase 1 has applied since November 10, 2025, so a solicitation that involves CUI may require a current Level 2 self-assessment before award. New Level 2 (C3PAO) requirements are suspended. A contract that already contains one keeps it until the contracting officer modifies the contract."
  - q: "What is the passing score for CMMC Level 2?"
    a: "110 out of 110 for Final status. A score of at least 88 can earn Conditional status, but only if every gap left is one the rule allows on an action plan. You then have 180 days to close the gaps, or the Conditional status expires."
  - q: "What is the difference between CMMC Level 1 and Level 2?"
    a: "The information involved. Level 1 covers Federal Contract Information with 15 basic safeguards and a yearly self-assessment. Level 2 covers CUI with 110 requirements, a scored assessment every three years and a yearly affirmation. Level 1 allows no action plan, while Level 2 allows a limited one."
  - q: "Does CMMC Level 2 use NIST SP 800-171 Revision 2 or Revision 3?"
    a: "Revision 2. NIST published Revision 3 in May 2024, but 32 CFR Part 170 still points to Revision 2, and a DoD class deviation keeps contractors on it. A separate FAR proposal from June 2026 would use Revision 3 for a government-wide CUI clause. It is not final."
  - q: "Do subcontractors need CMMC Level 2?"
    a: "Yes, if they handle CUI for the contract. Level 2 (Self) is the minimum under 32 CFR 170.23. A subcontractor that receives only Federal Contract Information needs Level 1 (Self). If the prime can keep CUI out of your hands, your level can drop with it."
  - q: "Did the suspension cancel NIST SP 800-171 for contractors?"
    a: "No. DFARS 252.204-7012 still requires contractors to protect covered defense information, and SPRS scores and yearly affirmations continue. The suspension removed the third-party check, not the 110 requirements. A false score or affirmation can still create liability under the False Claims Act."
---
## What are the CMMC Level 2 requirements?

**CMMC Level 2 is the 110 security requirements of NIST SP 800-171 Revision 2, plus proof that you meet them.** CMMC did not write new controls for this level. The rule, 32 CFR Part 170, adds a score, a place to report it, a yearly affirmation by a senior official and, in some contracts, an outside assessor. Which level you need depends on the information you handle.

| | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| Information | Federal Contract Information (FCI) | CUI | CUI, when the program office selects it |
| Requirements | 15 from FAR 52.204-21 | 110 from NIST SP 800-171 Rev. 2 | Level 2 plus 24 from NIST SP 800-172 |
| Who assesses | You | You, or a C3PAO | DIBCAC, a government team |
| How often | Every year | Every three years | Every three years |
| Affirmation in SPRS | Every year | Every year | Every year |
| Action plan (POA&M) allowed | No | Limited, 180 days | Limited, 180 days |
| New solicitations, December 2026 | Yes | Self-assessment only | Suspended |

CUI is the trigger, so start there. Information counts only when it falls [under a law, regulation or government-wide policy](/study-guides/dod-security-training/information-may-be-cui-in-accordance-with), and on DoD documents the [banner should read CUI](/study-guides/dod-security-training/correct-banner-marking-for-unclassified-documents-with-cui). Both [CUI Basic and CUI Specified](/study-guides/dod-security-training/cui-basic-vs-cui-specified) count, and a Specified category can add rules of its own. Contracts exclusively for off-the-shelf items are excluded.

## What are the 110 controls by family?

**The 110 requirements sit in 14 families, but the points are far from even.** Access Control and System and Communications Protection hold 38 of the 110 requirements and 31 percent of the points you can lose. We counted the table below from the NIST text and the point values in 32 CFR 170.24.

{{figure:diagram}}

| Family | Requirements | Worth 5 | Worth 3 | Worth 1 | Most points you can lose |
|---|---|---|---|---|---|
| Access Control | 22 | 7 | 2 | 13 | 54 |
| Awareness and Training | 3 | 2 | 0 | 1 | 11 |
| Audit and Accountability | 9 | 2 | 1 | 6 | 19 |
| Configuration Management | 9 | 6 | 0 | 3 | 33 |
| Identification and Authentication | 11 | 4 | 0 | 7 | 27 |
| Incident Response | 3 | 2 | 0 | 1 | 11 |
| Maintenance | 6 | 2 | 2 | 2 | 18 |
| Media Protection | 9 | 2 | 3 | 4 | 23 |
| Personnel Security | 2 | 1 | 1 | 0 | 8 |
| Physical Protection | 6 | 2 | 0 | 4 | 14 |
| Risk Assessment | 3 | 1 | 1 | 1 | 9 |
| Security Assessment | 4 | 2 | 1 | 0 | 13 |
| System and Communications Protection | 16 | 6 | 1 | 9 | 42 |
| System and Information Integrity | 7 | 5 | 2 | 0 | 31 |
| **Total** | **110** | **44** | **14** | **51** | **313** |

The columns add up to 109 because the system security plan (3.12.4) has no point value. It is a gate: without a current plan, the assessment cannot be completed at all.

## How is CMMC Level 2 scored?

**You start at 110 and lose 5, 3 or 1 points for each requirement that is not met, so a score can go below zero.** By our arithmetic, a company that has a security plan and nothing else would score minus 203. A requirement that does not apply counts as met.

Two requirements give partial credit:

- **Multifactor authentication (3.5.3):** lose 5 points with none, or 3 if only remote and privileged users have it.
- **Encryption of CUI (3.13.11):** lose 5 points with none, or 3 if you encrypt but the module is not FIPS-validated.

Multifactor authentication is also the easiest of these to understand by using it. A hardware key on your own accounts shows how a second factor works. It is a learning aid here; your company's system needs whatever its security plan and assessor accept.

{{product:yubikey}}

## What can go on a CMMC Level 2 POA&M?

**Only small gaps, only above 88 points, and only for 180 days.** A Plan of Action and Milestones (POA&M) lets you hold Conditional Level 2 status while you finish. 32 CFR 170.21 sets three tests, and you must pass all of them:

1. Your score is at least 88, which is 80 percent of 110.
2. Every open item is worth 1 point. The one exception is encryption that works but is not FIPS-validated.
3. None of these are open: external connections (3.1.20), public information (3.1.22), the security plan (3.12.4), escorting visitors (3.10.3), physical access logs (3.10.4) and physical access devices (3.10.5).

By our count, only 47 of the 110 requirements can ever wait on a POA&M. This produces a result that surprises people: a company scoring 105 with one 5-point gap gets no status, while a company scoring 88 with 22 permitted 1-point gaps can be Conditional. Fix the 5-point and 3-point items first.

## Do you need a self-assessment or a C3PAO?

**During the suspension, a new DoD solicitation may ask only for Level 1 (Self) or Level 2 (Self).** Phase 2 would have brought in third-party certification from November 10, 2026. DoD, now also called the Department of War, suspended it on July 13, 2026 and set up a 60-day reform review. We found no published decision or restart date as of December 23, 2026.

| Phase | Planned start in the rule | What it adds | Status |
|---|---|---|---|
| 1 | November 10, 2025 | Level 1 (Self) and Level 2 (Self) | In effect |
| 2 | November 10, 2026 | Level 2 (C3PAO) | Suspended |
| 3 | November 10, 2027 | Level 3 (DIBCAC) | On hold |
| 4 | November 10, 2028 | All applicable contracts | Date still in the rule |

A contract signed with a C3PAO requirement keeps it until it is modified. Contracting officers are to do that before the next option or at the next scheduled administrative modification.

The choice has a price. DoD's own 2024 estimate for a small company over three years was $37,196 for Level 2 self-assessments and $104,670 for C3PAO certification, both with affirmations. Neither figure includes the cost of putting the controls in place.

## What are the CMMC Level 1 requirements?

**Level 1 is 15 basic safeguards for Federal Contract Information, checked by you every year with no gaps allowed.** They come from FAR 52.204-21, and each has a matching requirement in Level 2:

- **Access (4):** limit systems to authorized users, limit what those users can do, control outside connections, and keep FCI off public sites.
- **Identity (2):** identify users and devices, and verify them before access.
- **Media (1):** sanitize or destroy media with FCI before disposal or reuse.
- **Physical (2):** limit physical access; escort visitors and keep access logs.
- **Communications (2):** guard network boundaries and separate public-facing systems.
- **Integrity (4):** fix flaws, block malicious code, update that protection, and scan.

If you are moving into this work from a general IT job, an entry-level security certification guide explains most of these terms. It does not qualify you to run a CMMC assessment.

{{product:security-plus-book}}

People matter as much as systems at both levels. Our guide to [who is responsible for protecting CUI](/study-guides/dod-security-training/who-is-responsible-for-protecting-cui) covers the individual duty, and the [DoD security training hub](/study-guides/dod-security-training) lists the courses behind it.

{{figure:infographic}}

## Sources

- [32 CFR Part 170, CMMC Program (eCFR)](https://www.ecfr.gov/current/title-32/part-170), secs. 170.3, 170.14 to 170.24
- [NIST SP 800-171 Revision 2](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final)
- [CMMC Program final rule with DoD cost estimates, 89 FR 83092 (October 15, 2024)](https://www.federalregister.gov/documents/2024/10/15/2024-22905/cybersecurity-maturity-model-certification-cmmc-program)
- [DFARS CMMC acquisition rule, 90 FR 43575 (September 10, 2025)](https://www.federalregister.gov/documents/2025/09/10/2025-17359/defense-federal-acquisition-regulation-supplement-assessing-contractor-implementation-of)
- [Department of War release on the Phase II suspension (July 13, 2026)](https://www.war.gov/News/Releases/Release/Article/4542329/forging-the-arsenal-of-freedom-department-of-war-suspends-cmmc-phase-ii-require/)
- [Class Deviation 2026-O0025, Revision 3 (September 3, 2026)](https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-240/2026-O0025_Rev3_TAB_A_Deviation_Memo.pdf)
- [Crowell & Moring, client alert on the suspension memos](https://www.crowell.com/en/insights/client-alerts/department-of-war-immediately-suspends-cmmc-phase-ii-requirements-launches-60-day-reform-review)
- [FAR 52.204-21, Basic Safeguarding of Covered Contractor Information Systems](https://www.acquisition.gov/far/52.204-21)

Last checked: December 23, 2026.
