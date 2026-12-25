---
title: "How to Get a Security Clearance: Sponsor, Steps, Timeline and Cost"
slug: "how-to-get-a-security-clearance"
subject: "dod-security-training"
volume: 9900
answer: "You cannot apply for a security clearance on your own. A federal agency, a military service or a cleared contractor must first offer you a job that needs classified access and sponsor you. You then complete the SF 86 in eApp, give fingerprints, go through a background investigation, and get a decision under the SEAD 4 guidelines. It costs you nothing."
updated: "2026-12-31"
publishAt: "2026-12-31T20:06:00.000Z"
metaTitle: "How to Get a Security Clearance: Steps, Time and Cost"
metaDescription: "How to get a security clearance: you need a sponsoring job first, then the SF 86, an investigation and a decision. See 2026 timelines and find your route."
products: ["fireproof-box", "security-plus-book", "cac-reader"]
figures:
  diagram: {alt: "Five steps to a security clearance: job offer from a sponsor, SF 86 in eApp, investigation, adjudication under SEAD 4, and access with continuous vetting. A table shows average days for Secret and Top Secret level: preliminary decision 11 and 24, investigation 57 and 82, start to final decision 92 and 205 (FY2026-Q1), projected 82 and 146 (FY2026-Q3)", caption: "The five steps, who acts in each, and average days for Secret and Top Secret level cases. Sources: E.O. 12968, 32 CFR 117.10, SEAD 4, FY2026-Q3 progress report.", width: 1600, height: 900}
  infographic: {alt: "Security clearance infographic: applicants pay nothing, while agencies pay DCSA $455 for a standard Tier 3 and $5,890 for a Tier 5; who sponsors each route; four checks before interim Secret access and six before Top Secret; the 13 SEAD 4 guidelines in five groups; and the four steps after a denial", caption: "Cost, sponsors, interim checks and the 13 guidelines on one page, from DCSA, the State Department, 32 CFR 117.10, SEAD 4, SEAD 7 and SEAD 8.", width: 1200, height: 4329}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from E.O. 12968, 32 CFR 117.10 and 66.6, SEAD 7, State Department FAQs, GAO and the FY2026-Q3 progress report."
  props: {"title": "What is your route to a clearance?", "prompt": "Pick your situation. You get the route, the next step and the rule behind it. No route costs the applicant anything.", "start": "q1", "questions": {"q1": {"question": "Which describes you best?", "options": [{"label": "I have, or am close to, a job offer", "next": "qoffer"}, {"label": "I work for a contractor now", "next": "qcontractor"}, {"label": "I am joining the military", "next": "military"}, {"label": "I am a student or new graduate", "next": "student"}, {"label": "I was not born a US citizen, or I hold another citizenship", "next": "qcitizen"}, {"label": "I held a clearance before", "next": "qprior"}, {"label": "I want a clearance first, then a job", "next": "qfirst"}]}, "qoffer": {"question": "Who is the offer from?", "help": "The posting normally says which clearance level the job needs.", "options": [{"label": "A federal agency", "next": "federal"}, {"label": "A defense or government contractor", "next": "contractoroffer"}]}, "qcontractor": {"question": "Does your work need classified access?", "options": [{"label": "Yes, my task requires it", "next": "qfcl"}, {"label": "No, but a clearance would help my career", "next": "noneed"}]}, "qfcl": {"question": "Is your company already cleared (does it hold a facility clearance)?", "help": "Your security office or contracts team will know.", "options": [{"label": "Yes", "next": "employee"}, {"label": "No, or I am self-employed", "next": "nofcl"}]}, "qcitizen": {"question": "What is your status today?", "options": [{"label": "Naturalized US citizen", "next": "naturalized"}, {"label": "US citizen who also holds another citizenship", "next": "dual"}, {"label": "Permanent resident or foreign national", "next": "laa"}]}, "qprior": {"question": "How did it end, and how long ago?", "options": [{"label": "I left the job less than 24 months ago", "next": "recent"}, {"label": "I left between 24 months and 5 years ago", "next": "middle"}, {"label": "I left more than 5 years ago", "next": "longago"}, {"label": "It was denied or revoked", "next": "denied"}]}, "qfirst": {"question": "How do you plan to get it?", "options": [{"label": "Apply on my own", "next": "alone"}, {"label": "Pay a company or person who offers one", "next": "paid"}]}}, "results": {"federal": {"badge": "Agency sponsors you", "tone": "yes", "title": "Accept the conditional offer", "summary": "The agency designates the position, then starts the vetting once you accept. Nothing happens on the clearance before that point.", "steps": ["Accept the conditional offer in writing.", "Wait for the eApp invitation and fill in the SF 86.", "Give fingerprints when the agency schedules them.", "Ask HR whether a preliminary or temporary decision lets you start sooner."], "url": "https://www.state.gov/security-clearance-faqs/", "urlLabel": "State Department, Security Clearance FAQs"}, "contractoroffer": {"badge": "Company sponsors you", "tone": "yes", "title": "Get the offer, and your acceptance, in writing", "summary": "A cleared contractor may request your investigation before your first day, but only with a written commitment that you have accepted in writing. The commitment must say you start within 45 days of being granted eligibility.", "steps": ["Accept the offer in writing.", "Show the facility security officer (FSO) original proof of citizenship.", "Complete the SF 86 in eApp; the FSO reviews it for completeness only."], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10(c), (d) and (f)"}, "employee": {"badge": "Company sponsors you", "tone": "yes", "title": "Ask your FSO to request eligibility", "summary": "The company must decide that access is essential to a classified contract before it submits you, and it must keep the number of requests to the minimum.", "steps": ["Ask your program manager to confirm the need for access.", "Give the FSO original proof of citizenship.", "Complete the SF 86 in eApp."], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10(a)"}, "nofcl": {"badge": "Company first", "tone": "maybe", "title": "The company needs its own clearance first", "summary": "A contractor cannot request its own facility clearance. The government or an already cleared contractor has to sponsor the company for a real classified contract. A self-employed expert can instead be cleared as a consultant of the cleared company that uses them.", "steps": ["Find the contract that requires classified access.", "Ask the government customer or prime contractor to sponsor the company.", "If you work alone, ask the prime about consultant status."], "url": "https://www.state.gov/facility-security-clearance-fcl-faq", "urlLabel": "State Department, Facility Security Clearance FAQ"}, "noneed": {"badge": "Not possible", "tone": "no", "title": "No need for access, no clearance", "summary": "Agencies may request eligibility only for a demonstrated, foreseeable need, and contractors may not build a pool of cleared employees in case work turns up.", "steps": ["Apply inside your company for a role on a classified contract.", "Look for postings that say 'must be able to obtain' a clearance. Those employers expect to sponsor."], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/pdf/95-19654.pdf", "urlLabel": "E.O. 12968, section 2.1(b)(2)"}, "military": {"badge": "Your service sponsors you", "tone": "yes", "title": "The investigation is part of joining", "summary": "Every applicant is investigated to national security standards during entry. You can ship to training once the investigation is submitted and the advance fingerprint check is clear. The job you sign for decides whether you need Secret or Top Secret.", "steps": ["Tell your recruiter which jobs you want and ask which level each needs.", "Fill in the SF 86 truthfully; your recruiter is not the one who decides.", "Keep a copy for later assignments."], "url": "https://www.ecfr.gov/current/title-32/section-66.6", "urlLabel": "32 CFR 66.6(b)(8)(vi)"}, "student": {"badge": "Through an internship or first job", "tone": "maybe", "title": "Get the conditional offer, then the clearance", "summary": "An applicant is someone with an authorized conditional offer for a job that needs classified access. For a student, that usually means a cleared internship or an entry-level offer. Apply early: vetting runs for months.", "steps": ["Apply for internships whose posting names a clearance.", "Keep a list of addresses, jobs and foreign trips from now on.", "Stay away from illegal drugs, including marijuana, which is still illegal under federal law."], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/pdf/95-19654.pdf", "urlLabel": "E.O. 12968, section 1.1(b)"}, "naturalized": {"badge": "Eligible", "tone": "yes", "title": "Same route as any US citizen", "summary": "The rule asks for US citizenship, not birth in the US. Contractors accept a naturalization certificate or a US passport as proof, in the original or as a certified copy.", "steps": ["Find a sponsor: an agency, a service or a cleared contractor.", "Have your certificate number and date ready for SF 86 Section 9."], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10(c)(2)"}, "dual": {"badge": "Eligible", "tone": "yes", "title": "Dual citizenship alone does not disqualify you", "summary": "Adjudicators look for a preference for the other country, a conflict with US interests or an attempt to hide it. Disclose every citizenship and foreign passport on the SF 86.", "steps": ["List each citizenship and foreign passport in SF 86 Section 10.", "Keep proof if you have renounced one."], "url": "https://www.state.gov/security-clearance-faqs/", "urlLabel": "State Department, Guideline C answer"}, "laa": {"badge": "No clearance", "tone": "no", "title": "Only a Limited Access Authorization, and rarely", "summary": "Non-citizens cannot be granted a clearance or temporary eligibility. If you have a rare skill that is urgently needed and no cleared or clearable citizen is available, the government can approve limited access. It never covers Top Secret.", "steps": ["Ask the employer whether the contract supports an LAA request.", "Otherwise look for unclassified work, or return after naturalization."], "url": "https://www.ecfr.gov/current/title-32/section-117.10", "urlLabel": "32 CFR 117.10(k) and (l)"}, "recent": {"badge": "Fast track", "tone": "yes", "title": "Tell the new employer: it may only need to be re-approved", "summary": "Eligibility can be re-approved without a new investigation when you left government service no more than 2 years ago, the investigation finished within the past 5 years, nothing has changed and a records check is clean.", "steps": ["Find a job that needs access; you still need a sponsor.", "Give the employer your old agency, level and dates.", "Certify in writing that nothing has changed, or say what has."], "url": "https://www.govinfo.gov/content/pkg/FR-1995-08-07/pdf/95-19654.pdf", "urlLabel": "E.O. 12968, section 3.3(d)"}, "middle": {"badge": "Partly redone", "tone": "maybe", "title": "Expect a new questionnaire and some checks", "summary": "Past 24 months, the older rules call for new vetting. Newer Trusted Workforce 2.0 rules let an agency choose a lighter process when the break is under 36 months, and re-check rather than restart up to 5 years. Agencies are still moving over.", "steps": ["Get a sponsor.", "Fill in a new SF 86.", "Ask the security office which rule set it applies to a break like yours."], "url": "https://www.cdse.edu/Portals/124/Documents/student-guides/IF142-guide.pdf", "urlLabel": "CDSE IF142 student guide, re-establishing trust"}, "longago": {"badge": "Start again", "tone": "maybe", "title": "Treat it as a first clearance", "summary": "After more than 5 years away, ODNI officials told GAO, an initial vetting determination is done again. Your old record still counts as history, so list it in SF 86 Section 25.", "steps": ["Get a sponsor.", "Complete a full SF 86.", "List the old investigation, level and agency."], "url": "https://www.gao.gov/products/gao-25-107325", "urlLabel": "GAO-25-107325"}, "denied": {"badge": "Wait, then reapply", "tone": "no", "title": "Expect at least one year", "summary": "Someone found ineligible should normally stay ineligible for a minimum of one year from the denial or revocation, unless there are mitigating factors. After that you still need a sponsor.", "steps": ["Keep the written reasons you were given.", "Fix the issue and collect proof, for example debt payments.", "Answer 'yes' in SF 86 Section 25.2; it asks about any denial, ever."], "url": "https://archive.dni.gov/files/NCSC/documents/Regulations/SEAD-7_BI_ReciprocityU.pdf", "urlLabel": "SEAD 7, paragraph E.2.g"}, "alone": {"badge": "Not possible", "tone": "no", "title": "There is no form an individual can submit", "summary": "The SF 86 reaches you through an agency or a cleared employer. Filling in the public PDF on your own starts nothing.", "steps": ["Search for jobs that say 'clearance required' or 'able to obtain'.", "Use the time to gather SF 86 records."], "url": "https://www.state.gov/security-clearance-faqs/", "urlLabel": "State Department, Security Clearance FAQs"}, "paid": {"badge": "Stop", "tone": "no", "title": "A clearance cannot be bought", "summary": "In December 2026 the Justice Department charged five people over an alleged scheme to sell Secret and Top Secret clearances to buyers with no legitimate need for them. The charges are allegations. Prosecutors told buyers to turn themselves in to the FBI.", "steps": ["Do not pay, and do not send your Social Security number.", "Real sponsors are employers, and they do not charge you for it."], "url": "https://federalnewsnetwork.com/intelligence-community/2026/12/justice-department-charges-5-in-massive-breach-of-security-clearance-system/", "urlLabel": "Federal News Network, December 18, 2026"}}, "footnote": "Built by StudyDex from E.O. 12968, 32 CFR 117.10 and 66.6, SEAD 7, the State Department FAQs, GAO-25-107325 and the FY2026-Q3 progress report. A study aid, not legal advice: your security office or FSO decides how a rule applies to you."}
faq:
  - q: "Can I get a security clearance on my own?"
    a: "No. The State Department says applicants cannot start an application themselves, and E.O. 12968 lets agencies request eligibility only for a demonstrated, foreseeable need. You need a conditional offer or a job at a federal agency, a military service or a cleared contractor. The employer then opens the SF 86 for you in eApp."
  - q: "How do you get a Top Secret clearance?"
    a: "You get a job that needs one. The steps match a Secret clearance, but the position is critical-sensitive or special-sensitive and the investigation is a Tier 5, moving to the new High tier. It takes longer: 205 days on average against 92 for Secret, for the fastest 90% of cases in October to December 2025."
  - q: "Can I start work before my clearance is final?"
    a: "Often, yes. SEAD 8 allows temporary eligibility, commonly called an interim clearance, after a favorable SF 86 review, citizenship check and FBI fingerprint check, with extra checks for Top Secret. It normally lasts no more than a year and can be withdrawn at any time if disqualifying information appears."
  - q: "What disqualifies you from a security clearance?"
    a: "Current illegal drug use is the clearest bar: SEAD 4 prohibits granting eligibility to an unlawful user of a controlled substance, with no waiver. Most other issues, such as debt, arrests or foreign ties, are weighed as a whole under 13 guidelines. The SF 86 itself says your prospects are better if you answer every question truthfully and completely."
  - q: "Does a bad credit score stop you from getting a clearance?"
    a: "Not by itself. The State Department says adjudicators consider what caused the debt and what you did about it. The SF 86 asks about unpaid taxes, collections, defaults, judgments and debts more than 120 days late in the past seven years. Bring proof of payment plans or settled accounts."
  - q: "Is a public trust position a security clearance?"
    a: "No. Public trust jobs need a background investigation and a suitability or fitness decision, not eligibility for classified information. They use the SF 85P instead of the SF 86. If a posting says \"public trust,\" passing that check does not give you a Secret or Top Secret clearance."
---
## How do you get a security clearance?

**You cannot apply for a security clearance yourself. An employer has to need you to have one: a federal agency, a military service or a cleared contractor offers you a job that requires classified information, then requests the clearance for you.** You complete the SF 86, the government investigates your background, and an adjudicator decides.

The reason is in Executive Order 12968. Agencies may request eligibility only for a demonstrated, foreseeable need, and must keep the number of cleared people to a minimum. The employer is your sponsor, and the sponsor differs by route:

| Your route | Who sponsors you | When the process can start | Rule |
|---|---|---|---|
| Federal civilian job | The hiring agency | After you accept a conditional offer | E.O. 12968 §1.1(b); State Department FAQ |
| Contractor job | The cleared company, through its facility security officer (FSO) | After a written offer you accept in writing | 32 CFR 117.10(f) |
| Independent consultant | The cleared company using you | Once the company needs you on classified work | 32 CFR 117.10(a)(7) and (m) |
| Military service | Your service | During entry processing | 32 CFR 66.6(b)(8)(vi) |
| Student | The agency or company offering the internship | After a conditional offer | E.O. 12968 §1.1(b) |

More courses on handling classified information are in the [DoD security training hub](/study-guides/dod-security-training).

## What are the steps to get a security clearance?

There are five: a sponsoring job offer, the SF 86 and fingerprints, the background investigation, adjudication, and access with continuous vetting. You act in the first two. Investigators and adjudicators handle the next two, and the last one lasts as long as you hold the job.

{{figure:diagram}}

1. **Offer and position designation.** The agency or contract sets the level the job needs. You cannot pick a higher one.
2. **SF 86 and fingerprints.** You get an invitation to eApp, the online system that replaced e-QIP. Contractors must also show original or certified proof of citizenship in person. Answers given to industry in March 2026 rule out email and video.
3. **Investigation.** The Defense Counterintelligence and Security Agency (DCSA) runs most of them. Investigators check records, may interview you, and talk to people who know you. For the jobs behind a Secret-level case, see [the positions the Tier 3 investigation covers](/study-guides/government-civics/the-tier-3-investigation-is-designated-for-the-following-positions).
4. **Adjudication.** A trained adjudicator applies the 13 guidelines in Security Executive Agent Directive (SEAD) 4. DCSA does this for the Department of War and cleared industry; other agencies decide for their own staff.
5. **Access.** You sign the SF 312 nondisclosure agreement and get only what you have a need to know. You are then enrolled in continuous vetting, which [replaced the periodic reinvestigation](/study-guides/government-civics/which-periodic-reinvestigation-is-required-for-continued-secret).

Since March 2026, applicants can follow their case in DCSA's Individual Engagement Platform, which shows its status.

The SF 86 asks for ten years of addresses, schools and jobs, and the interview may ask for originals. Keep passports, naturalization papers, court records and discharge papers together before the invitation arrives.

{{product:fireproof-box}}

## How long does it take to get a security clearance?

Plan on about three months for Secret and five to seven for Top Secret, though many people start work sooner on a preliminary decision. The latest government-wide figures come from the FY2026-Q3 progress report, which covers April to June 2026.

| Stage | Secret level (moderate risk) | Top Secret level (high risk) | What is measured |
|---|---|---|---|
| Preliminary decision to start work | 11 days | 24 days | Agencies that report, FY2026-Q3 |
| DCSA investigation only | 57 days | 82 days | All initial cases, FY2026-Q3 |
| Start to final decision | 92 days | 205 days | Fastest 90%, FY2026-Q1 |
| Start to final decision, projected | 82 days | 146 days | Fastest 90%, FY2026-Q3 |

Read the last column before you compare numbers from other sites. "Fastest 90%" leaves out the slowest tenth of cases, so your own wait can be longer.

What slows a case down:

- **A rejected package.** DCSA sent back 2.9% of submissions in that quarter, and each took 12.5 days on average to fix. Missing fingerprints and incomplete forms are named causes.
- **Time abroad.** The State Department lists extensive overseas activity as a common delay.
- **Slow replies** when an investigator calls or asks for a document.

## How do you get a Top Secret clearance?

The same way, through a job that needs it. There is no upgrade you can request yourself. What changes is the position's sensitivity, the depth of the investigation and the checks behind an interim decision.

| | Confidential or Secret | Top Secret |
|---|---|---|
| Position | Noncritical-sensitive | Critical- or special-sensitive |
| Investigation today | Tier 3 | Tier 5 |
| New Trusted Workforce 2.0 tier | Moderate | High |
| Checks before temporary access | Favorable SF 86 review, citizenship, FBI fingerprint check, investigation opened | The same, plus an FBI name check and an NCIC check |
| Temporary access limit | One year unless extended | One year unless extended |

The three-tier model is arriving in stages. The FBI became the first agency approved to run the new investigations in April 2026, and the rest are due by the end of FY2027.

Sensitive Compartmented Information (SCI) and special access programs are decided separately by the office that owns them, and some agencies add a polygraph.

## Who is eligible, and who gets denied?

You must be a US citizen, and your record must show loyalty, honesty, reliability and sound judgment. Non-citizens can only receive a Limited Access Authorization, which is rare and never covers Top Secret. Dual citizenship alone does not disqualify you.

Adjudicators weigh the whole person under the SEAD 4 guidelines: allegiance, foreign influence, foreign preference, sexual behavior, personal conduct, finances, alcohol, drugs, psychological conditions, criminal conduct, handling protected information, outside activities and use of information technology. These are the standards behind [the DoD Personnel Security Program](/study-guides/government-civics/the-personnel-security-program-protects-national-security).

- **Current illegal drug use is a flat bar**, and marijuana still counts under federal law.
- **Mental health care is not a reason for denial.** The SF 86 itself says that seeking care may help your case.
- **Debt is judged by cause and response.** Show what you have done about it.

If you are turned down, E.O. 12968 gives you written reasons, a chance to reply, and an appeal to a panel. Expect to wait at least a year before trying again.

## How much does a security clearance cost?

Nothing for you. The government funds clearance processing, and the State Department says there is no cost to the contractor either. Agencies pay DCSA: for fiscal year 2027 its published rates for non-DoD customers are $455 for a standard Tier 3 and $5,890 for a Tier 5.

So treat any offer to sell you a clearance as a crime, not a shortcut. On December 17, 2026, the Justice Department announced charges against five people over an alleged scheme that sold clearances to more than 1,000 buyers for up to $3,000. The charges are allegations. Prosecutors also told buyers to turn themselves in to the FBI.

What you can spend money and time on is qualifying for the job. Many cleared IT roles ask for a certification as well as a clearance, and unlike the clearance, you can earn that before anyone hires you.

{{product:security-plus-book}}

{{figure:infographic}}

## Sources

- [Executive Order 12968, Access to Classified Information (60 FR 40245, August 7, 1995)](https://www.govinfo.gov/content/pkg/FR-1995-08-07/pdf/95-19654.pdf)
- [32 CFR 117.10, Determination of eligibility for access to classified information for contractor employees](https://www.ecfr.gov/current/title-32/section-117.10)
- [32 CFR 66.6, Enlistment, appointment, and induction criteria](https://www.ecfr.gov/current/title-32/section-66.6)
- [SEAD 4, National Security Adjudicative Guidelines (effective June 8, 2017)](https://www.energy.gov/sites/prod/files/2018/02/f48/SEAD4_20170608.pdf)
- [SEAD 7, Reciprocity of Background Investigations and National Security Adjudications (November 9, 2018)](https://archive.dni.gov/files/NCSC/documents/Regulations/SEAD-7_BI_ReciprocityU.pdf)
- [SEAD 8, Temporary Eligibility (May 18, 2020)](https://archive.dni.gov/files/NCSC/documents/Regulations/SEAD-8_Temporary_Eligibility_U.pdf)
- [Trusted Workforce 2.0 Quarterly Progress Report, FY2026-Q3](https://assets.performance.gov/files/Personnel_Vetting_QPR_(FY26-Q3).pdf)
- [Personnel Vetting Basics fact sheet, Performance Accountability Council](https://assets.performance.gov/files/PV_Basics_Fact_Sheet.pdf)
- [GAO-25-107325, Federal Workforce: personnel vetting survey and Trusted Workforce 2.0 status](https://www.gao.gov/products/gao-25-107325)
- [U.S. Department of State, Security Clearance FAQs](https://www.state.gov/security-clearance-faqs/)
- [U.S. Department of State, Facility Security Clearance FAQ](https://www.state.gov/facility-security-clearance-fcl-faq)
- [NISPPAC meeting, March 18, 2026, questions and answers (National Archives)](https://www.archives.gov/files/isoo/oversight-groups/nisppac/nisppac-meeting-march-18.-2026-qas.pdf)
- [OPM, Standard Form 86, Questionnaire for National Security Positions](https://www.opm.gov/forms/pdf_fill/sf86.pdf)
- [DCSA, Federal Investigations Notice 25-03, FY 2027 billing rates](https://www.dcsa.mil/Portals/128/Documents/about/err/DCSA_FIN_25-03_FY27_Billing_Rates.pdf)
- [Federal News Network, Justice Department charges 5 in alleged scheme to sell US security clearances (December 18, 2026)](https://federalnewsnetwork.com/intelligence-community/2026/12/justice-department-charges-5-in-massive-breach-of-security-clearance-system/)

Last checked: December 23, 2026.
