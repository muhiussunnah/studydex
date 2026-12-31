---
title: "Good Clinical Practice (GCP): Meaning, Principles and Who Needs the Training"
slug: "good-clinical-practice"
subject: "research-ethics-citi"
volume: 135000
publishAt: "2027-03-13T21:31:00.000Z"
updated: "2027-03-13"
answer: "Good clinical practice (GCP) is the international standard for planning, running, recording and reporting clinical trials with people. It has two aims: protect the participants and produce results that can be trusted. The current version is ICH E6(R3), which FDA published as guidance in September 2025. Staff on NIH-funded trials need GCP training and a refresher at least every three years."
metaTitle: "Good Clinical Practice (GCP): Principles and Training"
metaDescription: "Good clinical practice is the international standard for running clinical trials. See the 11 principles in plain words and check if you need GCP training."
products: ["index-cards", "highlighters", "lab-notebook", "henrietta-lacks"]
figures:
  diagram: {"alt": "Who requires good clinical practice training: NIH-funded trial staff yes, at least every three years; company-sponsored trials decided by the sponsor, usually about three years; VA research no longer requires GCP but does require human subjects training every three years; other trials follow the institution", "caption": "Who asks for GCP training and how often. Sources: NIH NOT-OD-16-148 and NIDCD; 21 CFR 312.53; VA Office of Research and Development; TransCelerate.", "width": 1600, "height": 900}
  infographic: {"alt": "Good clinical practice infographic: the 11 principles of ICH E6(R3) in plain words, grouped as people first, good science and trusted results; the versions from E6(R1) in 1996 and E6(R2) in 2016 to E6(R3) in January 2025 and Annex 2 in June 2026; NIH refreshers at least every three years and an 80 percent pass mark in the free NIDA course", "caption": "The 11 principles of ICH E6(R3) in plain words and the dates of each version. Sources: ICH E6(R3) consolidated guideline, June 16, 2026; FDA notices of September 9, 2025 and December 3, 2026.", "width": 1200, "height": 3757}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from the NIH training policy, 21 CFR 312.53, 45 CFR 46.102, the VA research training page and ICH E6(R3)."
  props: {"title": "GCP training checker", "prompt": "Three questions: your part in the study, who pays for it, and your last course.", "start": "q1", "questions": {"q1": {"question": "Which one describes your part?", "help": "A clinical trial assigns people to an intervention and measures a health outcome (45 CFR 46.102(b)). Surveys and chart reviews are usually not trials.", "options": [{"label": "I run, oversee, manage or work on a clinical trial at a site", "next": "q2"}, {"label": "I work for a sponsor or contract research organization", "next": "r_sponsor"}, {"label": "Human research, but not a clinical trial", "next": "r_notrial"}, {"label": "I sit on an IRB or ethics committee", "next": "r_irb"}]}, "q2": {"question": "Who funds or runs the trial?", "help": "With two funders, follow the stricter rule.", "options": [{"label": "NIH, fully or partly", "next": "q_nih"}, {"label": "A drug, biologic or device company", "next": "q_ind"}, {"label": "VA research", "next": "r_va"}, {"label": "A university, hospital or foundation", "next": "r_inst"}]}, "q_nih": {"question": "When did you last finish a GCP course?", "help": "Look at the completion date, not the date you signed up.", "options": [{"label": "Never, or I have no certificate", "next": "r_nih_new"}, {"label": "More than 3 years ago", "next": "r_nih_old"}, {"label": "Within the last 3 years", "next": "r_nih_ok"}]}, "q_ind": {"question": "When did you last finish a GCP course?", "help": "Look at the completion date and at the version of ICH E6 named on the certificate.", "options": [{"label": "Never, or I have no certificate", "next": "r_ind_new"}, {"label": "More than 3 years ago", "next": "r_ind_old"}, {"label": "Within the last 3 years", "next": "r_ind_ok"}]}}, "results": {"r_nih_new": {"badge": "Train first", "tone": "no", "title": "NIH expects GCP training before you work on the trial", "summary": "NIH's policy covers investigators and staff who conduct, oversee or manage an NIH-funded clinical trial, including behavioral trials.", "steps": ["Ask your research office which course it accepts. NIH names no single required course.", "Save the certificate. NIH can ask for it.", "Put a refresher in your calendar for three years after the completion date."], "url": "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-16-148.html", "urlLabel": "NIH notice NOT-OD-16-148"}, "r_nih_old": {"badge": "Refresh now", "tone": "no", "title": "Your training is older than NIH's three-year limit", "summary": "NIH asks for a refresher at least every three years. A course that follows ICH E6(R3) meets the policy.", "steps": ["Take a refresher or repeat the basic course, whichever your office accepts.", "Check that the course names E6(R3).", "File the new certificate with the study records."], "url": "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-16-148.html", "urlLabel": "NIH notice NOT-OD-16-148"}, "r_nih_ok": {"badge": "Current for NIH", "tone": "yes", "title": "You are inside the three-year window", "summary": "Add three years to the completion date to get your next deadline. A course on the older E6(R2) version does not have to be redone just because E6(R3) came out, unless your institution says so.", "steps": ["Check your institution's own deadline. It can be shorter.", "Take the E6(R3) version at your next refresher."], "url": "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-16-148.html", "urlLabel": "NIH notice NOT-OD-16-148"}, "r_ind_new": {"badge": "Expect to train", "tone": "no", "title": "The sponsor will almost certainly ask for a GCP certificate", "summary": "FDA rules do not name a GCP course. They tell the sponsor to pick only investigators qualified by training and experience (21 CFR 312.53(a)), and sponsors use a GCP certificate as part of the proof.", "steps": ["Ask the sponsor or monitor which version of ICH E6 it accepts.", "Pick a course that says it meets the TransCelerate minimum criteria, so other sponsors can accept it too."], "url": "https://www.ecfr.gov/current/title-21/section-312.53", "urlLabel": "21 CFR 312.53"}, "r_ind_old": {"badge": "Ask the sponsor", "tone": "maybe", "title": "Most sponsors look for training from about the last three years", "summary": "This is an industry habit, not an FDA rule. The sponsor alone decides what it accepts at the start of a study.", "steps": ["Send the monitor your certificate before the site opens.", "Plan on an E6(R3) course if the sponsor has no other preference."], "url": "https://www.transcelerate-gcp-mutual-recognition.com/home", "urlLabel": "TransCelerate GCP mutual recognition"}, "r_ind_ok": {"badge": "Probably accepted", "tone": "yes", "title": "Your certificate fits the usual three-year window", "summary": "Now check the version. FDA published E6(R3) in September 2025, and some sponsors want it named on the certificate.", "steps": ["Look for the statement about the TransCelerate minimum criteria on the certificate.", "If it names E6(R2), ask whether the sponsor wants an update."], "url": "https://www.transcelerate-gcp-mutual-recognition.com/home", "urlLabel": "TransCelerate GCP mutual recognition"}, "r_va": {"badge": "Local rule", "tone": "maybe", "title": "VA's research office no longer requires GCP training", "summary": "It requires training in human subjects protection at least every three years. Each VA facility decides whether to offer GCP training, and an NIH or industry funder can still ask for it.", "steps": ["Finish the human subjects course your facility names.", "Ask the facility research office about GCP.", "If NIH or a company funds the trial, go back and pick that answer too."], "url": "https://www.research.va.gov/programs/ePROS/education/ord_training/researcher_training.cfm", "urlLabel": "VA Office of Research and Development"}, "r_inst": {"badge": "Ask the IRB office", "tone": "maybe", "title": "Your institution sets the rule", "summary": "No federal rule asks for GCP training because of a university or foundation grant. Many universities ask for it anyway for every clinical trial.", "steps": ["Look up the training page of your IRB or research office.", "If the trial tests a drug or device, FDA rules apply no matter who pays."], "url": "https://www.ecfr.gov/current/title-21/part-312", "urlLabel": "21 CFR Part 312"}, "r_sponsor": {"badge": "Yes, for your role", "tone": "yes", "title": "Sponsor staff need training that fits the job", "summary": "ICH E6(R3) says a sponsor should use qualified people for each task and names monitors, auditors and data managers among them. Your company sets the course and the interval.", "steps": ["Follow the company's training plan.", "Read the sponsor section of Annex 1, not only the investigator section."], "url": "https://database.ich.org/sites/default/files/ICH%20E6%28R3%29_Step4_FinalConsolidatedGuideline_2026_0616_.pdf", "urlLabel": "ICH E6(R3), Annex 1, section 3"}, "r_notrial": {"badge": "Usually no", "tone": "no", "title": "GCP is written for clinical trials", "summary": "A survey, interview study or chart review needs human subjects training and IRB rules, not GCP. Some schools assign GCP to everyone, so check the list you were given.", "steps": ["Finish the human subjects course your IRB names.", "If the study later assigns people to an intervention, ask again."], "url": "https://www.ecfr.gov/current/title-45/section-46.102", "urlLabel": "45 CFR 46.102, definition of clinical trial"}, "r_irb": {"badge": "Know the IRB part", "tone": "maybe", "title": "IRB members need the review rules first", "summary": "Annex 1, section 1 of ICH E6(R3) covers the ethics committee. Your board decides which courses its members take.", "steps": ["Read section 1 of Annex 1.", "Follow 21 CFR Part 56 for FDA-regulated studies."], "url": "https://www.ecfr.gov/current/title-21/part-56", "urlLabel": "21 CFR Part 56"}}, "footnote": "Study aid, not a compliance decision. Your institution or sponsor can always ask for more than the federal minimum."}
