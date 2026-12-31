---
title: "Radiation Safety Officer: What an RSO Does, Who Needs One and How to Qualify"
slug: "radiation-safety-officer"
subject: "osha-safety"
volume: 18100
publishAt: "2027-03-18T17:41:00.000Z"
updated: "2027-03-18"
answer: "A radiation safety officer (RSO) is the person a facility names to run its radiation protection program and to stop unsafe work with radioactive material or X-rays. How you qualify depends on the license: 200 hours plus one supervised year for medical use without board certification, 2,000 hands-on hours for industrial radiography, and state rules for X-ray machines."
metaTitle: "What Is a Radiation Safety Officer? RSO Duties and Training"
metaDescription: "What a radiation safety officer does, who must have one, and the training each license asks for: medical use, radiography, gauges, X-ray only and military."
products: ["lab-notebook", "index-cards", "safety-glasses", "first-aid-kit"]
figures:
  diagram: {alt: "Chart of authority on a medical license. Management of the license holder appoints the radiation safety officer, who agrees in writing. The RSO can find problems, start a fix, stop unsafe work and check that it is fixed. Below the RSO are the people who work with the source, the associate RSO, who may take over tasks but not the authority, and a temporary RSO for up to 60 days a year. A list on the right names eight daily duties, from dose badges to the yearly program review", caption: "Who appoints the RSO and what the RSO may do. From 10 CFR 35.24, with the duty list drawn from 10 CFR 34.42 and Part 20.", width: 1600, height: 900}
  infographic: {alt: "Radiation safety officer infographic: 200 hours plus one year for a medical license; training and experience for medical use, industrial radiography, portable gauges and a Texas X-ray lab; who regulates each source; five moments to call the RSO; four rule changes proposed in 2026 that are not law yet", caption: "Training by setting, the regulator behind it, when to call the RSO and what was proposed in 2026. Sources: 10 CFR, NRC, Texas DSHS, Wisconsin DHS.", width: 1200, height: 3524}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 10 CFR 33.13, 34.42, 35.50 and 35.57, 32 CFR 655.10, the NRC board list, and Texas and Wisconsin rules as state examples."
  props: {"title": "RSO route finder", "prompt": "Pick the radiation source and your background. You get the route that fits, the hours, the paperwork and the rule behind it.", "start": "q1", "questions": {"q1": {"question": "What kind of radiation source is it?", "help": "If a site has both a machine and radioactive material, run the finder twice.", "options": [{"label": "Radioactive material used on patients", "next": "q2"}, {"label": "Radiography: checking welds or castings", "next": "q3"}, {"label": "A gauge, or radioactive material in a lab", "next": "q4"}, {"label": "X-ray machines only", "next": "q5"}, {"label": "A source on a military base", "next": "q6"}]}, "q2": {"question": "What do you already have?", "options": [{"label": "Board certification in health physics or medical physics", "next": "r1"}, {"label": "My name on a license as authorized user, medical physicist or nuclear pharmacist", "next": "r2"}, {"label": "I am opening a new practice and want to be user and RSO", "next": "r3"}, {"label": "I was named as an RSO on or before January 14, 2019", "next": "r4"}, {"label": "None of these, I start with training", "next": "r5"}]}, "q3": {"question": "What makes the radiation?", "options": [{"label": "A sealed radioactive source", "next": "r6"}, {"label": "An industrial X-ray machine", "next": "r7"}]}, "q4": {"question": "Which one is closest?", "options": [{"label": "A portable moisture, density or XRF gauge", "next": "r8"}, {"label": "A university or company with many uses under one broad license", "next": "r9"}, {"label": "A single lab or a fixed gauge", "next": "r10"}]}, "q5": {"question": "Where is the machine?", "options": [{"label": "Medical, chiropractic or podiatry office", "next": "r11"}, {"label": "Dental office", "next": "r15"}, {"label": "Veterinary clinic", "next": "r16"}, {"label": "School or research lab", "next": "r12"}]}, "q6": {"question": "Who are you?", "options": [{"label": "Service member or civilian in a unit or military hospital", "next": "r13"}, {"label": "Contractor bringing a source onto an Army installation", "next": "r14"}]}}, "results": {"r1": {"badge": "Route (a)", "tone": "yes", "title": "Board certification", "summary": "A board recognized by NRC or an Agreement State counts. For RSOs NRC lists the American Board of Health Physics, the American Board of Science in Nuclear Medicine and, for medical health physics, the American Board of Medical Physics. American Board of Radiology certificates count only if they were issued before 2024.", "steps": ["Check that your certificate date falls inside the range on the NRC list. Some certificates must also carry the words RSO Eligible.", "Add training on safety, regulatory issues and emergencies for the exact types of use, 35.50(d).", "A certified medical physicist also needs experience with similar uses, 35.50(c)(1)."], "url": "https://www.nrc.gov/materials/miau/med-use-toolkit/spec-board-cert", "urlLabel": "NRC list of recognized boards"}, "r2": {"badge": "Route (c)(2)", "tone": "yes", "title": "You are already named on a license", "summary": "No 200 hours. You need experience with the radiation safety side of similar uses.", "steps": ["The license or permit has to name you today.", "Add training on safety, regulatory issues and emergencies for the exact types of use, 35.50(d).", "The facility sends your papers in and waits for the amendment, 35.13."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.50", "urlLabel": "10 CFR 35.50 (eCFR)"}, "r3": {"badge": "Route (c)(3)", "tone": "yes", "title": "User and RSO on the same new license", "summary": "One person may be approved for both jobs at once, but today only on a new license.", "steps": ["Show experience with the safety side of the uses you apply for.", "Add training on safety, regulatory issues and emergencies for the exact types of use, 35.50(d).", "A July 2026 proposal would open this route on an existing license too. It is not in force."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.50", "urlLabel": "10 CFR 35.50 (eCFR)"}, "r4": {"badge": "Kept rights", "tone": "yes", "title": "Experienced RSO", "summary": "You do not have to meet the newer training rule for the uses you were already approved for.", "steps": ["Keep a copy of the old license or permit that names you.", "For a new type of use you still need the training in 35.50(d)."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.57", "urlLabel": "10 CFR 35.57 (eCFR)"}, "r5": {"badge": "Route (b)", "tone": "yes", "title": "200 hours plus one year", "summary": "The longest route: 200 hours of classroom and lab training and one year of full-time radiation safety work under an RSO.", "steps": ["Topics: physics and instruments, protection, mathematics, biology and dosimetry.", "The year has to be on a license with similar uses.", "Get the signed attestation of the RSO or associate RSO who supervised you.", "Add training on safety, regulatory issues and emergencies for the exact types of use, 35.50(d)."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.50", "urlLabel": "10 CFR 35.50 (eCFR)"}, "r6": {"badge": "34.42", "tone": "yes", "title": "RSO for industrial radiography", "summary": "Three things: radiographer training and certification, 2,000 hands-on hours as a qualified radiographer, and formal training in running a protection program.", "steps": ["Collect proof of the hours from each employer.", "Short on one item? NRC considers alternatives under 34.42(b).", "In an Agreement State, read the state version first."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-34/subpart-D/section-34.42", "urlLabel": "10 CFR 34.42 (eCFR)"}, "r7": {"badge": "State rule", "tone": "maybe", "title": "Industrial X-ray", "summary": "NRC does not regulate X-ray machines, so your state decides. Texas, as an example, wants the training of a radiographer trainer plus formal training in running a protection program.", "steps": ["Search your state radiation control program for industrial radiography.", "In Texas, send the qualifications in with the application."], "url": "https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-255", "urlLabel": "25 TAC 289.255 (Cornell LII)"}, "r8": {"badge": "Course", "tone": "yes", "title": "Portable gauge", "summary": "Wisconsin accepts the maker's course for users or RSOs, or an equal course. NRC's first guide for these gauges said the same.", "steps": ["Ask the maker for the certificate, and keep it with the license.", "A proposal of May 2026 would replace many portable gauge licenses with a general license. An RSO named in writing would stay."], "url": "https://dhs.wisconsin.gov/publications/p4/p45025.pdf", "urlLabel": "Wisconsin DHS guide P-45025"}, "r9": {"badge": "Broad scope", "tone": "yes", "title": "Radiological safety officer", "summary": "A Type A or Type B broad license cannot be approved without an officer qualified in radiation protection. The rule sets no hours.", "steps": ["Expect to show a résumé that fits the materials and amounts on the license.", "Type A also needs a radiation safety committee."], "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-33/subpart-C/section-33.13", "urlLabel": "10 CFR 33.13 (eCFR)"}, "r10": {"badge": "Case by case", "tone": "maybe", "title": "Lab or fixed gauge", "summary": "No number of hours in the rule. The regulator looks at whether your training fits the type, form and amount of material.", "steps": ["Read the guide for your license type in the NRC series NUREG-1556.", "List your courses with hours and topics.", "In an Agreement State, use the state form."], "url": "https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr1556", "urlLabel": "NRC, NUREG-1556 series"}, "r11": {"badge": "State rule", "tone": "maybe", "title": "X-ray in a medical office", "summary": "Your state decides. In Texas the licensed practitioner can be the RSO and sends in a board license number; others need a credential such as ARRT registration and usually two years of supervised work.", "steps": ["Look for the words registration of radiation machines on your state site.", "Some offices name a staff member. Check that the state accepts that credential."], "url": "https://www.dshs.texas.gov/sites/default/files/radiation/pdffiles/Rules/289_226_Radiation_Machine_Use_and_Services.pdf", "urlLabel": "25 TAC 289.226 (Texas DSHS)"}, "r15": {"badge": "State rule", "tone": "maybe", "title": "X-ray in a dental office", "summary": "Your state decides. In Texas a dentist who is the RSO gives a dental board license number and signs the application. Someone else needs a credential, such as a radiologic technologist certificate, with proof of supervised work.", "steps": ["The Texas RSO reviews the safety procedures at least every 12 months.", "Ask your state for its dental X-ray rule. It is often a separate one."], "url": "https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-232", "urlLabel": "25 TAC 289.232 (Cornell LII)"}, "r16": {"badge": "State rule", "tone": "maybe", "title": "X-ray in a veterinary clinic", "summary": "Your state decides. In Texas a veterinarian can be the RSO with a license number. A technician can be named after two years of supervised work with veterinary X-ray.", "steps": ["The veterinarian signs the application in Texas, also when a technician is the RSO.", "Ask your state for its veterinary X-ray rule."], "url": "https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-233", "urlLabel": "25 TAC 289.233 (Cornell LII)"}, "r12": {"badge": "State rule", "tone": "maybe", "title": "X-ray in a school or lab", "summary": "Texas asks for a bachelor's degree in a radiation-related field, two years of supervised experience, 40 hours of education and a signed attestation. Other states differ.", "steps": ["Ask your state program which form names the RSO.", "Many campuses have one RSO for all labs, so call that office first."], "url": "https://www.dshs.texas.gov/sites/default/files/radiation/pdffiles/Rules/289_226_Radiation_Machine_Use_and_Services.pdf", "urlLabel": "25 TAC 289.226 (Texas DSHS)"}, "r13": {"badge": "Service rule", "tone": "maybe", "title": "Unit or military hospital", "summary": "The commander appoints the RSO, and your service sets the course. The Defense Health Agency first ran a 40-hour medical RSO course in September 2025.", "steps": ["Ask the installation RSO which course your appointment needs.", "Get the appointment in writing before you act as RSO."], "url": "https://www.army.mil/article/289286/defense_health_agency_public_health_launches_inaugural_course_to_standardize_medical_radiation_safety_training", "urlLabel": "Army.mil on the medical RSO course"}, "r14": {"badge": "Permit", "tone": "maybe", "title": "Army radiation permit", "summary": "Your own license is not enough. Under 32 CFR 655.10 you apply to the garrison commander for a permit.", "steps": ["Apply at least 30 days before the start date. A permit lasts 12 months at most.", "Attach your NRC or Agreement State license, or the state authorization for a machine.", "List the trained people who will run the source."], "url": "https://www.law.cornell.edu/cfr/text/32/655.10", "urlLabel": "32 CFR 655.10 (Cornell LII)"}}, "footnote": "NRC rules as in the eCFR on December 22, 2026. Texas and Wisconsin serve as examples: your state can ask for more. A regulator, not this finder, decides whether you qualify."}
faq:
  - q: "How long does it take to become a radiation safety officer?"
    a: "It depends on where you start. The medical route without board certification takes 200 hours of classes plus a full-time year. Industrial radiography needs 2,000 hands-on hours, close to a year of full-time work. For a portable gauge, a maker's course can be enough."
  - q: "Is a 40-hour RSO course enough?"
    a: "Not for a medical license, where the rule asks for 200 hours and a supervised year, unless you have another route. The ORAU course and the military medical course each take about a week, and they teach the program side of the job. Before you pay, ask the regulator of your license in writing whether it accepts that course."
  - q: "How much does a radiation safety officer make?"
    a: "We found no separate wage figure for RSOs in the federal data. Two related jobs give a rough idea: O*NET shows a 2025 median of $90,150 for occupational health and safety specialists and $110,240 for nuclear technicians, the group that includes nuclear monitoring technicians. Many RSOs hold the title next to another job, so these are not a promise."
  - q: "Can a doctor or dentist be the RSO?"
    a: "Often, yes. On an NRC medical license, an authorized user can qualify with experience in similar uses and training for them. For X-ray machines the state decides. In Texas a physician or dentist can be the RSO by sending in a board license number, and a dentist signs the application too."
  - q: "What is the difference between an RSO and a health physicist?"
    a: "Health physicist is a profession: someone trained in radiation protection. RSO is an appointment on a license or registration. A health physicist is often the RSO, but a doctor, a radiographer or a gauge user can hold the job as well if the regulator accepts the training."
  - q: "Does the Army have radiation safety officers?"
    a: "Yes. Federal rules mention a garrison RSO on Army installations, who must hear about sources that other services bring in. Commanders appoint RSOs, sometimes as an extra duty. We could not open the current Army and Navy training rules, so ask your installation RSO which course applies."
---
## What is a radiation safety officer?

**A radiation safety officer, or RSO, is the person named to run a facility's radiation protection program, with the authority to stop work that is not safe.** Management appoints the RSO, and stays answerable for the program. The RSO makes it work each day.

You meet the title in hospitals, at weld inspection companies, on road crews with a density gauge, in university labs and in dental offices. The duties are much the same. The training is not, and that is where most confusion starts.

There is no personal RSO license to carry from job to job. The regulator accepts you for one license or registration. On a medical license, a change of RSO even needs an amendment first, under 10 CFR 35.13.

## What does a radiation safety officer do?

The clearest list stands in 10 CFR 34.42, the rule for industrial radiography. The RSO sets and reviews procedures, approves training, makes sure surveys and leak tests happen, watches over dose badges and records, and steps in when something goes wrong.

{{figure:diagram}}

For medical licenses, 10 CFR 35.24 says management must give the RSO enough authority, time and resources to do four things: find problems, start a correction, stop unsafe operations and check that the correction was made. An associate RSO can take over tasks. The authority stays with the RSO.

The numbers the RSO works with come from 10 CFR Part 20:

| Who | Limit in a year | Rule |
|---|---|---|
| Adult worker, whole body | 5 rem (0.05 Sv) | 20.1201 |
| Adult worker, lens of the eye | 15 rem (0.15 Sv) | 20.1201 |
| Member of the public | 0.1 rem (1 mSv) | 20.1301 |
| Embryo or fetus of a worker who declared her pregnancy | 0.5 rem (5 mSv) for the whole pregnancy | 20.1208 |

A limit is not a target. The program has to keep doses as low as is reasonably achievable, known as ALARA, and it is reviewed at least once a year. The tools are time, distance and shielding, the same thinking as in the [hierarchy of controls](/study-guides/osha-safety/hierarchy-of-controls).

A survey that nobody wrote down is hard to prove later. A bound notebook with numbered pages works for daily notes beside the official forms.

{{product:lab-notebook}}

## Who must have a radiation safety officer?

| Source | Must there be an RSO? | Who checks |
|---|---|---|
| Radioactive material for patients | Yes, 10 CFR 35.24 | NRC or Agreement State |
| Industrial radiography source | Yes, 10 CFR 34.42 | NRC or Agreement State |
| Broad license, Type A or B | Yes, 10 CFR 33.13 and 33.14 | NRC or Agreement State |
| Portable gauge | Yes, as a condition of getting the license | NRC or Agreement State |
| X-ray machine | Set by the state; Texas says yes, also for dental and veterinary offices | State program |
| Outside source on an Army installation | A permit, with trained operators named | Garrison commander |

NRC says plainly that it does not regulate X-ray machines. Most states do.

For radioactive material, first find out who your regulator is. By the NRC list of October 2026, 41 states are Agreement States that issue their own licenses. Indiana is the newest, since September 30, 2026. NRC itself covers Alaska, Delaware, Hawaii, Idaho, Michigan, Missouri, Montana, South Dakota and West Virginia, plus Washington, DC, the territories and federal agencies.

## What training does an RSO need?

| License or machine | Training | Experience | Paper you hand in |
|---|---|---|---|
| Medical use, no certification | 200 hours, classroom and lab | 1 year full time under an RSO | Attestation signed by a preceptor RSO |
| Medical use, board certified | Training for the types of use | Counted by the board | Certificate from a recognized board |
| Medical use, already an authorized user | Training for the types of use | Similar uses | License that names you |
| Industrial radiography | Radiographer training and certification, plus a program course | 2,000 hands-on hours | Proof of hours and courses |
| Portable gauge (Wisconsin guide) | Maker's course or an equal one | None stated | Course certificate |
| X-ray, Texas medical office, not the practitioner | Credential such as ARRT | 2 years supervised in most cases | Credential and proof |
| X-ray, Texas veterinary clinic, not the veterinarian | RSO course or experience with the machine | 2 years supervised | Proof of both |
| X-ray, Texas school or lab | Degree in a radiation-related field plus 40 hours | 2 years supervised | Attestation |

Medical training also has an age limit. Under 10 CFR 35.59 it must be from the last seven years, or you must show continued education and work since then.

A course sold as RSO training can be much shorter than that. Oak Ridge Associated Universities, for example, runs a five-day one. It covers the program side of the job; it does not replace the 200 hours. Card sets help with the part that has to be memorized, such as limits, units and paragraph numbers.

{{product:index-cards}}

## When should you call the RSO?

Most readers will never be the RSO. They work next to one. Call at once in these cases:

- **A source or a labeled package is missing.** Some losses have to be phoned in to NRC immediately, under 10 CFR 20.2201.
- **A package arrives crushed, wet or open.** Damaged packages have to be checked for contamination and radiation, 20.1906. Keep others away and leave it where it is. The labels are explained in our guide to [hazmat](/study-guides/transportation-safety/what-is-hazmat).
- **Something spilled, or a source will not go back into its shield.** Step away, warn others and let the RSO decide who goes back.
- **Your dose badge is lost, or was left in the beam.** The RSO has to work out your dose another way.
- **You are pregnant and want the lower limit.** It starts when you declare the pregnancy in writing. That is your choice, 20.1003.

Radioactive waste has its own route too. It does not belong in the [autoclave](/study-guides/osha-safety/autoclave-sterilization) or the lab drain unless the RSO has cleared it. Work with vapors or dust may also need a [fume hood](/study-guides/osha-safety/fume-hood).

## Are the RSO rules changing?

Several changes were proposed in 2026. **None of them was final when we checked on January 1, 2027**, so the rules above still apply.

| Topic | In force | Proposed |
|---|---|---|
| Temporary RSO on a medical license | Up to 60 days a year | Up to 120 days a year (July 27, 2026) |
| Approval as authorized user and RSO at the same time | Only on a new license | Also on an existing license (July 27, 2026) |
| ALARA duty in Part 20, 20.1101(b) | In the rule | ALARA wording removed, replaced by a "graded approach" to dose (July 15, 2026) |
| RSO duty list for radiography, 34.42(c) | In the rule | Removed from the rule, kept as guidance (July 15, 2026) |
| Portable gauges | Specific license | General license for many, with an RSO named in writing (May 18, 2026) |

Check the date on any course page that already teaches these as law. For other lab and workplace topics, see the [OSHA safety study guides](/study-guides/osha-safety).

{{figure:infographic}}

## Sources

- [10 CFR 35.24, Authority and responsibilities for the radiation protection program (eCFR)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.24)
- [10 CFR 35.50, Training for Radiation Safety Officer (eCFR)](https://www.ecfr.gov/current/title-10/chapter-I/part-35/subpart-B/section-35.50), with 35.13, 35.57 and 35.59
- [10 CFR 34.42, Radiation Safety Officer for industrial radiography (eCFR)](https://www.ecfr.gov/current/title-10/chapter-I/part-34/subpart-D/section-34.42)
- [10 CFR Part 20, Standards for Protection Against Radiation (eCFR)](https://www.ecfr.gov/current/title-10/chapter-I/part-20)
- [10 CFR 33.13 and 33.14, broad scope licenses (eCFR)](https://www.ecfr.gov/current/title-10/chapter-I/part-33/subpart-C/section-33.13)
- [NRC, Agreement States (reviewed October 29, 2026)](https://www.nrc.gov/agreement-states)
- [NRC, Agreement State non-emergency concerns: X-ray machines](https://www.nrc.gov/agreement-states/agreement-state-non-emergency-concerns)
- [NRC, Specialty board certifications recognized under 10 CFR Part 35](https://www.nrc.gov/materials/miau/med-use-toolkit/spec-board-cert)
- [NRC, proposed rule on medical use licensing, July 27, 2026 (Federal Register)](https://www.federalregister.gov/documents/2026/07/27/2026-15080/reducing-barriers-to-medical-use-licensing)
- [NRC, proposed radiation protection framework, July 15, 2026 (Federal Register, PDF)](https://www.govinfo.gov/content/pkg/FR-2026-07-15/pdf/2026-14208.pdf)
- [NRC, proposed rule on byproduct material use, May 18, 2026 (Federal Register)](https://www.federalregister.gov/documents/2026/05/18/2026-09877/modernizing-nrc-regulations-for-byproduct-material-use)
- [Texas DSHS, 25 TAC 289.226, Registration of Radiation Machine Use (PDF)](https://www.dshs.texas.gov/sites/default/files/radiation/pdffiles/Rules/289_226_Radiation_Machine_Use_and_Services.pdf)
- [Texas, 25 TAC 289.255, industrial radiography (Cornell LII)](https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-255)
- [Texas, 25 TAC 289.232, dental X-ray (Cornell LII)](https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-232) and [289.233, veterinary X-ray](https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-289-233)
- [Wisconsin DHS, P-45025, portable gauge and XRF licenses (PDF)](https://dhs.wisconsin.gov/publications/p4/p45025.pdf)
- [32 CFR 655.10, Army radiation permits (Cornell LII)](https://www.law.cornell.edu/cfr/text/32/655.10)
- [Army.mil, Defense Health Agency medical RSO course](https://www.army.mil/article/289286/defense_health_agency_public_health_launches_inaugural_course_to_standardize_medical_radiation_safety_training)
- [ORAU, Radiation Safety Officer training](https://orau.org/health-physics-training/classroom/radiation-safety-officer.html)
- [O*NET, occupational health and safety specialists](https://www.onetonline.org/link/summary/19-5011.00) and [nuclear monitoring technicians](https://www.onetonline.org/link/summary/19-4051.02)

Last checked: January 1, 2027.
