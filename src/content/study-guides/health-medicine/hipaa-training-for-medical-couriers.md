---
title: "HIPAA Training for Medical Couriers: What Is Actually Required?"
slug: "hipaa-training-for-medical-couriers"
subject: "health-medicine"
volume: 8100
answer: "The HIPAA Rules create no official certificate for medical couriers. If you work for a hospital, lab, clinic or pharmacy, that employer must train you on HIPAA. A courier who only moves sealed packages usually falls under the conduit exception and has no federal HIPAA training duty, though a client can ask for a course and OSHA and DOT rules still cover specimens."
updated: "2027-01-06"
publishAt: "2027-01-06T21:56:00.000Z"
metaTitle: "HIPAA Training for Medical Couriers: What Is Required"
metaDescription: "HIPAA training for medical couriers depends on who you work for, and no official certificate exists. Check your role, plus the OSHA and DOT specimen rules."
products: ["safety-glasses", "index-cards", "fireproof-box", "first-aid-kit"]
figures:
  diagram: {"alt": "Comparison of a conduit, which only transports sealed items and has no HIPAA contract or training duty, with a business associate, which stores or handles patient records; and a table of three training rules: HIPAA when policies change, OSHA bloodborne every year, DOT hazmat every three years", "caption": "A courier's HIPAA duties depend on whether it only transports or also keeps records, while OSHA and DOT rules have their own triggers. Sources: 78 FR 5566, 45 CFR 164.530, 29 CFR 1910.1030 and 49 CFR 172.704.", "width": 1600, "height": 900}
  infographic: {"alt": "Medical courier infographic: UN3373 means Category B, UN2814 and UN2900 mean Category A, UN3291 means medical waste; the three layers of a Category B box; training record retention of 6 years for HIPAA, 3 years for OSHA and employment plus 90 days for DOT; and how HHS dropped a training certification in 2000", "caption": "What the marks on a specimen box mean, how a Category B box is built, how long employers keep training records, and why no official HIPAA certificate exists. Compiled from 49 CFR, 45 CFR, 29 CFR and the HIPAA preambles.", "width": 1200, "height": 3420}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "What training do I need for my courier work?", "prompt": "Answer two or three questions to see which federal training rules reach you, who has to provide the training and what to keep.", "start": "who", "questions": {"who": {"question": "Who do you deliver for?", "help": "Think about who pays you and who sets your rules.", "options": [{"label": "A hospital, clinic, lab or pharmacy (as staff, trainee or volunteer)", "next": "staffcargo"}, {"label": "A courier or logistics company", "next": "service"}, {"label": "Myself, as an independent contractor", "next": "control"}]}, "staffcargo": {"question": "What do you carry most?", "options": [{"label": "Blood, urine, swabs or tissue samples", "next": "r_staff_specimen"}, {"label": "Records, prescriptions or equipment with patient labels", "next": "r_staff_records"}, {"label": "Category A (UN2814 or UN2900) packages or medical waste (UN3291)", "next": "r_hazmat"}]}, "service": {"question": "What does your company do with the items?", "help": "Storing or working with records is different from moving them.", "options": [{"label": "Only moves sealed packages from pickup to delivery", "next": "cargo"}, {"label": "Also stores, scans, sorts or shreds patient records", "next": "r_ba"}]}, "control": {"question": "Does a clinic or lab direct your daily work the way it directs its staff?", "help": "HIPAA's workforce definition turns on direct control, not on pay.", "options": [{"label": "Yes, it sets my tasks and how I do them", "next": "r_workforce"}, {"label": "No, I run my own delivery business", "next": "selfcargo"}]}, "cargo": {"question": "What is in the packages?", "options": [{"label": "Specimens marked UN3373 or routine lab samples", "next": "r_company_specimen"}, {"label": "Category A (UN2814 or UN2900) or medical waste (UN3291)", "next": "r_hazmat"}, {"label": "Sealed records, prescriptions or clean equipment", "next": "r_conduit"}, {"label": "I am not told", "next": "r_ask"}]}, "selfcargo": {"question": "What is in the packages?", "options": [{"label": "Specimens marked UN3373 or routine lab samples", "next": "r_self_specimen"}, {"label": "Category A (UN2814 or UN2900) or medical waste (UN3291)", "next": "r_hazmat"}, {"label": "Sealed records, prescriptions or clean equipment", "next": "r_conduit"}, {"label": "I am not told", "next": "r_ask"}]}}, "results": {"r_staff_specimen": {"badge": "HIPAA + OSHA + DOT", "tone": "yes", "title": "Your employer must train you on all three", "summary": "You are part of the covered entity's workforce, you may contact blood, and you move specimens.", "steps": ["HIPAA: privacy training within a reasonable time after you start, plus security awareness training", "OSHA: bloodborne pathogens training before you start the task and every year, on paid time, if contact with blood is reasonably anticipated", "DOT: you must know the packaging and marking rules for Category B, 49 CFR 173.199", "Keep: your own copy of each training date and topic list"], "url": "https://www.ecfr.gov/current/title-45/section-164.530", "urlLabel": "45 CFR 164.530(b)"}, "r_staff_records": {"badge": "HIPAA required", "tone": "yes", "title": "Your employer must give you HIPAA training", "summary": "Hospital, lab and pharmacy drivers are workforce members even if they never open a package.", "steps": ["Ask for the privacy policies that cover transport, lost items and misdeliveries", "If you use a scanner or phone with patient data, security awareness training applies too", "Bloodborne training is added if you also handle used or contaminated equipment", "Keep: the date, the policy version and who trained you"], "url": "https://www.ecfr.gov/current/title-45/section-164.308", "urlLabel": "45 CFR 164.308(a)(5)"}, "r_ba": {"badge": "Business associate", "tone": "yes", "title": "Your company has direct HIPAA duties", "summary": "A company that maintains records for a covered entity is a business associate, even if nobody reads them.", "steps": ["Check that a business associate contract is signed for each client", "The company must run a security awareness program for its whole workforce if it holds electronic records", "The contract may add privacy training, so read the training clause", "Keep: the contract, the training log and the incident reporting contact"], "url": "https://www.ecfr.gov/current/title-45/section-160.103", "urlLabel": "45 CFR 160.103, business associate"}, "r_workforce": {"badge": "Treated as workforce", "tone": "maybe", "title": "The clinic or lab should train you as its own staff", "summary": "HHS said in 2000 that it assumes an on-site contractor is workforce when there is no business associate contract.", "steps": ["Ask the client in writing which one you are: workforce member or business associate", "If workforce, ask for its HIPAA training and policies", "If business associate, ask for the contract before you handle records", "Keep: the written answer with your training record"], "url": "https://www.ecfr.gov/current/title-45/section-160.103", "urlLabel": "45 CFR 160.103, workforce"}, "r_company_specimen": {"badge": "OSHA + DOT", "tone": "maybe", "title": "No HIPAA duty for pure transport, but two other rules apply", "summary": "Moving sealed specimens fits the conduit exception. The blood and the box have their own rules.", "steps": ["OSHA: your company must train you at no cost if contact with blood is reasonably anticipated, for example when a tube leaks", "DOT: know 49 CFR 173.199, including the triple packaging and the UN3373 mark", "Client contracts often ask for HIPAA awareness training anyway; that is a contract term, not a federal rule", "Keep: OSHA training dates and a copy of the client's spill steps"], "url": "https://www.ecfr.gov/current/title-49/section-173.199", "urlLabel": "49 CFR 173.199(e)"}, "r_self_specimen": {"badge": "DOT applies to you", "tone": "maybe", "title": "You answer for the DOT rules yourself", "summary": "DOT counts a self-employed driver of hazardous materials as both hazmat employer and hazmat employee.", "steps": ["Read 49 CFR 173.199: anyone transporting Category B must know its requirements", "OSHA's bloodborne standard puts the training duty on employers, so nobody owes you the course; taking one is a sensible business choice", "If you only transport, HIPAA treats you as a conduit", "Keep: a dated note of what you studied, plus any client training"], "url": "https://www.ecfr.gov/current/title-49/section-171.8", "urlLabel": "49 CFR 171.8, hazmat employee"}, "r_hazmat": {"badge": "Full hazmat training", "tone": "no", "title": "Do not carry it until hazmat training is arranged", "summary": "Category A substances and regulated medical waste sit outside the light rules for UN3373.", "steps": ["Training must cover general awareness, your function, safety and security awareness, with a test", "New employees may work under a trained person's direct supervision for up to 90 days", "Repeat at least every three years", "Keep: name, date, materials used, trainer's name and address, and the certification that you were trained and tested"], "url": "https://www.ecfr.gov/current/title-49/section-172.704", "urlLabel": "49 CFR 172.704"}, "r_conduit": {"badge": "Conduit", "tone": "maybe", "title": "No federal HIPAA training duty for pure transport", "summary": "A service that only moves sealed items, with no routine access to what is inside, is a conduit like the Postal Service.", "steps": ["Do not open, photograph or list contents beyond what delivery needs", "Stop and check again if you start storing items for longer than the trip needs", "A client may still require training in its contract", "Keep: the contract and any training it asked for"], "url": "https://www.govinfo.gov/content/pkg/FR-2013-01-25/html/2013-01073.htm", "urlLabel": "78 FR 5566, 5571-72"}, "r_ask": {"badge": "Ask first", "tone": "no", "title": "Find out what is in the box before you carry it", "summary": "The person offering a hazardous material has to classify, package and mark it. You cannot choose training without that answer.", "steps": ["Ask the sender whether it is Category A, Category B, exempt or not infectious", "Look for a diamond mark with UN3373 or an infectious substance label", "Refuse packages that leak or have no contact name for Category B", "Keep: the sender's written answer"], "url": "https://www.ecfr.gov/current/title-49/section-173.22", "urlLabel": "49 CFR 173.22"}}, "footnote": "Built from 45 CFR 160.103, 164.308 and 164.530, the HHS conduit explanation in 78 FR 5566, 29 CFR 1910.1030, and 49 CFR 171.8, 172.704, 173.134 and 173.199. State rules and client contracts can add more. Study material, not legal advice."}
