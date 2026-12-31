---
title: "POAM: Meaning, Required Fields and a Fill-In POA&M Builder"
slug: "poam"
subject: "it-cybersecurity"
volume: 5400
answer: "POAM, written POA&M in federal documents, stands for plan of action and milestones. It is the list of known security weaknesses in a system and the plan to fix each one: who owns it, what it needs, the steps with dates, and when it will be finished. Federal systems need one, and CMMC lets contractors use one only for selected small gaps."
updated: "2027-03-06"
publishAt: "2027-03-06T13:00:00.000Z"
metaTitle: "POAM Meaning: What a POA&M Is, Fields and Example"
metaDescription: "POAM means plan of action and milestones, the list of security gaps and the plan to fix them. Build an entry and see which CMMC gaps can wait."
products: ["security-plus-book", "yubikey", "privacy-screen", "webcam-cover"]
figures:
  diagram: {alt: "One POA&M entry split into its parts: weakness, control, owner, resources, milestones with dates, scheduled completion and status, with a note that the first completion date stays as written and that completed means fixed and tested", caption: "The parts of one entry and the two rules people break most. Source: OMB Memorandum M-02-01 and NIST SP 800-37 Rev. 2.", width: 1600, height: 900}
  infographic: {alt: "POA&M infographic: 180 days to close a CMMC Conditional gap; which gaps may wait at CMMC Level 2 and which may not; fix deadlines at CMS of 15, 30, 90 and 365 days by risk level; how a POA&M differs from a system security plan, an operational plan of action and a risk acceptance; and five steps from finding to closed", caption: "Deadlines, permitted gaps and the documents people mix up. Sources: 32 CFR 170.21 and 170.4, CMS, OMB and NIST.", width: 1200, height: 3146}
widget:
  type: "fill-builder"
  placement: "top"
  props: {"title": "Build one POA&M entry", "prompt": "Fill in the boxes and pick from the lists. The result is one finished entry you can copy. Use general words only: no system names, IP addresses, real vulnerabilities or CUI.", "fields": [{"id": "weakness", "label": "Weakness, in general words", "help": "OMB's own examples are this short, such as inadequate password controls.", "placeholder": "audit logs are not reviewed on a schedule"}, {"id": "control", "label": "Control or requirement", "help": "Use the number from your assessment report.", "placeholder": "AU-6 (NIST SP 800-53) or 3.3.5 (SP 800-171)"}, {"id": "source", "label": "How was it found?", "options": [{"label": "Control assessment", "text": "control assessment"}, {"label": "Vulnerability scan", "text": "vulnerability scan"}, {"label": "Inspector general or GAO audit", "text": "government audit"}, {"label": "Our own self-assessment", "text": "self-assessment"}, {"label": "Security incident", "text": "incident review"}]}, {"id": "owner", "label": "Who is responsible?", "help": "A job title or office outlasts a person's name.", "placeholder": "system owner, logistics branch"}, {"id": "res", "label": "Resources needed", "help": "Money, staff hours and where they come from. Say so if nothing must be bought.", "placeholder": "30 staff hours from the current budget, no purchase"}, {"id": "start", "label": "Date opened", "placeholder": "March 8, 2027"}, {"id": "m1", "label": "Milestone 1 with date", "help": "One action you can prove was done.", "placeholder": "written review schedule approved, March 22"}, {"id": "m2", "label": "Milestone 2 with date", "placeholder": "two staff members trained, April 9"}, {"id": "m3", "label": "Milestone 3 with date", "help": "Make the last one a test.", "placeholder": "first two reviews checked by the security officer, May 7"}, {"id": "finish", "label": "Scheduled completion date", "placeholder": "May 14, 2027"}, {"id": "cmmc", "label": "Is this a CMMC gap?", "help": "Pick the line that matches the requirement you missed.", "options": [{"label": "No, this is a federal agency system", "text": "does not apply. Follow your agency's own deadline."}, {"label": "Level 1, any requirement", "text": "not allowed. Level 1 permits no POA&M at any time."}, {"label": "Level 2, worth 1 point", "text": "allowed if the total score is at least 88 of 110 and the item is not one of the six excluded requirements. Close it within 180 days."}, {"label": "Level 2, one of 3.1.20, 3.1.22, 3.10.3, 3.10.4, 3.10.5 or 3.12.4", "text": "not allowed. These six must be met before any Conditional status."}, {"label": "Level 2, worth 3 or 5 points", "text": "not allowed. Fix it before the assessment ends."}, {"label": "Level 2, encryption is used but not FIPS-validated (3.13.11)", "text": "allowed. It is the only 3-point item that may wait, if the score is at least 88. Close it within 180 days."}, {"label": "Level 2, it was in place and later broke or needs a patch", "text": "may be a temporary deficiency. Record it in your operational plan of action (3.12.2), which has no fixed 180-day limit."}]}], "output": ["Weakness: {weakness}", "Control or requirement: {control}", "Source of finding: {source}", "Responsible: {owner}", "Resources required: {res}", "Opened: {start}", "Milestone 1: {m1}", "Milestone 2: {m2}", "Milestone 3: {m3}", "Scheduled completion: {finish} (keep this date; put a new one under milestone changes)", "Milestone changes: none", "Status: ongoing", "CMMC POA&M: {cmmc}"], "resultLabel": "Your POA&M entry", "warning": "A list of open weaknesses is sensitive. Keep the real one in the system your organization approved for it, not in a web page.", "footnote": "Study aid, not an official form. The gray samples are fictional. Your text stays in this page."}
  caption: "Fields follow the OMB M-02-01 format and NIST SP 800-37 Rev. 2, Task A-6. The CMMC line follows 32 CFR 170.21."
