---
title: "Information System Security Officer (ISSO): Duties, Pay and Who Handles What"
slug: "information-system-security-officer"
subject: "it-cybersecurity"
volume: 6600
answer: "An information system security officer (ISSO) keeps one information system secure from day to day: the security plan, account reviews, scans, open weaknesses and incident reports. The ISSO works with the system owner and often reports to an information system security manager (ISSM), who runs the whole program. The ISSO does not accept risk. The authorizing official does that."
updated: "2027-03-21"
publishAt: "2027-03-21T16:35:00.000Z"
metaTitle: "Information System Security Officer: ISSO Duties and Pay"
metaDescription: "An information system security officer (ISSO) keeps one system secure day to day. See ISSO vs ISSM vs FSO, GS pay, certifications and who to call."
products: ["security-plus-book", "yubikey", "privacy-screen", "webcam-cover"]
figures:
  diagram: {alt: "Four roles compared: the ISSO looks after one system, the ISSM runs the information system security program, the FSO runs security for a cleared contractor facility, and the authorizing official accepts the risk; with who appoints each one", caption: "Who looks after what, and who puts them there. Sources: 32 CFR 117.7 and 117.18; NIST SP 800-37 Rev. 2.", width: 1600, height: 900}
  infographic: {alt: "ISSO infographic: NIST names the system security officer in 28 of 47 risk management tasks, 3 with a share of the lead and 25 as support, by step; who to call first for a spill, a lost card, an account or software; federal grades of people in the work role, with GS-12 and GS-13 most common; and certifications listed for work role 722 by level", caption: "The ISSO's share of the work, first calls, grades and certifications. Sources: NIST, 32 CFR 117, OPM and the DoD work role documents.", width: 1200, height: 3256}