faq:
  - q: "How long is a HIPAA certificate for couriers good for?"
    a: "HIPAA sets no expiry date, because it creates no certificate. A covered entity must train new staff within a reasonable time and retrain those affected by a policy change. If a course or client says one year, that is its own rule. OSHA bloodborne training is the one with a yearly legal deadline."
  - q: "Do independent contractor couriers need to be HIPAA certified?"
    a: "No federal rule says so. A contractor who only transports sealed items is generally a conduit. If a clinic directs your daily work, you may count as its workforce, and the clinic should train you. If you store or process records, you are a business associate and need a contract with the client."
  - q: "Does a medical courier need a business associate agreement?"
    a: "Not for pure transport. HHS has said since 2000 that no such contract is needed with a conduit. One is needed when the courier keeps, scans, sorts or destroys records for the client. Some clients send one to every vendor anyway; signing it means accepting its duties, so read it first."
  - q: "Do I need OSHA bloodborne pathogens training to carry lab specimens?"
    a: "If you are an employee and contact with blood or similar material is reasonably anticipated, yes. Your employer must provide it free, during working hours, when you start the task and every year after. The standard puts the duty on employers, so a self-employed courier arranges it alone, often because a lab asks."
  - q: "Do medical couriers need a hazmat endorsement or hazmat training for UN3373?"
    a: "Properly packed Category B shipments are excepted from most hazmat rules, including the formal training course. Anyone who transports them must still know the requirements in 49 CFR 173.199. Category A substances and regulated medical waste are different and call for full hazmat employee training unless an exception fits."
  - q: "What does UN3373 mean on a package?"
    a: "UN3373 marks a Biological substance, Category B: patient material that may contain a germ but not in a form generally able to cause permanent disability or life-threatening disease in healthy people. The diamond mark goes on a rigid outer box, which holds a leakproof inner container and a second leakproof layer."