faq:
  - q: "How long is GCP certification good for?"
    a: "Three years is the usual limit. NIH asks trial staff to refresh their training at least every three years, and most sponsors look for a course from about the last three years. FDA sets no expiration date for a GCP certificate. Your institution can choose a shorter period, so go by its date."
  - q: "Do I have to retake GCP because of E6(R3)?"
    a: "Usually not before your normal refresher. NIH accepts E6(R3) courses and did not order anyone to retrain early. Northwestern University, for example, tells its staff that E6(R2) training stays valid until its own end date. A sponsor or a country can ask for more: Health Canada applies E6(R3) from April 1, 2026."
  - q: "Is GCP the same as human subjects training?"
    a: "No. Human subjects training teaches the Belmont principles, consent and IRB review for all research with people. GCP adds the rules for running a clinical trial: the protocol, delegation, safety reports, records and investigational products. Many trial staff need both, and one usually does not replace the other."
  - q: "Is there an official GCP certification?"
    a: "No government agency certifies people in GCP. A course gives you a certificate of completion. Professional certifications, such as ACRP-CP from the Association of Clinical Research Professionals or CCRP from SOCRA, are separate exams about a clinical research career. Job ads that say \"GCP certified\" normally mean the course certificate."
  - q: "Does GCP apply to medical device trials?"
    a: "Yes in spirit, but through other documents. ICH E6 is written for investigational medicines. Device trials in the United States follow 21 CFR Part 812, along with the consent and IRB rules in Parts 50 and 56. The international standard for device trials is ISO 14155, and many GCP courses cover both."
  - q: "Who is responsible when the investigator delegates a task?"
    a: "The investigator. ICH E6(R3) lets an investigator hand activities to other people, but the investigator keeps the overall responsibility and has to supervise. The same goes for a sponsor that hires a contract research organization. Delegation should be written down, except for some tasks done as part of normal care."