faq:
  - q: "What does POAM stand for in the Army?"
    a: "The same thing: plan of action and milestones. For Army information systems it is the list of open security weaknesses that goes with the authorization package. Military offices also use the name for an ordinary project tracker with tasks, owners and dates, so ask which one is meant."
  - q: "Is there an official POA&M template?"
    a: "There are several, not one. OMB's 2001 memo includes a sample spreadsheet with eight columns. NIST offers a plan of action template for contractors on its SP 800-171 Revision 2 page. Agencies usually make you use their own tracking system instead, so ask before you build a spreadsheet."
  - q: "Can you change the completion date on a POA&M?"
    a: "You do not overwrite it. OMB's instructions say the first scheduled date stays as written. If you will miss it, put the new date in the milestone changes field and give the reason. The original date is what lets a reviewer see the delay."
  - q: "What happens if a CMMC POA&M is not closed in 180 days?"
    a: "The Conditional status for that system expires. If that happens during a contract, the rule says standard contractual remedies apply. You also cannot win new awards that need that status until you achieve it again through a new assessment."
  - q: "Is every open vulnerability a POA&M item?"
    a: "No. NIST says no entry is needed when the authorizing official accepts the deficiency as residual risk, though it stays in the assessment report. FedRAMP's older playbook also tracked routine scan findings only once they were past due. Follow the rule of your own agency."
  - q: "Does a cloud provider owe an agency a POA&M?"
    a: "Not under FedRAMP's 2026 rules. FedRAMP tells agencies not to ask providers for one. The provider reports its vulnerabilities, and the agency writes its own entry only when the agency has something to fix, fund, track or accept."
---
## What does POA&M stand for?

**POA&M stands for plan of action and milestones. Many people drop the ampersand and write POAM.** NIST's glossary describes it as a document that lists the tasks to be done, the resources they need, the milestones and the planned completion dates.

In plain words, it is an honest to-do list for security gaps. A scan, an audit or an assessment finds a weakness. You cannot fix it today, so you write down who will fix it, how and by when. The person who approved the system can then see the open risk instead of discovering it later.

(POAM is also the short name of the Police Officers Association of Michigan, which has nothing to do with this page.)

## What goes in a POA&M?

**OMB's memo M-02-01, the origin of the federal format, asks for eight things per weakness.** The builder at the top of this page follows the same order.

{{figure:diagram}}

| Field | What to write | The rule people miss |
|---|---|---|
| Weakness | The gap in general words | Sensitive detail is not needed. If you must add it, mark the plan as sensitive |
| Responsible office | The office or role that must fix it | One owner, not "IT" |
| Resources | Money, its source, and staff or skills you lack | Obstacles that are not about money belong here too |
| Scheduled completion | One date | The first date never changes |
| Milestones with dates | The steps that lead to the fix | The first set of dates stays as written |
| Milestone changes | New dates and why | This is the only place for a delay |
| Source | Scan, assessment, inspector general, GAO | If an audit called it a material weakness, say so |
| Status | Ongoing or completed | "Completed" means fixed and tested |

*Compiled by StudyDex from the instructions in OMB Memorandum M-02-01 (October 2001).*

That last row catches many teams. A patch that was installed but never tested is still ongoing.

## What does a good POA&M example look like?

**A good entry has milestones that someone else could check, and the last one is a test.** CMS, the agency that runs Medicare, publishes pairs of inappropriate and appropriate milestones. The inappropriate ones only restate the problem. The appropriate ones name separate steps. This sample is ours, and the system in it is fictional.

| Part | Weak version | Better version |
|---|---|---|
| Weakness | Logs are bad | Audit logs are not reviewed on a schedule (AU-6) |
| Owner | IT | System owner, logistics branch |
| Resources | None | 30 staff hours from the current budget |
| Milestones | Ensure logs are reviewed, May 14 | Schedule approved March 22. Two staff trained April 9. First two reviews checked May 7 |
| Completion | As soon as possible | May 14, 2027 |
| Status on May 14 | Completed | Completed May 12, after a test by the security officer |

Studying for a security job where you will write these? A Security+ book covers risk, controls and remediation in the same vocabulary.

{{product:security-plus-book}}

## Can a CMMC Level 2 gap go on a POA&M?