---
## Do medical couriers need HIPAA training?

**Medical couriers need HIPAA training when they work for a covered entity, such as a hospital, lab, clinic or pharmacy, or for a business associate that keeps patient records. A courier who only moves sealed packages usually has no federal HIPAA training duty.** The HIPAA Rules place the duty on organizations, not on individual drivers.

| Your situation | HIPAA role | Who must train you |
|---|---|---|
| Employee, trainee or volunteer of a hospital, lab, clinic or pharmacy | Workforce of a covered entity | That organization: privacy policies (45 CFR 164.530(b)) and security awareness (164.308(a)(5)) |
| Employee of a company that also stores, scans or shreds records | Workforce of a business associate | Your company: security awareness for electronic records, plus whatever the contract requires |
| Employee of a company that only transports | Conduit | Nobody under HIPAA; clients may ask for it by contract |
| Independent contractor whose daily work a clinic directs | Possibly the clinic's workforce | The clinic, unless you have a business associate contract |
| Independent contractor running your own route | Conduit | Nobody under HIPAA |

A covered entity must train new workforce members within a reasonable time and again when a policy change affects their job. The rule sets no number of hours, no test and no yearly interval; employers often choose a yearly refresher themselves. The [health and medicine study guides](/study-guides/health-medicine) explain the wider rules, and one page lists [which organizations the Privacy Rule covers](/study-guides/health-medicine/the-hipaa-privacy-rule-applies-to-which-of-the-following).