---
## What is good clinical practice?

**Good clinical practice is a quality and ethics standard for clinical trials: how to design them, run them, record them and report them.** A trial that follows it protects the people who take part and gives results that a regulator can rely on.

The text most people mean is ICH E6, written by the International Council for Harmonisation. [The purpose of the ICH](/study-guides/research-ethics-citi/a-primary-purpose-of-the-ich-is-to) is to give regulators one shared set of rules, so a study does not have to be repeated for each country. FDA also defines GCP in its own rules, at 21 CFR 312.120, where it decides whether to accept foreign study data.

GCP covers clinical trials, meaning studies that assign people to an intervention and measure what happens. A survey or a chart review is research with people too, but it is not a trial.

## Who needs GCP training?

**Anyone who conducts, oversees or manages an NIH-funded clinical trial, and in practice almost everyone who works on a company-sponsored trial.** The source of the rule differs, and so does the deadline.

{{figure:diagram}}

| Your trial | Who asks for GCP | Refresher |
|---|---|---|
| NIH-funded, including behavioral trials | NIH policy NOT-OD-16-148, in effect since January 1, 2017 | At least every 3 years |
| Drug or biologic study under FDA rules | The sponsor. 21 CFR 312.53(a) says it may select only investigators qualified by training and experience | Set by the sponsor, usually about 3 years |
| VA research | Nobody at the national level any more. Human subjects training is required instead | Human subjects: at least every 3 years |
| Studies in NIDA's Clinical Trials Network | The network | Certificate expires after 3 years |
| University or foundation money only | Your institution, if it chooses to | Set by the institution |