**Only a small one, and only if you score at least 88 of 110.** Under 32 CFR 170.21 the requirement must be worth 1 point, and six requirements are barred whatever they are worth: 3.1.20, 3.1.22, 3.10.3, 3.10.4, 3.10.5 and 3.12.4. There is one exception for a bigger item. Encryption that is in use but not FIPS-validated costs 3 points and may still wait.

Notice what 3.12.4 is: the system security plan itself. You cannot promise to write that later. Without a current plan the assessment cannot be completed at all.

Level 1 allows no POA&M. Our guide to [CMMC Level 2 requirements](/study-guides/dod-security-training/cmmc-level-2-requirements) has the point values by family and the status of the Phase 2 suspension. If you are not sure whether your files count, start with [what CUI is](/study-guides/dod-security-training/what-is-cui).

A missing [second sign-in factor](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication) is one of the costly gaps, worth 3 or 5 points, so it cannot wait. A hardware key is one common way to add that factor, if your system supports it.

{{product:yubikey}}

## How long do you have to close a POA&M?

**It depends on whose rule you are under, because there is no single federal deadline.** These are the published numbers we could confirm.

| Rule | Time to fix | The clock starts |
|---|---|---|
| CMMC Level 2 and Level 3 | 180 days | On the Conditional status date |
| CMS, critical | 15 days | When the weakness is identified |
| CMS, high | 30 days | When the weakness is identified |
| CMS, moderate | 90 days | When the weakness is identified |
| CMS, low | 365 days | When the weakness is identified |
| FedRAMP, older playbook | 30, 90 or 180 days by risk | On discovery. Being replaced by the 2026 rules |
| NIST SP 800-53, control CA-5 | None given | Each agency sets how often it updates the plan |

*Compiled by StudyDex from 32 CFR 170.21, the CMS POA&M handbook, FedRAMP and NIST. Checked January 1, 2027.*

Look at the CMS clock. It runs from the day the weakness was found, not the day somebody typed it into the tracker.

## What is a system security plan, and how is a POA&M different?

**A system security plan (SSP) describes the protections that are in place or planned. A POA&M lists the ones that are missing or broken.** An assessor reads them together. CMMC adds a third document, and many offices mix up all three.

| Document | Question it answers | End date? |
|---|---|---|
| System security plan | What is this system and how is it protected? | No, you keep it current |
| POA&M | What is missing, and when will it be fixed? | Yes, every item has one |
| Operational plan of action (CMMC 3.12.2) | What broke or needs a patch after we had it working? | No fixed limit in the rule |
| Risk acceptance | What will we live with, and who agreed? | Reviewed again. CMS does so at least yearly |

*Compiled by StudyDex from NIST SP 800-53 (PL-2, CA-5), 32 CFR 170.4 and the CMS handbook.*

## Who writes the POA&M in the DoD?

**NIST gives the job to the system owner, with help from the system security officer.** SP 800-37 calls it Task A-6. The authorizing official then checks whether the planned fixes are good enough.

DoD applies this process through DoDI 8510.01. In September 2025 the department announced a replacement called the Cybersecurity Risk Management Construct. The DoD policy chart still listed DoDI 8510.01 when it was last updated on August 3, 2026, and we found no order that cancels it. Ask your security manager which process your system is under.

The open list tells an attacker where to push, so do not read it on a train or in a cafe without cover. A privacy filter narrows the view from the side.

{{product:privacy-screen}}

More guides like this one are in the [IT and cybersecurity section](/study-guides/it-cybersecurity).

{{figure:infographic}}

## Sources

- [OMB Memorandum M-02-01](https://georgewbush-whitehouse.archives.gov/omb/memoranda/m02-01.html), Guidance for Preparing and Submitting Security Plans of Action and Milestones, October 17, 2001
- [32 CFR 170.21](https://www.law.cornell.edu/cfr/text/32/170.21), Plan of Action and Milestones requirements, with [170.4](https://www.law.cornell.edu/cfr/text/32/170.4) (definitions), [170.16](https://www.law.cornell.edu/cfr/text/32/170.16) and [170.24](https://www.law.cornell.edu/cfr/text/32/170.24) (scoring)
- [NIST SP 800-37 Rev. 2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf), Task A-6
- [NIST glossary](https://csrc.nist.gov/glossary/term/plan_of_action_and_milestones), plan of action and milestones
- [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), controls CA-5, PL-2 and PM-4
- [CMS Plan of Action and Milestones Handbook](https://security.cms.gov/learn/cms-plan-action-and-milestones-poam-handbook)
- [FedRAMP, Agency Plans of Action and Milestones](https://www.fedramp.gov/2026/agencies/use/ongoing/poams/) (2026 rules) and the [archived playbook](https://www.fedramp.gov/legacy/playbook/csp/authorization/poam/)
- [NIST SP 800-171 Rev. 2](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final), with the plan of action template
- [CSIAC, DoD Cybersecurity Policy Chart](https://csiac.dtic.mil/resources/the-dod-cybersecurity-policy-chart/), updated August 3, 2026

Last checked: January 1, 2027.