## Is there an official HIPAA certification for medical couriers?

**No. The HIPAA Rules create no certificate, license or card for couriers, and HHS does not require one.** A course certificate shows only that you finished that course. A client may still ask to see one, and that is the client's own condition for the job.

{{figure:diagram}}

HHS considered paperwork like this and dropped it. The 1999 proposal would have made trained staff sign a statement and repeat it at least every three years. The final rule of December 28, 2000 removed both steps and kept a simpler duty: the organization documents that training took place. In the 2003 Security Rule, HHS also said it did not plan to set certification criteria.

So compare courses on content, not on seals. Useful questions are whether it covers transport, lost packages and reporting, and whether the client you want to work for accepts it.

## When is a courier a conduit, and when a business associate?

**A courier is a conduit when it only transports items and sees patient information rarely, by chance, or because the law requires it. It becomes a business associate when it keeps, handles or works with that information for a health care client.** HHS calls the exception narrow and limits it to courier-type services such as the U.S. Postal Service and UPS (78 FR 5566, 5571-72).

The dividing line is storage, not curiosity. Holding a package briefly as part of the trip is still transport. A company that keeps boxes of records is a business associate even if no one looks inside.

| Service | Conduit or business associate? | Why |
|---|---|---|
| Same-day pickup and delivery of sealed specimen boxes | Conduit | Transport only |
| Overnight hold in a locked van because the lab is closed | Usually conduit | Temporary storage that is part of the trip |
| Monthly storage of a clinic's paper charts | Business associate | Maintains PHI |
| Sorting, scanning or shredding records for a hospital | Business associate | Works with PHI for the client |
| A dispatch app that stores patient names and test types for the client | Likely business associate | Holds electronic PHI beyond transport; ask the client |

The last row matters for small firms: the vehicle may be a conduit while the software is not. A business associate must follow the Security Rule, sign contracts and report breaches; see [what the Security Rule applies to](/study-guides/health-medicine/the-hipaa-security-rule-applies-to-which-of-the-following).

## What other training applies to carrying specimens?

**For couriers who carry specimens, OSHA and DOT rules often matter more than HIPAA.** OSHA's bloodborne pathogens standard, 29 CFR 1910.1030, protects employees who can reasonably be expected to contact blood. DOT's Hazardous Materials Regulations cover infectious substances in transport.

| Cargo | OSHA bloodborne training | DOT training |
|---|---|---|
| Category B specimens (UN3373) | Yes, if contact with blood is reasonably anticipated | Know the rules in 49 CFR 173.199; no full hazmat course |
| Patient samples in a vehicle used only for such materials | Same | Outside DOT's infectious substance rules (173.134(b)(10)) |
| Routine samples, such as cholesterol, glucose or drug tests, unlikely to be infectious | Same | Outside those rules too (173.134(b)(11)) |
| Category A (UN2814, UN2900) or medical waste (UN3291) | Same | Full hazmat employee training, unless a specific exception fits |
| Paper records or drives | Normally no | None |