The VA row surprises people, because older VA pages did require GCP. The current page of VA's Office of Research and Development says the requirement is gone and leaves the choice to each facility.

NIH does not name one required course. It accepts a class, an academic program or certification from a recognized professional group, and it expects you to keep the proof.

## What are the 11 principles of ICH GCP?

**ICH E6(R3) has 11 principles. The older E6(R2) had 13.** If a course or a flashcard says 13, it was written for the old version. The wording below is ours, and so are the examples.

| # | Principle in plain words | What it looks like at a site |
|---|---|---|
| 1 | Participants' rights, safety and well-being come first | A visit is stopped when a participant feels unwell, even if data are lost |
| 2 | Consent is free and informed | The consent talk happens before any study procedure |
| 3 | An IRB or ethics committee reviews the trial | No enrollment until approval arrives |
| 4 | The science is sound and up to date | New safety findings can change the protocol |
| 5 | Qualified people do the work | A nurse's training is on file before she doses anyone |
| 6 | Quality is built in from the start | The team lists the few errors that would ruin the trial |
| 7 | Effort matches the risk | Dosing data are checked harder than hair color |
| 8 | The protocol is clear and can be carried out | Visit windows that real patients can keep |
| 9 | Results are reliable | Every number can be traced to its first record |
| 10 | Roles are clear and written down | A signed list shows who may do what |
| 11 | Study products are made and handled correctly | Temperature logs for the study drug |

Principles 6 and 7 are where the new version differs most. For a side-by-side of E6(R2) and E6(R3), see the table in the ICH guide linked above.

If you have to know the list for a course, put the number on one side of a card and the site example on the other.

{{product:index-cards}}

## What is the current version of GCP?

**ICH E6(R3), complete since June 2026.** It came in two steps, and FDA followed each one.

| Date | What happened |
|---|---|
| May 1, 1996 | ICH adopts the first E6; a corrected text, E6(R1), follows on June 10 |
| November 9, 2016 | E6(R2) adds risk-based quality management |
| January 6, 2025 | ICH adopts E6(R3): the principles and Annex 1 |
| September 9, 2025 | FDA publishes that part as final guidance |
| June 3, 2026 | ICH adopts Annex 2, on decentralized trials, pragmatic trials and real-world data |
| December 3, 2026 | FDA publishes the complete E6(R3), with Annex 2 |

## Is GCP a law in the United States?

**No. E6(R3) is FDA guidance, and FDA says it is not binding.** The binding rules are regulations: 21 CFR Part 50 on consent, Part 56 on IRBs, Part 312 on drug studies and Part 812 on device studies. A site that follows GCP will usually meet them, but an inspector cites the regulation.

The gap may shrink. On December 21, 2026, FDA proposed to rewrite the sponsor and investigator duties in Part 312 and to line them up with E6(R3). One proposed change would end the requirement for a signed [Form FDA 1572](/study-guides/research-ethics-citi/form-fda-1572-statement-of-investigator-is-legally-binding-between). It is a proposal: comments are open until March 22, 2027, and a final rule would take effect a year after publication. Until then the form is still required.

