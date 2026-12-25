---
title: "FEMA IS-100: What the ICS 100 Course Covers and What Comes Next"
slug: "fema-is-100"
subject: "fema-ics-nims"
volume: 8100
answer: "FEMA IS-100.c, also called ICS 100, is a free 2-hour online introduction to the Incident Command System. It has five lessons and no prerequisites. To take the final exam you need a FEMA Student ID and a Login.gov account. You pass with 75 percent, attempts are not limited, and the certificate is ready to download as soon as you pass."
updated: "2027-01-19"
publishAt: "2027-01-19T15:56:00.000Z"
metaTitle: "FEMA IS-100 (ICS 100): Lessons, Exam and Certificate"
metaDescription: "FEMA IS-100.c is a free 2-hour online course on incident command. See its 5 lessons, the exam rules, how to get your certificate and which course is next."
products: ["index-cards", "cube-timer", "ics-field-guide", "highlighters"]
figures:
  diagram: {alt: "FEMA course paths after IS-100, as a table with four tracks: on scene, emergency operations center, public information and senior officials. IS-100 and IS-700 come first for three of them, followed by courses for people with leadership duties and then classroom courses for designated leaders", caption: "Where IS-100 sits in FEMA's training paths. Compiled by StudyDex from the FEMA 2020 NIMS training matrix as reprinted by Palm Beach County, and NDEMU course pages.", width: 1600, height: 900}
  infographic: {alt: "FEMA IS-100 infographic: classroom minutes for each of the five IS-100.c lessons, the steps from FEMA Student ID to certificate, exam facts such as the 75 percent pass mark, what FEMA does and does not tell you afterward, a table of common certificate problems and fixes, and a note that older certificates are treated as equivalent", caption: "IS-100.c from sign-up to certificate. Compiled by StudyDex from NDEMU course pages, the September 2026 exam help guide and the Illinois Fire Service Institute syllabus.", width: 1200, height: 3594}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from FEMA's course pages and its 2020 NIMS training matrix. Your agency's own list comes first."
  props: {"title": "Which FEMA course do I need next?", "prompt": "Choose your role and what you already hold. You get the next courses, their length and whether they are online or in a classroom.", "start": "q1", "questions": {"q1": {"question": "What is your role in an incident?", "help": "Choose the job you do or are training for.", "options": [{"label": "Field responder: fire, police, EMS, public works, utility", "next": "q_field"}, {"label": "Supervisor or command staff on larger incidents", "next": "q_sup"}, {"label": "Emergency operations center (EOC) staff", "next": "q_eoc"}, {"label": "Public information officer", "next": "r_pio"}, {"label": "Hospital or other health care staff", "next": "q_hosp"}, {"label": "School or college staff", "next": "r_school"}, {"label": "Elected official or senior executive", "next": "r_exec"}, {"label": "Volunteer", "next": "q_vol"}]}, "q_field": {"question": "Which certificates do you already have?", "help": "Any version counts, such as IS-100.b or IS-100.c.", "options": [{"label": "None", "next": "r_f0"}, {"label": "IS-100 only", "next": "r_f1"}, {"label": "IS-100 and IS-700", "next": "r_f2"}]}, "q_sup": {"question": "How far have you got?", "help": "Pick the highest line that is complete.", "options": [{"label": "Nothing, or only IS-100 and IS-700", "next": "r_s1"}, {"label": "IS-100, IS-200, IS-700 and IS-800", "next": "r_s2"}, {"label": "Those four plus ICS-300", "next": "r_s3"}, {"label": "Everything through ICS-400", "next": "r_s4"}]}, "q_eoc": {"question": "What have you completed for the EOC?", "help": "IS-2200 is the basic EOC course.", "options": [{"label": "Nothing yet, or only IS-100 and IS-700", "next": "r_e1"}, {"label": "IS-100, IS-700, IS-800 and IS-2200", "next": "r_e2"}, {"label": "Those plus the 2300 classroom course", "next": "r_e3"}]}, "q_hosp": {"question": "Would you have a role in the hospital command center?", "help": "Look for your job title in the emergency operations plan.", "options": [{"label": "Yes", "next": "r_h1"}, {"label": "No, or I don't know", "next": "r_h2"}]}, "q_vol": {"question": "Who do you volunteer with?", "help": "Your organization sets the list.", "options": [{"label": "A Community Emergency Response Team (CERT)", "next": "r_cert"}, {"label": "Civil Air Patrol", "next": "r_cap"}, {"label": "Another group", "next": "r_vol"}]}}, "results": {"r_f0": {"badge": "Start here", "tone": "yes", "title": "IS-100.c, then IS-700.b", "summary": "These two are FEMA's base level for everyone who works an incident. Plan about five and a half hours in total.", "steps": ["Take IS-100.c: online, 2 hours, no prerequisites.", "Take IS-700.b: online, 3.5 hours, no prerequisites.", "Send both certificates to your training officer."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/IcsTraining.aspx", "urlLabel": "NDEMU, ICS training"}, "r_f1": {"badge": "One more", "tone": "yes", "title": "IS-700.b", "summary": "IS-100 covers command at the scene. IS-700 adds the larger system around it: resources, operations centers and information.", "steps": ["Take IS-700.b: online, 3.5 hours.", "Ask your agency whether your job stops at this level.", "If you may be first in charge at a scene, go on to IS-200.c."], "url": "https://training.fema.gov/is/courseoverview.aspx?code=IS-700.b", "urlLabel": "NDEMU, IS-700.b"}, "r_f2": {"badge": "Base level done", "tone": "yes", "title": "IS-200.c and IS-800.d if you may lead", "summary": "You have what FEMA's matrix lists for all incident personnel. The next level is for people who may start or lead a response.", "steps": ["IS-200.c: online, 4 hours. IS-100 comes first.", "IS-800.d: online, 3 hours.", "IS-995 is a newer option: 16 hours online, about ICS positions."], "url": "https://discover.pbcgov.org/publicsafety/dem/PublishingImages/Sections/Fin-Admin-Training/2020%20PBC%20DEM%20NIMS%20Training%20Matrix.pdf", "urlLabel": "FEMA 2020 training matrix, reprinted by Palm Beach County"}, "r_s1": {"badge": "Online first", "tone": "maybe", "title": "Finish the four online courses", "summary": "No ICS-300 class will take you without them. They add up to about 12.5 hours.", "steps": ["IS-100.c (2 hours) and IS-200.c (4 hours).", "IS-700.b (3.5 hours) and IS-800.d (3 hours).", "Contact your state training officer now. ICS-300 classes are scheduled locally."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/IcsTraining.aspx", "urlLabel": "NDEMU, ICS training"}, "r_s2": {"badge": "Classroom next", "tone": "yes", "title": "ICS-300, and G0191 if you work with an EOC", "summary": "ICS-300 is where you practice planning for incidents that last several operational periods. Neither course is online self-study.", "steps": ["ICS-300 (E/L/G 0300): 3 days in a classroom.", "G0191, the ICS and EOC interface course: 1 day in a classroom.", "Your state or agency gives the ICS-300 certificate, so keep your own copy."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/IcsTraining.aspx", "urlLabel": "NDEMU, ICS training"}, "r_s3": {"badge": "Classroom next", "tone": "yes", "title": "ICS-400, once you have used ICS for real", "summary": "FEMA wants practical experience first, from incidents, events or exercises. The course is not meant for unit leaders or strike team leaders.", "steps": ["Check that your job is command or general staff on complex incidents.", "ICS-400 (E/L/G 0400): 2 days in a classroom.", "Book through your state training officer."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/IcsTraining.aspx", "urlLabel": "NDEMU, ICS training"}, "r_s4": {"badge": "Position training", "tone": "yes", "title": "Choose one position", "summary": "After ICS-400 the path splits by job, such as Incident Commander, Safety Officer or Public Information Officer.", "steps": ["Pick the position your agency needs from you.", "The Incident Commander course (E/L/K 4950) takes 4 days and has pre-work with an exam.", "Ask how your state records experience for credentialing."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/", "urlLabel": "NDEMU, NIMS and position training"}, "r_e1": {"badge": "Online first", "tone": "yes", "title": "IS-100, IS-700, then IS-2200 and IS-800", "summary": "EOC staff follow their own track. IS-2200 takes the place that IS-200 has for field staff.", "steps": ["IS-100.c and IS-700.b if you do not have them.", "IS-2200: online, 4 hours, no prerequisites.", "IS-800.d: online, 3 hours."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/EocTraining.aspx", "urlLabel": "NDEMU, EOC training"}, "r_e2": {"badge": "Classroom next", "tone": "yes", "title": "G0191 and the 2300 course", "summary": "Now you practice working with the incident command post and learn how a modern EOC is set up.", "steps": ["G0191, the ICS and EOC interface course: 1 day in a classroom.", "E/L/K 2300, intermediate EOC functions: 4 days in a classroom.", "Ask your state emergency management office for dates."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/EocTraining.aspx", "urlLabel": "NDEMU, EOC training"}, "r_e3": {"badge": "Skill courses", "tone": "yes", "title": "Pick a skillset", "summary": "There are three staff courses, and a leaders course that builds on them. Each takes 5 days.", "steps": ["Planning is 2304, resources is 2306, operations is 2308.", "For EOC leaders, 2302 comes after one of those plus course 191.", "Match the course to your EOC position before you apply."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/EocTraining.aspx", "urlLabel": "NDEMU, EOC training"}, "r_pio": {"badge": "Three online courses", "tone": "yes", "title": "IS-100, IS-700 and IS-29", "summary": "Public information has its own line in FEMA's matrix, because it feeds the Joint Information System.", "steps": ["IS-100.c and IS-700.b for the basics.", "IS-29.a, Public Information Officer Awareness: online.", "Then IS-800.d, plus IS-200 or IS-2200, and the classroom course G0290."], "url": "https://discover.pbcgov.org/publicsafety/dem/PublishingImages/Sections/Fin-Admin-Training/2020%20PBC%20DEM%20NIMS%20Training%20Matrix.pdf", "urlLabel": "FEMA 2020 training matrix, reprinted by Palm Beach County"}, "r_h1": {"badge": "Four online courses", "tone": "yes", "title": "IS-100, IS-200, IS-700 and IS-800", "summary": "HHS guidance points people with command roles to these four. The version we could read is from May 2011, so ask your coalition for the current list.", "steps": ["Start with IS-100.c and IS-700.b.", "Add IS-200.c, then IS-800.d.", "Learn your hospital's own command chart and forms, often called HICS."], "url": "https://www.oregon.gov/oem/Documents/nims_hospital_guidance.pdf", "urlLabel": "NIMS Implementation for Healthcare Organizations (May 2011)"}, "r_h2": {"badge": "Ask first", "tone": "maybe", "title": "You may not need any of them", "summary": "The guidance tells each organization to decide which staff take the courses. It does not list every employee.", "steps": ["Ask your emergency preparedness coordinator for the list.", "If you are on it, begin with IS-100.c.", "If your hospital teaches ICS in its yearly training, ask whether that counts."], "url": "https://www.oregon.gov/oem/Documents/nims_hospital_guidance.pdf", "urlLabel": "NIMS Implementation for Healthcare Organizations (May 2011)"}, "r_school": {"badge": "Two to three online", "tone": "yes", "title": "IS-100.c, IS-700.b and IS-362.a", "summary": "FEMA names schools and higher education in the audience for IS-100. The course list also has one for schools.", "steps": ["IS-100.c for people with a job in the school incident team.", "IS-700.b if your school works with city or county responders.", "IS-362.a, Multi-Hazard Emergency Planning for Schools: online."], "url": "https://training.fema.gov/is/crslist.aspx?all=true", "urlLabel": "NDEMU, Independent Study course list"}, "r_exec": {"badge": "One short course", "tone": "maybe", "title": "G0402, or a briefing", "summary": "Senior officials do not have to climb the whole ladder. FEMA's matrix gives them G0402 or a briefing from the emergency management director.", "steps": ["Ask your emergency manager for a G0402 date. Some states run it online with a live instructor.", "IS-100.c is a useful 2-hour extra if you want the vocabulary.", "Learn what you decide and what you delegate to the Incident Commander."], "url": "https://www1.maine.gov/mema/about/calendar/g-402-nims-overview-senior-officials-tue-03102026-1200", "urlLabel": "Maine EMA, G-402 for senior officials"}, "r_cert": {"badge": "Online", "tone": "yes", "title": "IS-315.a, with IS-100.c as the base", "summary": "IS-315 explains how a CERT fits under incident command. Your local program decides whether it is needed.", "steps": ["Ask your CERT coordinator for the local list.", "IS-315.a, CERT and the Incident Command System: online.", "IS-100.c: online, 2 hours."], "url": "https://training.fema.gov/is/courseoverview.aspx?code=IS-315.a", "urlLabel": "NDEMU, IS-315.a"}, "r_cap": {"badge": "Two online courses", "tone": "yes", "title": "IS-100 and IS-700", "summary": "A Wisconsin squadron's instructions list these two for emergency services and explain where the certificates go.", "steps": ["Take IS-100.c and IS-700.b.", "Upload the certificates in eServices under Operations Qualifications.", "Ask your emergency services officer what your rating needs next."], "url": "https://wi055.cap.gov/cap-missions/emergency-services/fema", "urlLabel": "Civil Air Patrol squadron WI-055, FEMA courses"}, "r_vol": {"badge": "Ask your group", "tone": "maybe", "title": "IS-100.c is the usual first step", "summary": "No national rule covers all volunteers. FEMA leaves the choice to the authority having jurisdiction.", "steps": ["Get the course list in writing from your coordinator.", "Take IS-100.c first: it is short and has no prerequisites.", "Save the certificate as a PDF. You will be asked for it again."], "url": "https://training.fema.gov/programs/nims-ics-position-specific/", "urlLabel": "NDEMU, NIMS Training Program"}}, "footnote": "Built by StudyDex from FEMA's course pages, its 2020 NIMS training matrix as reprinted by Palm Beach County, and HHS guidance. FEMA's training program is national guidance. Your agency's list wins if it differs."}
faq:
  - q: "Is IS-100 the same as ICS-100?"
    a: "Yes, in content. IS-100.c is the online self-study version from FEMA's Independent Study Program. ICS-100 is the general name, also used when a state, college or fire academy teaches the course in a classroom. FEMA's own title for the online course is \"Introduction to the Incident Command System, ICS 100.\" Your employer may accept either, so check."
  - q: "Does the IS-100 certificate expire?"
    a: "FEMA's course page gives no expiration date. FEMA leaves refresher rules to the authority having jurisdiction, such as your state, department or agency, so some employers ask for a newer date. For federal emergency management grants, FEMA's July 2026 manual says the course is taken once and earlier versions still count."
  - q: "Is IS-100.b still valid?"
    a: "FEMA treats earlier versions as equivalent to IS-100.c for credentialing. The course updates its predecessor but does not cancel it. If you hold IS-100.b, you normally do not need to repeat it, although an employer can set a stricter rule. New students can only take IS-100.c, the version on FEMA's current course list."
  - q: "How many questions are on the IS-100 exam?"
    a: "FEMA's course page does not give a number, so we do not state one. What FEMA does publish is the rule: 75 percent to pass, no limit on attempts, no score report and scrambled questions that may change. If you want to be ready, check that you can explain the main point of each lesson."
  - q: "Can I take IS-100 on my phone?"
    a: "Better not. FEMA does not recommend mobile devices for its Independent Study courses. Its September 2026 guide says to use a desktop or laptop with Microsoft Edge or Firefox, turn off the pop-up blocker and keep only one exam open. That avoids losing an exam before you submit it."
  - q: "Should I take IS-100 or IS-700 first?"
    a: "Either order works, because neither course has a prerequisite. IS-100 first is common, since it is shorter and shows how a single incident is run. IS-700 then explains the larger system around it. You need IS-100 before IS-200, and both before the ICS-300 classroom course."
  - q: "Why does my name not match when I sign in to the exam?"
    a: "FEMA compares your Login.gov account with your FEMA SID profile. The name and personal details have to match, and one verified email address in Login.gov must be the one on your SID profile. Correct the profile that is wrong, then sign in again. The Independent Study office cannot change your Login.gov account."
---
## What is FEMA IS-100?

**IS-100.c is FEMA's free online introduction to the Incident Command System (ICS), also called ICS 100.** It takes about 2 hours, has no prerequisites and ends with an online exam. The current version, "c," is dated June 25, 2018. FEMA offers it through the National Disaster and Emergency Management University (NDEMU), which now includes the Emergency Management Institute.

IS-100 and ICS-100 are the same course content. "IS" means Independent Study, the self-paced online version. "ICS-100" is what people call the course in general, including when a fire academy teaches it in a classroom.

The course is written for a wide audience. FEMA lists fire, police, EMS, public works, health care, schools and federal workers. Many people meet it as a condition for a job, a deployment or a volunteer role.

If ICS is new to you, read [what the Incident Command System is](/study-guides/fema-ics-nims/the-incident-command-system-ics-is) before you open the course. It makes the first lesson much easier.

## What does IS-100.c cover, lesson by lesson?

**IS-100.c has five lessons, from an overview of ICS to how it applies to your own job.** The second lesson carries the management characteristics that the rest builds on. Lessons 3 and 4 are about who does what. Times below come from a classroom version that runs 4 hours, so use them to see where the weight lies.

{{figure:diagram}}

| Lesson | What it teaches | Class time | Be able to explain |
|---|---|---|---|
| 1. ICS overview | Principles and basic structure | 30 min | Why agencies use one command system |
| 2. NIMS management characteristics | The 14 working rules behind ICS | 1 hour | What each rule prevents when it is followed |
| 3. Functional areas and Command Staff | The Incident Commander and the staff who report directly | 1 hour | Who handles the media, safety and partner agencies |
| 4. General Staff | The section chiefs | 1 hour | Which section does the work, plans, supplies or pays |
| 5. How ICS applies to you | Using the rules in different jobs | 30 min | Where you would report, and to whom |

Give lesson 2 the most time. Our guide to the [14 NIMS management characteristics](/study-guides/fema-ics-nims/how-many-nims-management-characteristics-are-there) groups them so they are easier to remember. One of them, span of control, comes with a number that older material states differently. See [how to manage span of control](/study-guides/fema-ics-nims/which-statement-below-correctly-describes-how-to-manage-span).

Writing each position on one side of a card and its job on the other works well for lessons 3 and 4.

{{product:index-cards}}

## How do you register and take the course?

**You can open the lessons without an account. For the exam you need two things: a FEMA Student Identification Number (SID) and a Login.gov account.** The SID is the number your training record is stored under. Login.gov is only the way you sign in.

1. Get a SID at [cdp.dhs.gov/femasid](https://cdp.dhs.gov/femasid). If you took any FEMA course before, look up your old number instead of making a second one.
2. Create or open your Login.gov account. The name and one verified email there must match your SID profile.
3. Go to the [IS-100.c course page](https://training.fema.gov/is/courseoverview.aspx?code=IS-100.c) and work through the interactive course.
4. On the same page, choose the option to take the final exam online.
5. Fill in your details and submit. FEMA counts you as enrolled when you submit the exam, not when you open the course.

FEMA's September 2026 help guide recommends a desktop or laptop with Microsoft Edge or Firefox. Turn off the pop-up blocker, do not leave the exam idle, and keep only one exam open at a time. Phones are not recommended.

## How does the IS-100 final exam work?

**You need 75 percent to pass, and there is no limit on attempts.** FEMA tells you whether you passed. It does not give you a score or show which questions you missed. Questions are scrambled and may change between attempts.

That has two practical effects. First, a failed attempt costs you only time. Go back to the lesson you were least sure of and try again. Second, memorized answer lists are a poor plan, because the order and the questions can differ.

They are also a risk. FEMA's rules on cheating include losing the certificate and being barred from classes for a time, and a letter can go to your sponsor. For that reason this page has no answer key. Our study guides explain the rule behind single questions, which is what helps when the wording changes.

Two or three short sessions beat one long evening. Read one or two lessons per session, then explain the main idea out loud before you move on.

{{product:cube-timer}}

## How do you get your IS-100 certificate again?

**Sign in to the NDEMU Student Portal, open "IS Course Certificates" and click the course title.** The certificate is a PDF. It is there as soon as you pass, and FEMA also emails you. You do not have to retake the course because you lost the file.

| Problem | What to do |
|---|---|
| Lost the PDF | Download it from the Student Portal |
| Need proof of several courses | Download the unofficial transcript in the portal |
| A college wants an official transcript | Request it inside the portal. FEMA does not take these requests by phone |
| Took the course before 2015 under a Social Security number | Call the Independent Study office, 301-447-1200, to merge the records |
| Cannot sign in | Login.gov helpdesk, 844-875-6446 |
| Your employer wants the record | Request it yourself. FEMA does not answer third-party requests |

IS-100.c is worth 0.2 continuing education units. FEMA says its transcripts do not show college credit.

## Which FEMA course comes after IS-100?

**For most people it is IS-700.b, the introduction to the National Incident Management System.** After that, the path depends on your role. Field supervisors go to IS-200, operations center staff to IS-2200, and people who command larger incidents to classroom courses.

| Course | Who needs it | Format | Length | Take first |
|---|---|---|---|---|
| IS-700.b | Everyone with an incident role | Online | 3.5 hours | Nothing |
| IS-200.c | People who may lead an initial response | Online | 4 hours | IS-100 |
| IS-2200 | Operations center staff | Online | 4 hours | Nothing |
| IS-800.d | Leaders, and staff paid by certain grants | Online | 3 hours | IS-700 is recommended |
| ICS-300 | Supervisors on expanding incidents | Classroom | 3 days | IS-100, 200, 700, 800 |
| ICS-400 | Command and general staff on complex incidents | Classroom | 2 days | The above, plus ICS-300 and experience |

FEMA's program is guidance. Your fire department, state or agency makes the actual list, so ask before you spend a weekend on courses. One group has a fixed rule: staff paid from an Emergency Management Performance Grant must complete IS-100, IS-200, IS-700 and IS-800, in any version.

To see how ICS fits into the larger system, read [what NIMS is and who must adopt it](/study-guides/fema-ics-nims/what-is-nims). For single course questions, go to the [FEMA ICS and NIMS study guides](/study-guides/fema-ics-nims).

{{figure:infographic}}

## Sources

- [NDEMU, IS-100.c course page](https://training.fema.gov/is/courseoverview.aspx?code=IS-100.c) and [interactive course](https://emilms.fema.gov/is_0100-c/)
- [NDEMU, Independent Study frequently asked questions](https://training.fema.gov/is/isfaq.aspx)
- [NDEMU, How to Access Independent Study Exams (September 2, 2026)](https://training.fema.gov/programs/independent-study/_assets/_files/fema_ndemu_quick-help-guide_how-to-access-is-exams_9-2-2026.pdf)
- [NDEMU, sign-in requirements](https://training.fema.gov/signin/)
- [NDEMU, ICS training](https://training.fema.gov/programs/nims-ics-position-specific/IcsTraining.aspx), [EOC training](https://training.fema.gov/programs/nims-ics-position-specific/EocTraining.aspx) and [NIMS resources and FAQ](https://training.fema.gov/programs/nims-ics-position-specific/NIMSResources.aspx)
- [Illinois Fire Service Institute, ICS 100.c syllabus (September 2020)](https://www.fsi.illinois.edu/documents/course_attachment/ICS%20100.c%20Course%20Syllabus%20-%20grd%20-%2002-21-20.pdf)
- [Palm Beach County, FEMA 2020 NIMS training matrix, p. 7](https://discover.pbcgov.org/publicsafety/dem/PublishingImages/Sections/Fin-Admin-Training/2020%20PBC%20DEM%20NIMS%20Training%20Matrix.pdf)
- [FEMA, Preparedness Grants Manual (July 2026), Cal OES copy](https://www.caloes.ca.gov/wp-content/uploads/Grants/Documents/fema-gov_rsl_fy26_preparedness-grants-manual.pdf), section 12.8

Last checked: December 25, 2026.