widget:
  type: "lookup-finder"
  placement: "top"
  props: {"title": "Who handles this?", "prompt": "Type what happened, such as spill, lost card, account, scan or software. Pick the line for your kind of workplace.", "placeholder": "e.g. contractor spill, lost CAC, new software", "options": [{"label": "DoD system: classified data on the wrong network (spillage)", "badge": "Security point of contact", "tone": "no", "summary": "Report it at once and leave the file alone. The clean-up belongs to security and IT staff.", "fields": [{"label": "Your first step", "value": "Do not delete, forward or read on. Secure the area and call your security point of contact."}, {"label": "What the ISSO does", "value": "Helps to isolate the system and records what was affected."}], "url": "https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_InformationSecurity.pdf", "urlLabel": "DISA, Cyber Awareness Challenge 2026"}, {"label": "DoD system: lost or stolen CAC", "badge": "Security office or CAC sponsor", "tone": "maybe", "summary": "The ISSO does not issue cards. Security confirms the loss in writing, and an ID card office makes the new one.", "fields": [{"label": "Your first step", "value": "Report the loss, then take the written confirmation to an ID card office."}, {"label": "What the ISSO does", "value": "Blocks or watches the accounts on the system if there is a sign of misuse."}], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)"}, {"label": "DoD system: new account", "badge": "ISSO signs near the end", "tone": "yes", "summary": "On the DD Form 2875 the common route is you, your supervisor, the security manager, then the information owner or ISSO. Some services now take the request online instead.", "fields": [{"label": "Your first step", "value": "Fill in blocks 1 to 12 and give the form to your supervisor."}, {"label": "What the ISSO does", "value": "Signs for the system's side and often keeps the form."}], "url": "https://www.cnatra.navy.mil/local/docs/forms/2875.pdf", "urlLabel": "DD Form 2875 (Navy training copy)"}, {"label": "DoD system: failed vulnerability scan", "badge": "ISSO and administrator", "tone": "yes", "summary": "The administrator fixes what can be fixed now. What is left becomes a POA&M item for the system owner.", "fields": [{"label": "Your first step", "value": "Users have nothing to do. Administrators patch and scan again."}, {"label": "What the ISSO does", "value": "Checks the result and tracks the open items."}], "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf", "urlLabel": "NIST SP 800-37 Rev. 2, Tasks A-5 and A-6"}, {"label": "DoD system: new software", "badge": "Ask the ISSO before you install", "tone": "maybe", "summary": "A change to the system needs a review of its security effect before it is approved.", "fields": [{"label": "Your first step", "value": "Send the request with the product name, the version and the reason. Do not install a trial copy."}, {"label": "What the ISSO does", "value": "Reviews the security effect and updates the security plan."}], "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "urlLabel": "NIST SP 800-53, controls CM-3 and CM-11"}, {"label": "Cleared contractor: suspected spill of classified data", "badge": "FSO and ISSM", "tone": "no", "summary": "The company must open a preliminary inquiry immediately and report a confirmed loss or compromise to its government security agency.", "fields": [{"label": "Your first step", "value": "Tell the facility security officer (FSO) or the ISSM at once. Do not clean the computer yourself."}, {"label": "What the ISSO does", "value": "Supports the ISSM, for example by checking which machines are affected."}], "url": "https://www.law.cornell.edu/cfr/text/32/117.8", "urlLabel": "32 CFR 117.8(d)"}, {"label": "Cleared contractor: lost CAC", "badge": "CAC sponsor and FSO", "tone": "maybe", "summary": "The card belongs to the government sponsor's process, even if your company runs the office you work in.", "fields": [{"label": "Your first step", "value": "Report the loss to your CAC sponsor or the local security office, and tell your FSO."}, {"label": "What the ISSO does", "value": "Disables access on the company's classified system if the card was used there."}], "url": "https://www.law.cornell.edu/cfr/text/32/161.7", "urlLabel": "32 CFR 161.7(e)(3)"}, {"label": "Cleared contractor: access to a classified system", "badge": "ISSM briefs you first", "tone": "yes", "summary": "The ISSM must brief users and check their training before they get access.", "fields": [{"label": "Your first step", "value": "Ask your FSO whether your eligibility is on file, then contact the ISSM."}, {"label": "What the ISSO does", "value": "Often handles the request, if the ISSM has delegated it."}], "url": "https://www.law.cornell.edu/cfr/text/32/117.18", "urlLabel": "32 CFR 117.18(c)(2)"}, {"label": "Cleared contractor: failed scan or inspection finding", "badge": "ISSO reports to the ISSM", "tone": "yes", "summary": "The ISSO verifies corrective actions to the ISSM. The ISSM must see that self-inspections happen at least every 12 months.", "fields": [{"label": "Your first step", "value": "Give the finding to the ISSO in writing."}, {"label": "What the ISSO does", "value": "Verifies the fix and reports it to the ISSM."}], "url": "https://www.law.cornell.edu/cfr/text/32/117.18", "urlLabel": "32 CFR 117.18(c)(3)"}, {"label": "Cleared contractor: new software on a classified system", "badge": "ISSM", "tone": "maybe", "summary": "The ISSM keeps the security plan and certifies that the system still works the way the plan says.", "fields": [{"label": "Your first step", "value": "Ask before you connect or install anything."}, {"label": "What the ISSO does", "value": "Checks the change and updates the documents for the ISSM."}], "url": "https://www.law.cornell.edu/cfr/text/32/117.18", "urlLabel": "32 CFR 117.18(c)(2)"}, {"label": "Cleared contractor: you no longer need access", "badge": "Tell the ISSM or ISSO", "tone": "yes", "summary": "This one is your own duty. Users must notify the ISSM or ISSO when access to a classified system is no longer required.", "fields": [{"label": "Your first step", "value": "Send a short notice on or before your last day on the task."}, {"label": "What the ISSO does", "value": "Removes the account."}], "url": "https://www.law.cornell.edu/cfr/text/32/117.18", "urlLabel": "32 CFR 117.18(c)(4)"}, {"label": "Civilian agency: information spill", "badge": "Incident response team", "tone": "no", "summary": "NIST asks agencies to alert people through a channel that was not part of the spill, and to isolate the system.", "fields": [{"label": "Your first step", "value": "Call the help desk or security operations center. Do not use the e-mail that carried the data."}, {"label": "What the ISSO does", "value": "Helps to identify the data and the systems it reached."}], "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "urlLabel": "NIST SP 800-53, control IR-9"}, {"label": "Civilian agency: lost PIV card", "badge": "Badge or credential office", "tone": "maybe", "summary": "A lost card must be revoked within 18 hours after the agency is told, so call the same day.", "fields": [{"label": "Your first step", "value": "Report it to your credential office and your supervisor."}, {"label": "What the ISSO does", "value": "Watches the system for use of the lost card."}], "url": "https://pages.nist.gov/FIPS201/requirements/", "urlLabel": "FIPS 201-3"}, {"label": "Civilian agency: new account", "badge": "Account manager", "tone": "yes", "summary": "The agency names who must approve requests. Accounts are reviewed on a schedule after that.", "fields": [{"label": "Your first step", "value": "Ask your supervisor for the request form of that system."}, {"label": "What the ISSO does", "value": "Often reviews the request and the regular account check."}], "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "urlLabel": "NIST SP 800-53, control AC-2"}, {"label": "Civilian agency: failed vulnerability scan", "badge": "ISSO and system owner", "tone": "yes", "summary": "The clock runs from the day the weakness is found. At CMS that means 15 days for critical and 30 for high.", "fields": [{"label": "Your first step", "value": "System staff open a POA&M item if it cannot be fixed at once."}, {"label": "What the ISSO does", "value": "Records the item, checks the dates and reports progress."}], "url": "https://security.cms.gov/learn/cms-plan-action-and-milestones-poam-handbook", "urlLabel": "CMS POA&M Handbook"}, {"label": "Civilian agency: new software", "badge": "Ask the ISSO before you install", "tone": "maybe", "summary": "Each agency sets its own policy for software that users install and must monitor it.", "fields": [{"label": "Your first step", "value": "Check the approved software list, then send a request."}, {"label": "What the ISSO does", "value": "Reviews the security effect of the change."}], "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "urlLabel": "NIST SP 800-53, controls CM-3 and CM-11"}]}
  caption: "Built from 32 CFR Parts 117 and 161, NIST SP 800-37 and SP 800-53, FIPS 201-3 and DISA training. Local rules can name another office."
faq:
  - q: "What does ISSO stand for?"
    a: "ISSO stands for information system security officer. Some documents write information systems security officer or system security officer, and older DoD forms say IAO, for information assurance officer. At CMS, a civilian health agency, the job is now called system security and privacy officer."
  - q: "Is an ISSO higher than an ISSM?"
    a: "No. The ISSM is the senior of the two. In a cleared company the ISSM must be appointed when classified systems are used, while the ISSO is optional: the ISSM may assign one. An ISSO then checks the program as delegated and reports corrective actions to the ISSM."
  - q: "What is a facility security officer?"
    a: "A facility security officer (FSO) runs security for a cleared contractor's whole facility: people, papers, visits and buildings, not only computers. The company's senior management official appoints the FSO in writing. For a computer that handles classified data, the FSO works with the ISSM."
  - q: "What certification does an ISSO need?"
    a: "It depends on the work role code of the position. For DoD work role 722, Security+ is listed at the Intermediate level, and CISSP and CISM at Advanced. In 2026 DoD added a separate ISSO role, 721. A training company that read the October 2026 list found no certification for it yet. Ask for your code first."
  - q: "Does an ISSO need a security clearance?"
    a: "Only if the system or the job requires it. For contractors the rule is written for the ISSM, who must be eligible for access up to the highest level of information on the systems. An ISSO who works on the same classified system needs access to do the job."
  - q: "Can one person be ISSO for several systems?"
    a: "The federal texts we read describe the role for a system and set no limit on the number. At a contractor, the NISPOM rule even lets one employee hold more than one security position, depending on size and complexity. What counts is that each system has a named person who does the work."
---
## What does an information system security officer do?

**The ISSO keeps the security of one system in the condition that was approved.** NIST calls the job system security officer and describes two parts. The officer runs the day-to-day security operations, and is also a principal adviser to the system owner on every control.

In a normal month that means reading scan results, reviewing accounts, updating the security plan, checking a planned change and chasing open items. The open items live in a [POA&M](/study-guides/it-cybersecurity/poam), the list of weaknesses with owners and dates.

To see how large the role is, we went through all 47 tasks in NIST's Risk Management Framework and marked where the system security officer is named.

| Step | Tasks | Officer shares the lead | Officer supports |
|---|---|---|---|
| Prepare | 18 | 2 | 3 |
| Categorize | 3 | 0 | 2 |
| Select | 6 | 1 | 4 |
| Implement | 2 | 0 | 2 |
| Assess | 6 | 0 | 5 |
| Authorize | 5 | 0 | 3 |
| Monitor | 7 | 0 | 6 |
| **Total** | **47** | **3** | **25** |

*Counted by StudyDex from NIST SP 800-37 Rev. 2, Chapter 3.*

So the officer appears in 28 of 47 tasks but shares the lead in only three: the risk assessment of the system, and the allocation of requirements and controls. This is a job of checking, writing and asking. Someone else usually has the last word.

## ISSO vs ISSM vs FSO: what is the difference?

**The ISSO looks after a system, the ISSM looks after the program, and the FSO looks after the whole facility.** The fourth name to know is the authorizing official, the only one who can accept the risk.

{{figure:diagram}}

| Role | Named by | Main duty | Where the rule is |
|---|---|---|---|
| ISSO | The ISSM at a contractor. In an agency, the security chief, authorizing official or system owner | One system, every day | 32 CFR 117.18(c)(3), NIST SP 800-37 |
| ISSM | The contractor, if it uses classified systems | The program: documents, user briefings, yearly self-inspection | 32 CFR 117.7(b)(5), 117.18(c)(2) |
| FSO | The senior management official, in writing | All security at a cleared company | 32 CFR 117.7(b)(2) and (b)(3) |
| Authorizing official | The agency | Decides whether the system may run | NIST SP 800-37, Task R-4 |
| System administrator | The system owner's team | Runs and patches the machines | See [the Evelyn question](/study-guides/it-cybersecurity/evelyn-is-a-system-administrator-at-her-agency) |

*Compiled by StudyDex. 32 CFR Part 117 is the NISPOM rule for cleared contractors.*

If you are filling in an access form, the ISSO is the person at the end of the chain. Our [DD Form 2875 guide](/study-guides/dod-security-training/dd-form-2875) shows which blocks are theirs.

## Who do you call when something goes wrong?

**Your security point of contact comes first for anything classified. The ISSO comes first for changes to the system.** The finder at the top of this page covers 16 cases in three kinds of workplace.

Three first steps are the same everywhere:

- **A spill.** Leave the file where it is. Deleting it does not clean the system. The [spillage guide](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-spillage) explains why.
- **A lost card.** Report it before you ask for a new one.
- **New software.** Ask first. A free trial is still software.

For large files the question is often about the tool, not the person. Our guide to [DoD SAFE](/study-guides/dod-security-training/dod-safe) covers what may go through it.

## What certification does an ISSO need under DoD 8140?

**Look at the work role code, not the job title.** A federal career guide from 2020 puts ISSOs and ISSMs together under work role 722, Information Systems Security Manager.

In 2026 DoD added a separate work role for ISSOs, 721, to its cyber workforce framework. The current qualification matrix is version 3.0, dated October 5, 2026. One training company that read it reports no certification for 721 yet. We could not open the official file, so check it there. If your position is already coded 721, ask your cyber workforce manager how you qualify.

| Work role 722, level | Certifications listed |
|---|---|
| Basic | CC |
| Intermediate | Security+, Cloud+, CCISO, CCSP, CGRC, CISSO, GCSA, GMON, GSEC, SecurityX, SSCP |
| Advanced | CISSP, CISM, CISSP-ISSMP, FITSP-M, GCIA, GCIH, GICSP, GSLC |

*Matrix V3.0 as published by two independent training sites, compared by StudyDex on January 1, 2027. A certification at a higher level also counts for the levels below it.*

Security+ is a general exam, not tied to one product, so a study book helps even before you have access to a real system.

{{product:security-plus-book}}

Civilian agencies do not use the DoD list. Read the job announcement.

## How much does an ISSO make?

**In the federal government about half of the people in this work role are GS-12 or GS-13, which paid $76,463 to $118,204 in base pay in 2026.** Locality pay comes on top. The share of each grade comes from a federal study of November 2020.

| Grade | Share of work role 722 | 2026 base pay, step 1 to step 10 |
|---|---|---|
| GS-11 | 9% | $63,795 to $82,938 |
| GS-12 | 25% | $76,463 to $99,404 |
| GS-13 | 26% | $90,925 to $118,204 |
| GS-14 | 16% | $107,446 to $139,684 |
| GS-15 | 5% | $126,384 to $164,301 |

*Compiled by StudyDex from the federal career pathway for work role 722 and OPM Salary Table 2026-GS. About 19 percent of the people were outside the General Schedule. OPM had not posted a 2027 table on January 1, 2027.*

Outside government there is no separate ISSO figure. O*NET lists ISSO as a job title under information security analysts, who earned a median of $129,180 in 2025.

## How do you become an ISSO?

**Most people move in from another technical role, not straight from school.** The federal career guide names network operations, system testing, security analysis, cyber defense and control assessment as common starting points.

1. Work on a system first, as an administrator, analyst or help desk technician.
2. Learn the paper side: security plan, assessment report, POA&M.
3. Earn a certification that fits the code of the job you want.
4. Ask to help with the next assessment, so that you have seen one from the inside.

You will handle other people's weak points every day, so your own accounts must be clean. A hardware security key is a sensible second factor for personal accounts that support it. For work systems use only what your organization issues.

{{product:yubikey}}

More guides are in the [IT and cybersecurity section](/study-guides/it-cybersecurity).

{{figure:infographic}}

## Sources

- [NIST SP 800-37 Rev. 2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf), Chapter 3 and Appendix D
- [NIST glossary, information system security officer](https://csrc.nist.gov/glossary/term/information_system_security_officer)
- [32 CFR 117.18](https://www.law.cornell.edu/cfr/text/32/117.18), [117.7](https://www.law.cornell.edu/cfr/text/32/117.7) and [117.8](https://www.law.cornell.edu/cfr/text/32/117.8), NISPOM
- [Career pathway, Information Systems Security Manager (722)](https://dl.dod.cyber.mil/wp-content/uploads/ccp/pdf/722_Information_Systems_Security_Manager.pdf), November 2020
- [OPM, Salary Table 2026-GS](https://www.opm.gov/policy-data-oversight/pay-leave/salaries-wages/salary-tables/pdf/2026/GS.pdf)
- [O*NET, Information Security Analysts](https://www.onetonline.org/link/summary/15-1212.00)
- Qualification Matrix V3.0 as listed by [Access Computer Training](https://accesscomputertraining.com/elementor-21638/) and [Clearance to Wealth](https://clearancetowealth.com/blog/dod-8140-certification-requirements/); the [official document library](https://www.cyberworkforce.mil/DoD-8140/Document-Library/) has the file
- [DoD CIO handout on the DoD 8140 program](https://events.afcea.org/afceacyber26/Custom/Handout/Speaker0_Session12912_1.pdf), 2026, naming the ISSO work role under review, and the [work role framework library](https://www.cyberworkforce.mil/Department-Cyber-Workforce-Framework/Document-Library/), which lists role 721 as an addition
- [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), controls AC-2, CM-3, CM-11 and IR-9
- [FIPS 201-3](https://pages.nist.gov/FIPS201/requirements/) and [32 CFR 161.7](https://www.law.cornell.edu/cfr/text/32/161.7), lost cards
- [CMS POA&M Handbook](https://security.cms.gov/learn/cms-plan-action-and-milestones-poam-handbook)

Last checked: January 1, 2027.