OSHA training is free to the employee, during working hours, at first assignment and at least once a year. The employer must also offer the hepatitis B vaccine within 10 working days of assignment. Full hazmat training is due within 90 days of starting, with direct supervision until then, and at least every three years. A self-employed driver counts as a hazmat employee too (49 CFR 171.8).

A leaking tube is the realistic hazard, and OSHA lists eye protection among the gear an employer supplies when splashes are likely. Clear safety glasses are easy to keep beside the gloves in the van.

{{product:safety-glasses}}

## What should a medical courier know about privacy on the job?

**Protect the label as well as the box: names, birth dates and test types on a specimen label are patient information.** In July 2022, a dermatology practice paid $300,640 to settle an OCR case about empty specimen containers with patient labels left in parking lot bins.

- **Look only at what delivery needs.** Check the address, the count and the temperature mark.
- **Keep items out of sight.** Lock the vehicle, and never leave a manifest on the seat.
- **Hand over to a person.** Get a name, time and signature, not a doorstep photo that shows a label.
- **Report loss at once.** Tell dispatch and the sender the same hour. A business associate must notify its client within 60 days of discovering a breach, and a contract may set a much shorter limit.
- **Throw nothing away.** Return old labels and manifests for shredding.

Most of these match the [breach prevention practices taught to health care staff](/study-guides/health-medicine/which-of-the-following-are-breach-prevention-best-practices). A pocket card with the lab's phone number, the spill steps and the UN3373 checks saves time when something goes wrong.

{{product:index-cards}}

## What proof of training should you keep?

**Keep your own copy of every training record, because the legal duty to keep records sits with the employer and ends at different times.** A new client will ask you, not your last company.

| Training | What the record shows | How long the employer keeps it |
|---|---|---|
| HIPAA privacy (covered entity) | That training was provided | Six years (45 CFR 164.530(j)) |
| OSHA bloodborne | Dates, content summary, trainer's name and qualifications, attendees | Three years (29 CFR 1910.1030(h)(2)) |
| DOT hazmat | Name, latest date, materials, trainer's name and address, certification of training and testing | While employed, plus 90 days (49 CFR 172.704(d)) |

Store the originals with your insurance papers and contracts, away from the vehicle.

{{product:fireproof-box}}

{{figure:infographic}}

## Sources

- [45 CFR 160.103, Definitions (workforce, business associate)](https://www.ecfr.gov/current/title-45/section-160.103)
- [45 CFR 164.530, Administrative requirements (training, documentation)](https://www.ecfr.gov/current/title-45/section-164.530)
- [45 CFR 164.308, Administrative safeguards (security awareness training)](https://www.ecfr.gov/current/title-45/section-164.308)
- [HHS, HIPAA Privacy Rule, 65 FR 82462 (December 28, 2000), on conduits, contractors and the dropped training certification](https://www.govinfo.gov/content/pkg/FR-2000-12-28/html/00-32678.htm)
- [HHS, HIPAA Security Rule, 68 FR 8334 (February 20, 2003), on certification](https://www.govinfo.gov/content/pkg/FR-2003-02-20/html/03-3877.htm)
- [HHS, HIPAA Omnibus Rule, 78 FR 5566 (January 25, 2013), on conduits and records storage](https://www.govinfo.gov/content/pkg/FR-2013-01-25/html/2013-01073.htm)
- [HHS OCR, Annual Report to Congress on HIPAA Compliance, calendar year 2022 (specimen label case)](https://www.govinfo.gov/content/pkg/CMR-HE1-00196253/pdf/CMR-HE1-00196253.pdf)
- [29 CFR 1910.1030, Bloodborne pathogens](https://www.ecfr.gov/current/title-29/section-1910.1030)
- [49 CFR 171.8, Definitions (hazmat employee, hazmat employer)](https://www.ecfr.gov/current/title-49/section-171.8)
- [49 CFR 172.704, Hazmat training requirements](https://www.ecfr.gov/current/title-49/section-172.704)
- [49 CFR 173.134, Division 6.2 definitions and exceptions](https://www.ecfr.gov/current/title-49/section-173.134)
- [49 CFR 173.199, Category B infectious substances](https://www.ecfr.gov/current/title-49/section-173.199)

Last checked: December 23, 2026.
