---
title: "OSHA 300 Log: What Forms 300, 300A and 301 Are For, and What to Record"
slug: "osha-300-log"
subject: "osha-safety"
volume: 9900
answer: "The OSHA 300 Log is the running list of an establishment's work-related injuries and illnesses that meet OSHA's recording criteria. Form 301 gives the details of each case, and Form 300A is the yearly summary you post from February 1 to April 30. Employers with more than 10 employees must keep all three unless their industry is partially exempt, and must enter each recordable case within seven calendar days."
updated: "2026-12-29"
publishAt: "2026-12-29T13:59:00.000Z"
metaTitle: "OSHA 300 Log, 300A and 301: What to Record and When"
metaDescription: "The OSHA 300 log lists recordable injuries, Form 301 details each case and the 300A is the posted summary. Deadlines, TRIR math and a recordable checker."
products: ["first-aid-kit", "safety-glasses", "hi-vis-vest"]
figures:
  diagram: {alt: "Diagram of the OSHA 300 Log decision: record a case within 7 calendar days if it is work-related, a new case and serious enough; a table pairs medical treatment that is recordable, such as stitches, wound glue, prescription-strength medicine, rigid splints and physical therapy, with first aid that is not, such as bandages, label-dose medicine, elastic wraps and massage", caption: "Three questions decide whether a case goes on the log. Sources: 29 CFR 1904.4 to 1904.7 and OSHA FAQs 7-5 and 7-8.", width: 1600, height: 900}
  infographic: {alt: "OSHA recordkeeping infographic: 8 hours to report a work-related death; what Forms 300, 301 and 300A are; dates for 2026 records from January 2, 2027 to December 31, 2031; which establishments file electronically; an invented TRIR of 5.0 and DART of 3.3 worked out; and the six kinds of privacy case", caption: "The three forms, the dates for 2026 records, electronic filing and the rate formulas, from 29 CFR Part 1904, OSHA and BLS.", width: 1200, height: 3682}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Is this injury OSHA recordable?", "prompt": "Answer for one employee and one case. You get record, do not record, or call OSHA, with the rule.", "start": "kind", "questions": {"kind": {"question": "What kind of case is it?", "help": "Pick the most serious description that fits.", "options": [{"label": "The employee died", "next": "death"}, {"label": "In-patient hospital admission, amputation or loss of an eye", "next": "severe"}, {"label": "Needlestick or cut from something with another person's blood on it", "next": "needle"}, {"label": "A hearing test shows a shift", "next": "hearing"}, {"label": "TB infection, or removed from exposure under an OSHA medical surveillance rule", "next": "special"}, {"label": "Any other injury or illness", "next": "where"}]}, "death": {"question": "When and where did the work incident happen?", "options": [{"label": "The death came within 30 days of the incident", "next": "r8"}, {"label": "The death came more than 30 days after the incident", "next": "rlogonly"}, {"label": "Crash on a public road outside a construction work zone, or on a plane, train, subway or bus", "next": "rlogonly"}]}, "severe": {"question": "Which fits best?", "options": [{"label": "It happened within 24 hours of the work incident, and any admission was for care or treatment", "next": "r24"}, {"label": "It happened more than 24 hours after the work incident", "next": "rlogonly"}, {"label": "Crash on a public road outside a construction work zone, or on a plane, train, subway or bus", "next": "rlogonly"}, {"label": "Admitted only for observation or diagnostic tests", "next": "outcome"}]}, "where": {"question": "How is the case linked to work?", "help": "Anything that happens in the work environment is presumed work-related unless an exception applies.", "options": [{"label": "It happened while doing the job, on site or on a work trip", "next": "outcome"}, {"label": "It happened while working at home", "next": "home"}, {"label": "An earlier injury or illness came back or got worse", "next": "again"}, {"label": "Car crash in the company lot or access road while commuting", "next": "rexcept"}, {"label": "Own lunch, personal task outside working hours, voluntary fitness activity, or a cold or flu", "next": "rexcept"}]}, "home": {"question": "What caused the injury at home?", "options": [{"label": "The paid work itself, such as dropping a box of work files on a foot", "next": "outcome"}, {"label": "The home, such as tripping over the dog or bad house wiring", "next": "rhome"}]}, "again": {"question": "What is the history?", "options": [{"label": "Same problem was recorded before, fully healed, and a work event brought it back", "next": "outcome"}, {"label": "Same recorded problem never fully healed, no new work event", "next": "rupdate"}, {"label": "It began outside work, and a work event made it clearly worse", "next": "outcome"}]}, "outcome": {"question": "What did the case lead to?", "help": "Do not count the day of the injury when you look at days away or restricted days.", "options": [{"label": "Loss of consciousness, even for a moment", "next": "rrecord"}, {"label": "One or more days away from work", "next": "rdays"}, {"label": "Restricted work or a transfer to another job", "next": "rrestrict"}, {"label": "Stitches, wound glue, prescription-strength medicine, a rigid splint or physical therapy", "next": "rtreat"}, {"label": "A diagnosed fracture, punctured eardrum, cancer or chronic irreversible disease", "next": "rsignif"}, {"label": "Only bandages, cold pack, label-dose medicine, a tetanus shot, or a check-up or X-ray", "next": "rfirst"}]}}, "results": {"r8": {"badge": "Call OSHA", "tone": "no", "title": "Report the death to OSHA within 8 hours, then record it", "summary": "Every employer covered by the OSH Act reports a work-related death, including employers with 10 or fewer employees.", "steps": ["Call the nearest OSHA Area Office or 1-800-321-OSHA (6742), or use the online form on osha.gov.", "If the office is closed, do not leave a message: use the 800 number or the online form.", "The 8 hours run from when you or your agent learn of the death.", "If you keep records, enter the case on Forms 300 and 301 within 7 calendar days."], "url": "https://www.ecfr.gov/current/title-29/section-1904.39", "urlLabel": "29 CFR 1904.39"}, "r24": {"badge": "Call OSHA", "tone": "no", "title": "Report it to OSHA within 24 hours, then record it", "summary": "This covers one or more employees admitted as in-patients for treatment, any amputation and any loss of an eye. A fingertip amputation counts even without bone loss.", "steps": ["Call the nearest OSHA Area Office or 1-800-321-OSHA (6742), or use the online form.", "Have ready: establishment, place, time, type of event, names, contact person and a short description.", "If you keep records, enter the case on Forms 300 and 301 within 7 calendar days."], "url": "https://www.ecfr.gov/current/title-29/section-1904.39", "urlLabel": "29 CFR 1904.39"}, "rlogonly": {"badge": "Record only", "tone": "maybe", "title": "No call to federal OSHA, but it goes on your log", "summary": "The reporting duty in 1904.39 has time limits and travel exceptions. The recording duty does not, so employers who keep records still enter the case.", "steps": ["Enter the case on Forms 300 and 301 within 7 calendar days.", "In a State Plan state, check for a stricter reporting rule.", "Update the entry if the outcome changes."], "url": "https://www.ecfr.gov/current/title-29/section-1904.39", "urlLabel": "29 CFR 1904.39"}, "needle": {"badge": "Record", "tone": "yes", "title": "Record it as an injury, without the name", "summary": "A work-related needlestick or cut contaminated with another person's blood or other potentially infectious material is recordable even if only first aid was given.", "steps": ["Write \"privacy case\" where the name would go on Form 300.", "Keep the name on a separate confidential list.", "If an infection is diagnosed later, update the entry and change it to an illness."], "url": "https://www.ecfr.gov/current/title-29/section-1904.8", "urlLabel": "29 CFR 1904.8"}, "hearing": {"badge": "It depends", "tone": "maybe", "title": "Record it if two tests are both met", "summary": "A work-related case is recordable when the audiogram shows a Standard Threshold Shift (an average change of 10 dB or more at 2000, 3000 and 4000 Hz) and the total hearing level in that ear averages 25 dB or more above audiometric zero.", "steps": ["Compare the test with the baseline audiogram. Age correction is allowed for the shift, not for the 25 dB test.", "You may retest within 30 days. If the retest confirms the shift, record within 7 calendar days of it.", "Check the hearing loss column on Form 300."], "url": "https://www.ecfr.gov/current/title-29/section-1904.10", "urlLabel": "29 CFR 1904.10"}, "special": {"badge": "Record", "tone": "yes", "title": "Record it under its own rule", "summary": "TB is recordable when an employee was exposed at work to a known active case and then develops an infection. Medical removal is recordable when an OSHA health standard requires it.", "steps": ["TB: check the respiratory condition column and enter it as a privacy case (1904.11 and 1904.29).", "Medical removal: enter days away or restricted work (1904.9).", "A positive TB test at a pre-employment physical is not recorded."], "url": "https://www.ecfr.gov/current/title-29/section-1904.11", "urlLabel": "29 CFR 1904.11"}, "rrecord": {"badge": "Record", "tone": "yes", "title": "Record it: loss of consciousness always counts", "summary": "A work-related case with any loss of consciousness is recordable, however short.", "steps": ["Enter it on Forms 300 and 301 within 7 calendar days.", "If there were also days away or restricted days, enter that outcome and the day count."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rdays": {"badge": "Record", "tone": "yes", "title": "Record it as days away from work", "summary": "Count calendar days, including weekends and holidays, starting the day after the injury.", "steps": ["Follow the medical recommendation, even if the employee comes in anyway.", "Estimate long absences, then correct the count later.", "You may stop counting at 180 days."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rrestrict": {"badge": "Record", "tone": "yes", "title": "Record it as restricted work or job transfer", "summary": "Work is restricted when the employee cannot do a routine function (something done at least weekly) or cannot work the full shift.", "steps": ["A restriction only for the day of injury does not count.", "\"Light duty\" with no detail: ask the provider. If you cannot find out, record it as restricted.", "Count the days the same way as days away, up to 180."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rtreat": {"badge": "Record", "tone": "yes", "title": "Record it: this is medical treatment", "summary": "Treatment that is not on OSHA's first aid list is medical treatment, whoever gives it. The list in 1904.7(b)(5)(ii) is complete.", "steps": ["No days away or restrictions? Use the box for cases that stayed at work without a transfer or restriction.", "Record it even if the employee declines the recommended treatment."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rsignif": {"badge": "Record", "tone": "yes", "title": "Record it at diagnosis", "summary": "Cancer, chronic irreversible disease, a fractured or cracked bone and a punctured eardrum are recordable when diagnosed, even with no treatment or lost time.", "steps": ["Enter it on Forms 300 and 301 within 7 calendar days.", "Update the entry if days away or restrictions follow."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rfirst": {"badge": "Do not record", "tone": "no", "title": "First aid only: leave it off the log", "summary": "Treatment on the first aid list, observation, counseling and diagnostic tests do not make a case recordable.", "steps": ["Keep an internal note if your company wants one.", "Look again if the employee later needs treatment, days off or a restriction."], "url": "https://www.ecfr.gov/current/title-29/section-1904.7", "urlLabel": "29 CFR 1904.7"}, "rexcept": {"badge": "Do not record", "tone": "no", "title": "A listed exception applies", "summary": "These situations are in the table of exceptions to work-relatedness in 1904.5(b)(2).", "steps": ["Check the exact wording: food poisoning from food the employer supplied is work-related.", "A crash while driving for work is not a commute, so it can be recordable."], "url": "https://www.ecfr.gov/current/title-29/section-1904.5", "urlLabel": "29 CFR 1904.5"}, "rhome": {"badge": "Do not record", "tone": "no", "title": "The home caused it, not the work", "summary": "An injury at home counts only when it happens during paid work and is directly related to doing that work.", "steps": ["Note why you decided it was not work-related.", "Link each teleworker to one of your establishments for cases that do count."], "url": "https://www.ecfr.gov/current/title-29/section-1904.5", "urlLabel": "29 CFR 1904.5"}, "rupdate": {"badge": "Update", "tone": "maybe", "title": "Not a new case: update the old entry", "summary": "If the employee never fully recovered, this is the same case.", "steps": ["Correct the outcome or day count on the original line.", "If a physician gives an opinion on new case or recurrence, follow it."], "url": "https://www.ecfr.gov/current/title-29/section-1904.6", "urlLabel": "29 CFR 1904.6"}}, "footnote": "Built from 29 CFR Part 1904 as shown in the eCFR on December 21, 2026. This is a study aid, not legal advice. Employers that are partially exempt do not keep the log but still make the 8-hour and 24-hour reports."}
  caption: "Built from 29 CFR 1904.5 to 1904.11 and 1904.39, as shown in the eCFR on December 21, 2026."
faq:
  - q: "Do I post the OSHA 300 log or the 300A?"
    a: "Post only Form 300A, the summary. OSHA's FAQ 32-3 says that only the 300A should be posted. The 300 Log names employees, so it stays in your records, where employees, former employees and their representatives can ask for a copy. You must hand it over by the end of the next business day."
  - q: "Do I need a 300A if nobody was hurt?"
    a: "Yes, if you are required to keep records. OSHA's FAQ 32-2 says you still complete, certify and post the summary, and 29 CFR 1904.32 tells you to enter zeros in the column totals. Establishments covered by the electronic filing rule also submit a zero-case 300A."
  - q: "Can the 300A be posted electronically?"
    a: "Not as a substitute for the wall copy. OSHA's FAQ 32-3 says electronic posting does not meet the rule. You may keep your records on a computer, but each establishment needs a copy displayed where notices to employees are usually posted, from February 1 through April 30."
  - q: "Who signs the OSHA 300A?"
    a: "A company executive: an owner (only in a sole proprietorship or partnership), an officer of the corporation, the highest-ranking official at the establishment, or that person's immediate supervisor. A safety manager who fits none of those descriptions can prepare the form but cannot certify it."
  - q: "Who records an injury to a temp worker?"
    a: "The employer that supervises the worker day to day. If you direct the temp's daily work, the case goes on your log, even though the staffing agency runs the payroll. The rule tells both companies to coordinate so that each case is recorded only once."
  - q: "Is COVID-19 still recordable?"
    a: "OSHA is not enforcing it. FAQ 5-14 says OSHA is using enforcement discretion and will not cite employers for failing to record COVID-19 cases or report COVID-19 deaths and hospitalizations. The common cold and flu are already excluded from recording by 29 CFR 1904.5(b)(2)(viii)."
  - q: "Does recording an injury mean we broke a rule?"
    a: "No. The note to 29 CFR 1904.0 says recording or reporting a case does not mean the employer or employee was at fault, that an OSHA rule was violated, or that the employee qualifies for workers' compensation. You also may not punish an employee for reporting an injury."
---
## What is the OSHA 300 log, and how do Forms 300, 300A and 301 differ?

**The OSHA 300 Log lists every recordable case, Form 301 describes one case in detail, and Form 300A adds up the year.** You need all three, or equivalent forms with the same information. OSHA publishes them as one fillable PDF with instructions on its [recordkeeping forms page](https://www.osha.gov/recordkeeping/forms).

| | Form 300 | Form 301 | Form 300A |
|---|---|---|---|
| Official name | Log of Work-Related Injuries and Illnesses | Injury and Illness Incident Report | Summary of Work-Related Injuries and Illnesses |
| Covers | All recordable cases, one or two lines each | One case per form | Totals for the calendar year |
| Fill in | Within 7 calendar days of learning about the case | Within 7 calendar days | After the year ends |
| Shows names | Yes, except privacy cases | Yes | No |
| Posted at work | No | No | Yes, February 1 to April 30 |
| Update later | Yes, for five years | Not required | Not required |

Keep a separate log for each establishment expected to run for a year or longer. More [OSHA study guides](/study-guides/osha-safety) cover the rules behind common workplace hazards.

## Which injuries go on the OSHA 300 log?

Record a case when it is work-related, is a new case, and meets at least one recording criterion: death, days away from work, restricted work or job transfer, medical treatment beyond first aid, loss of consciousness, or a significant diagnosed injury or illness. Needlesticks, hearing loss, tuberculosis and medical removal have their own rules.

{{figure:diagram}}

The line between first aid and medical treatment decides most small cases. OSHA's first aid list is complete: if a treatment is not on it, it is medical treatment, whether a doctor or a coworker gives it.

| Problem | First aid, not recordable | Medical treatment, recordable |
|---|---|---|
| Cut | Bandage, butterfly strip, Steri-Strip | Stitches, staples, surgical glue |
| Pain | Over-the-counter medicine at label dose | A recommended single dose above the label dose, or a prescription |
| Sprain | Elastic wrap, hot or cold pack, massage | Rigid brace or splint, physical therapy, chiropractic treatment |
| Something in the eye | Flushing or a cotton swab | Removal by any other method |
| Vaccine | Tetanus shot | Hepatitis B or rabies shot |
| Heat stress | Drinking fluids | IV fluids |
| Finger | Finger guard, even a rigid one | Splint used for more than transport |
| Check-up | X-ray, blood test, observation | Treatment that follows from it |

A basic kit covers most of the left-hand column: cleaning, covering and wrapping. Having one does not change what you must record.

{{product:first-aid-kit}}

## Who has to keep OSHA 300 records?

Employers with more than 10 employees at any time in the last calendar year keep the forms, unless the establishment is in a partially exempt industry. The 10-employee count covers the whole company, not one site. The industry test is applied to each establishment.

- **Exempt by size:** 10 or fewer employees, at peak, across the company (29 CFR 1904.1).
- **Exempt by industry:** establishments with a NAICS code in Appendix A to Subpart B, such as clothing stores, offices of physicians, legal services, software publishers and full-service restaurants (29 CFR 1904.2).
- **Never exempt:** the duty to report deaths, in-patient hospitalizations, amputations and eye losses to OSHA.
- **By letter:** exempt employers must keep records if OSHA or the Bureau of Labor Statistics asks in writing.

State Plan states use the same recording criteria, but their rules on exemptions and reporting can be stricter (29 CFR 1904.37).

### What about federal agencies?

Federal agencies record injuries by the same criteria, under 29 CFR 1960.66, with three differences. The size and industry exemptions are not among the parts applied to them. A senior establishment management official, the agency head, or an official in the chain between them certifies the 300A (1960.67). Agencies send their 300, 300A and 301 data to the Department of Labor by May 1, not March 2 (1960.72).

## When is the OSHA 300A due, and what are the other deadlines?

Post the 300A for 2026 by February 1, 2027 and leave it up through April 30, 2027. If your establishment must file electronically, OSHA's Injury Tracking Application (ITA) takes 2026 data from January 2, 2027, and the due date is March 2, 2027. OSHA accepts late filings through December 31.

| Deadline | What | Rule |
|---|---|---|
| 8 hours | Report a work-related death to OSHA | 1904.39(a)(1) |
| 24 hours | Report an in-patient hospitalization, amputation or loss of an eye | 1904.39(a)(2) |
| 4 business hours | Give records to a government inspector who asks | 1904.40(a) |
| End of next business day | Give an employee a copy of the log | 1904.35(b)(2) |
| 7 calendar days | Enter a recordable case on Forms 300 and 301 | 1904.29(b)(3) |
| February 1 to April 30 | Keep the certified 300A posted | 1904.32(b)(6) |
| March 2 | Submit data electronically, if covered | 1904.41(c) |
| 5 years after the year ends | Keep the log, summary, 301s and privacy list | 1904.33(a) |

Use the phone or online form for the first two. A message on an Area Office answering machine does not count.

## Who must submit OSHA 300A data electronically?

Three groups file through the ITA each year. Size means everyone employed at the establishment at any time in the previous calendar year, including part-time, seasonal and temporary workers.

| Establishment size | Industry | What to submit |
|---|---|---|
| 20 to 249 | Listed in Appendix A to Subpart E, such as construction, manufacturing and grocery stores | 300A data |
| 250 or more | Any industry that must keep records | 300A data |
| 100 or more | Listed in Appendix B to Subpart E | 300A, 300 and 301 data, without employee names |

These thresholds come from a July 2023 rule. They were still in the eCFR on December 21, 2026, and we found no later Federal Register rule changing them. OSHA does not accept completed forms by mail or email.

## How do you calculate TRIR and DART from the 300 log?

Both rates turn your case count into cases per 100 full-time workers. Multiply the cases by 200,000, then divide by the hours all employees worked. The 200,000 stands for 100 people working 40 hours a week for 50 weeks.

- **TRIR** (total recordable incident rate; BLS calls it the total recordable cases rate) = all recordable cases x 200,000 / hours worked
- **DART rate** = cases with days away, restricted work or job transfer x 200,000 / hours worked

**Invented example:** a shop's employees worked 120,000 hours in the year. The log shows three recordable cases, and two of them led to days away or restricted work.

- TRIR: 3 x 200,000 / 120,000 = **5.0**
- DART: 2 x 200,000 / 120,000 = **3.3**

Use the hours actually worked, from the same figures you enter on the 300A. In a small company one case moves the rate a lot, so read it over several years. Look for patterns in the log too. Repeated eye injuries, for example, point to a gap in eye protection, and the employer must [consider fit and comfort when choosing PPE](/study-guides/osha-safety/one-responsibility-of-the-employer-is-to-consider).

{{product:safety-glasses}}

Acting on those patterns is the job of a safety program; see how [a safety and health program affects retention](/study-guides/osha-safety/how-does-a-well-implemented-safety-and-health-program-affect). Workers can ask for the log too, along with the other [safety resources inside the workplace](/study-guides/osha-safety/which-of-the-following-are-safety-and-health-resources-workers-can).

{{figure:infographic}}

## Sources

- [29 CFR Part 1904, Recording and Reporting Occupational Injuries and Illnesses (eCFR, current to December 21, 2026)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1904)
- [29 CFR 1960.66 to 1960.72, federal agency recordkeeping (eCFR)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1960/subpart-I)
- [OSHA, Injury and Illness Recordkeeping Forms 300, 300A and 301](https://www.osha.gov/recordkeeping/forms)
- [OSHA, Injury Tracking Application FAQs (2026 data, due March 2, 2027)](https://www.osha.gov/injuryreporting/faqs)
- OSHA recordkeeping FAQs: [7-5 (surgical glue)](https://www.osha.gov/faq/7-5), [7-6 (IV fluids)](https://www.osha.gov/faq/7-6), [7-7 (finger guards)](https://www.osha.gov/faq/7-7), [7-8 (prescription strength)](https://www.osha.gov/faq/7-8), [32-2 (no recordable cases)](https://www.osha.gov/faq/32-2), [32-3 (electronic posting)](https://www.osha.gov/faq/32-3), [5-14 (COVID-19)](https://www.osha.gov/faq/5-14)
- [Federal Register, Improve Tracking of Workplace Injuries and Illnesses, final rule (July 21, 2023)](https://www.federalregister.gov/documents/2023/07/21/2023-15091/improve-tracking-of-workplace-injuries-and-illnesses)
- [Bureau of Labor Statistics, How to Compute a Firm's Incidence Rate](https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm)
- [OSHA interpretation letter on the incidence rate formula (August 23, 2016)](https://www.osha.gov/laws-regs/standardinterpretations/2016-08-23)

Last checked: December 23, 2026.