## Where can I take GCP training for free?

- **NIDA Clinical Trials Network.** Twelve modules, about six hours. You need at least 80 percent on every module quiz. Updated to E6(R3) on April 1, 2026.
- **Society of Behavioral Medicine.** Hosts the free NIH course for social and behavioral trials, with a certificate.
- **NIAID Learning Center.** NIH lists it as an accepted course; it needs a login.
- **CITI Program.** Free to you only if your institution pays for it. Ask before you buy it yourself.

For a company-sponsored trial, look for a line on the certificate saying the course meets the TransCelerate minimum criteria. TransCelerate is a group of drug companies that agreed to accept each other's GCP training. A short "introduction to E6(R3)" course normally does not count.

A course gives you a lot of text with few page numbers. Mark the duties of your own role first.

{{product:highlighters}}

## What do GCP quizzes ask?

Most course quizzes return to the same ideas. These are the rules behind them, so you can answer any wording. They are not items from a real test.

| Idea | Rule to remember | Where it is |
|---|---|---|
| Science or participant? | The participant always wins | Principle 1.1 |
| When is consent signed? | Before the person takes part; emergencies have a narrow exception | Principles 2.1 and 2.4 |
| Who answers for delegated work? | The investigator, or the sponsor for its vendors | Principle 10.1 |
| Who decides on medical care? | A qualified physician or dentist, or another qualified professional where local rules allow it | Principle 1.5 |
| Who hears about a serious adverse event? | The sponsor, immediately. See [adverse event reporting](/study-guides/research-ethics-citi/the-investigator-must-report-adverse-events-to-the) | 21 CFR 312.64(b) |

Patient records in a trial also fall under privacy law, which has its own rules for research; [what HIPAA covers](/study-guides/health-medicine/hipaa-meaning) is the place to start. The other course topics, from Belmont to conflicts of interest, are in the [research ethics (CITI) study guides](/study-guides/research-ethics-citi).

{{figure:infographic}}

## Sources

- [ICH E6(R3) Guideline for Good Clinical Practice, consolidated version (June 16, 2026)](https://database.ich.org/sites/default/files/ICH%20E6%28R3%29_Step4_FinalConsolidatedGuideline_2026_0616_.pdf)
- [FDA, E6(R3) Good Clinical Practice, notice of availability (September 9, 2025)](https://www.federalregister.gov/d/2025-17311)
- [FDA, E6(R3) Good Clinical Practice: Annex 2, notice of availability (December 3, 2026)](https://www.federalregister.gov/d/2026-24478)
- [FDA, Responsibilities of Sponsors and Investigators, proposed rule (December 21, 2026)](https://www.federalregister.gov/d/2026-25972)
- [21 CFR Part 312, sections 312.53, 312.64 and 312.120 (eCFR)](https://www.ecfr.gov/current/title-21/part-312)
- [45 CFR 46.102, definition of clinical trial (eCFR)](https://www.ecfr.gov/current/title-45/section-46.102)
- [NIH, Policy on Good Clinical Practice Training, NOT-OD-16-148](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-16-148.html)
- [NIDCD (NIH), Good Clinical Practice Training](https://www.nidcd.nih.gov/research/clinical-studies/researchers-professionals/gcp-training)
- [VA Office of Research and Development, Training for Researchers](https://www.research.va.gov/programs/ePROS/education/ord_training/researcher_training.cfm)
- [NIDA Clinical Trials Network, GCP course](https://gcp.nidatraining.org/)
- [Society of Behavioral Medicine, GCP for Social and Behavioral Research](https://www.sbm.org/training/good-clinical-practice-for-social-and-behavioral-research-elearning-course)
- [CITI Program, Good Clinical Practice series](https://about.citiprogram.org/series/good-clinical-practice-gcp/)
- [TransCelerate, GCP Training Mutual Recognition Program](https://www.transceleratebiopharmainc.com/collections/good-clinical-practice-gcp-training-mutual-recognition-program/)

Last checked: January 1, 2027.
