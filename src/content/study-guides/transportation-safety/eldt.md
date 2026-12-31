---
title: "What Is ELDT? Entry-Level Driver Training Explained"
slug: "eldt"
subject: "transportation-safety"
volume: 4400
publishAt: "2027-03-11T19:50:00.000Z"
updated: "2027-03-11"
answer: "ELDT stands for entry-level driver training. It is the federal training you must finish before the skills test for a first Class A or Class B CDL, an upgrade, or a first passenger or school bus endorsement, and before the knowledge test for a first hazmat endorsement. Only providers on FMCSA's Training Provider Registry count."
metaTitle: "ELDT Training: Who Needs It, Online Rules, Hazmat"
metaDescription: "ELDT is entry-level driver training for a first CDL, an upgrade or a P, S or H endorsement. Check if you need it, what works online and how to vet a school."
products: ["hi-vis-vest", "dash-cam", "tire-gauge", "roadside-kit"]
figures:
  diagram: {alt: "Diagram of when ELDT is needed. Needed: first Class A or B CDL, upgrade to A or B, first passenger, school bus or hazmat endorsement. Not needed: tank or doubles and triples endorsement, renewals, removing an L, Z or E restriction. Timeline from permit to theory, range and road, certification and skills test", caption: "Who needs entry-level driver training, and where it sits on the way to the license. Source: 49 CFR 380.603 to 380.717 (eCFR, December 29, 2026).", width: 1600, height: 900}
  infographic: {alt: "Infographic on ELDT curricula: number of theory topics for Class A, Class B, the B to A upgrade, passenger, school bus and hazmat, what can be done online, the deadlines of the rule and six checks before paying a training provider", caption: "What each ELDT course contains and how to check a provider. Sources: 49 CFR part 380, subparts F and G and appendices A to E; topic counts by StudyDex.", width: 1200, height: 3366}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from 49 CFR part 380 subparts F and G and appendices A to E, read on eCFR with text current to December 29, 2026."
  props: {"title": "Do I need ELDT?", "prompt": "Pick what you want to add to your license. You get the training that applies and what to do first.", "start": "goal", "questions": {"goal": {"question": "What do you want to get?", "options": [{"label": "My first Class A or Class B CDL", "next": "first"}, {"label": "An upgrade to a higher class", "next": "up"}, {"label": "Passenger (P) or school bus (S) endorsement", "next": "ps"}, {"label": "Hazardous materials (H) endorsement", "next": "hz"}, {"label": "Tank (N) or doubles and triples (T) endorsement", "next": "rNT"}, {"label": "I want to remove a restriction", "next": "rem"}]}, "first": {"question": "Does one of these fit you?", "help": "States choose whether to offer some of these exceptions.", "options": [{"label": "None of these", "next": "cls"}, {"label": "Military truck or bus driving in the last year, and my state waives the skills test", "next": "rMil"}, {"label": "Farm, firefighter or small-town snow removal driving exempt from the CDL", "next": "rExempt"}, {"label": "Seasonal farm service restricted CDL", "next": "rRestr"}]}, "cls": {"question": "Which class?", "help": "Class A: 26,001 lb or more together with a trailer over 10,000 lb. Class B: one vehicle of 26,001 lb or more.", "options": [{"label": "Class A", "next": "rA"}, {"label": "Class B", "next": "rB"}, {"label": "Class C, for passengers or hazmat", "next": "rC"}]}, "up": {"question": "From which class to which?", "options": [{"label": "Class B to Class A", "next": "rBA"}, {"label": "Class C to Class A", "next": "rA"}, {"label": "Class C to Class B", "next": "rB"}]}, "ps": {"question": "Have you held this endorsement before?", "options": [{"label": "No, it is my first P", "next": "rP"}, {"label": "No, it is my first S", "next": "rS"}, {"label": "Yes, I held it before", "next": "rHeld"}]}, "hz": {"question": "Have you held the H endorsement before?", "options": [{"label": "No, first time", "next": "rH"}, {"label": "Yes, I held it before or I am renewing", "next": "rHeld"}]}, "rem": {"question": "Which restriction?", "options": [{"label": "L or Z, air brakes", "next": "rRem"}, {"label": "E, manual transmission", "next": "rRem"}, {"label": "O, fifth-wheel tractor-trailer", "next": "rO"}]}}, "results": {"rA": {"badge": "ELDT required", "tone": "yes", "title": "Class A curriculum", "summary": "Theory with 30 topics, then range and public road driving in a Class A vehicle.", "steps": ["Study for and pass the knowledge tests, then get a Class A learner's permit.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay.", "Theory may be online. Range and road must be with one provider, in person.", "Finish everything within one year of completing the first part.", "Take the skills test at least 14 days after the permit was issued."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20A%20to%20Part%20380", "urlLabel": "Appendix A to part 380"}, "rB": {"badge": "ELDT required", "tone": "yes", "title": "Class B curriculum", "summary": "Theory with 29 topics, then range and public road driving in a Class B vehicle.", "steps": ["Pass the knowledge tests and get a Class B learner's permit.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay.", "Finish theory, range and road within one year of completing the first part.", "Take the skills test at least 14 days after the permit was issued."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20B%20to%20Part%20380", "urlLabel": "Appendix B to part 380"}, "rBA": {"badge": "ELDT required", "tone": "yes", "title": "Class A upgrade curriculum", "summary": "With a valid Class B CDL you may take the shorter theory course of 22 topics. The Class A range and road part is the same as for everyone.", "steps": ["Pass the combination vehicles knowledge test and get a Class A permit.", "Ask the provider for the theory upgrade curriculum by name.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20A%20to%20Part%20380", "urlLabel": "Appendix A to part 380"}, "rC": {"badge": "ELDT required", "tone": "yes", "title": "Training follows the endorsement", "summary": "There is no separate Class C curriculum. A Class C driver needs P, S or H, and the first one of each brings its own training.", "steps": ["Passengers: take the passenger curriculum before the skills test.", "Hazmat: take the hazmat curriculum before the knowledge test.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay."], "url": "https://www.ecfr.gov/current/title-49/section-380.609", "urlLabel": "49 CFR 380.609"}, "rP": {"badge": "ELDT required", "tone": "yes", "title": "Passenger curriculum", "summary": "18 theory topics and 6 driving topics in a passenger vehicle of the class you will drive.", "steps": ["Get the P endorsement on a learner's permit first.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay.", "Take the P skills test in the same class of bus."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20C%20to%20Part%20380", "urlLabel": "Appendix C to part 380"}, "rS": {"badge": "ELDT required", "tone": "yes", "title": "School bus curriculum", "summary": "11 theory topics and 6 driving topics in a school bus of the class you will drive.", "steps": ["A school bus driver also needs P. If that is new too, take both curricula.", "Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay.", "Ask your school district whether it is a listed provider itself."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20D%20to%20Part%20380", "urlLabel": "Appendix D to part 380"}, "rH": {"badge": "ELDT required", "tone": "yes", "title": "Hazmat curriculum, theory only", "summary": "13 topics, no driving part. It has to be finished before the hazmat knowledge test, not only before the endorsement is issued.", "steps": ["Look the provider up on tpr.fmcsa.dot.gov, by location, before you pay.", "An online course is enough if the provider is listed for hazmat theory.", "Start the TSA security threat assessment early.", "Take the knowledge test after the certificate reaches the registry."], "url": "https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20E%20to%20Part%20380", "urlLabel": "Appendix E to part 380"}, "rNT": {"badge": "No ELDT", "tone": "no", "title": "Tank and doubles need no ELDT", "summary": "The rule names Class A, Class B, P, S and H only. N and T take a knowledge test.", "steps": ["Study the tank or doubles and triples section of your state's CDL manual.", "Pass the knowledge test with at least 80 percent."], "url": "https://www.ecfr.gov/current/title-49/section-380.609", "urlLabel": "49 CFR 380.609"}, "rHeld": {"badge": "Usually no", "tone": "maybe", "title": "ELDT is for the first time only", "summary": "Training is tied to obtaining an endorsement for the first time. Endorsements issued before February 7, 2022 are not affected.", "steps": ["Check with your state if the endorsement lapsed or your license was cancelled.", "Hazmat renewals still need the TSA assessment."], "url": "https://www.ecfr.gov/current/title-49/section-380.603", "urlLabel": "49 CFR 380.603"}, "rRem": {"badge": "No ELDT", "tone": "no", "title": "Removing L, Z or E needs no ELDT", "summary": "The rule exempts drivers who remove these restrictions under 383.135(b)(7).", "steps": ["Book a modified skills test in a vehicle with full air brakes or a manual transmission.", "For L and Z, pass the air brake knowledge test too."], "url": "https://www.ecfr.gov/current/title-49/section-383.135", "urlLabel": "49 CFR 383.135"}, "rO": {"badge": "Check first", "tone": "maybe", "title": "Ask your state about O", "summary": "The written exemption names L, Z and E. The O restriction has its own rule: all three skills tests again in a tractor-trailer.", "steps": ["Ask your licensing office whether it checks the registry for this change.", "Practice in a fifth-wheel combination before you book."], "url": "https://www.ecfr.gov/current/title-49/section-383.135", "urlLabel": "49 CFR 383.135"}, "rMil": {"badge": "No ELDT with the waiver", "tone": "maybe", "title": "Covered by the military exception", "summary": "Drivers for whom the state waives the skills test under 383.77 are outside ELDT.", "steps": ["Ask your state for its military skills test waiver form.", "If the state does not grant the waiver, ELDT applies like for any first CDL."], "url": "https://www.ecfr.gov/current/title-49/section-383.77", "urlLabel": "49 CFR 383.77"}, "rExempt": {"badge": "No ELDT", "tone": "maybe", "title": "No CDL, so no ELDT", "summary": "Drivers excepted from the CDL under 383.3(c), (d) and (h) are outside the training rule.", "steps": ["Confirm that your state uses the exception and in which area it is valid.", "Outside those limits, the CDL and ELDT both apply."], "url": "https://www.ecfr.gov/current/title-49/section-383.3", "urlLabel": "49 CFR 383.3"}, "rRestr": {"badge": "No ELDT", "tone": "maybe", "title": "Restricted CDLs are exempt", "summary": "Applicants for a restricted CDL under 383.3(e) to (g) do not need ELDT.", "steps": ["Ask your state about season length and vehicle limits.", "A later full CDL needs ELDT."], "url": "https://www.ecfr.gov/current/title-49/section-383.3", "urlLabel": "49 CFR 383.3"}}, "footnote": "Study aid, not legal advice. StudyDex is not a government site and not a training provider. Your state licensing agency decides on your application."}
faq:
  - q: "Can I do ELDT training online?"
    a: "The theory part, yes. The rule accepts online training, and hazmat ELDT is theory only, so it can be finished online completely. Range and public road training must happen in a real vehicle with an instructor, and a simulator cannot replace it. An online-only course therefore never completes Class A, Class B, passenger or school bus training."
  - q: "How long does ELDT take?"
    a: "There is no federal minimum number of hours. The instructor has to cover every topic and confirm that you are proficient, and the school records the hours you spend driving. You have one year to finish theory, range and road, counted from the day you complete the first part. States and schools may set longer programs."
  - q: "Do I need my permit before ELDT?"
    a: "For the driving part, yes. The provider must check that you hold a valid commercial learner's permit or CDL before behind-the-wheel training. You can take the standard theory course before the permit. The theory upgrade course from Class B to Class A also requires a valid license document first."
  - q: "How do I know my ELDT was reported?"
    a: "The provider has to send your certification to the Training Provider Registry by midnight of the second business day after you finish. Ask the school for confirmation before you book the test, and check that your name, license number and course type are correct, because the state looks up those details."
  - q: "Is ELDT required for a hazmat renewal?"
    a: "No. The training applies when you obtain the hazmat endorsement for the first time. A renewal still brings a new security threat assessment by the Transportation Security Administration, at least every five years, and your state may ask you to pass the hazmat knowledge test again."
  - q: "Does ELDT replace the CDL test?"
    a: "No. It comes before the test. You still pass the state knowledge tests to get the permit and the three skills tests to get the license. The ELDT theory assessment is a separate school test with its own pass mark of 80 percent, and it does not count as a state exam."
  - q: "Can my employer provide ELDT?"
    a: "Yes, if it is listed on the Training Provider Registry. The rule names motor carriers, school districts, state and local governments, labor-management programs and owner-operators as possible providers, next to truck driving schools. The same curriculum, instructor and reporting rules apply to all of them."
---
## What does ELDT mean, and who needs it?

**ELDT means entry-level driver training: a federal minimum curriculum for new commercial drivers.** It has applied since February 7, 2022, in every state. You need it when you get a Class A or Class B commercial driver's license (CDL) for the first time, when you move up to one of those classes, and when you add the passenger, school bus or hazmat endorsement for the first time.

| What you want | ELDT needed? | Must be finished before | Theory topics | Driving topics |
|---|---|---|---|---|
| First Class A CDL | Yes | Skills test | 30 | 7 range, 12 road |
| First Class B CDL | Yes | Skills test | 29 | 6 range, 12 road |
| Upgrade from Class B to Class A | Yes | Skills test | 22 | 7 range, 12 road |
| First passenger endorsement (P) | Yes | Skills test | 18 | 6 |
| First school bus endorsement (S) | Yes | Skills test | 11 | 6 |
| First hazmat endorsement (H) | Yes | Knowledge test | 13 | None |
| Tank (N) or doubles and triples (T) | No | Not applicable | None | None |
| Removing an L, Z or E restriction | No | Not applicable | None | None |

The topic numbers are our count of the units in appendices A to E of 49 CFR part 380. If you are not sure which license your vehicle needs, start with [Class A vs Class B CDL](/study-guides/transportation-safety/class-a-vs-class-b-cdl).

## Who is exempt from ELDT?

The rule leaves out five groups. All five depend on papers you can show, so ask your state licensing office before you skip the course.

{{figure:diagram}}

- **Drivers licensed before the start date.** A Class A or B CDL, or a P, S or H endorsement, issued before February 7, 2022 needs no training for that same item.
- **Drivers who need no CDL.** This covers military personnel driving for military purposes, covered farm vehicles and, where the state allows it, farm, firefighting and small-town snow removal drivers (49 CFR 383.3).
- **Restricted CDL holders,** such as seasonal drivers for farm service businesses.
- **Service members with a skills test waiver.** The state may waive the skills test for recent military drivers under 49 CFR 383.77, and that waiver also removes ELDT.
- **Drivers removing a brake or transmission restriction** under 49 CFR 383.135(b)(7).

If the vehicle is not a [commercial motor vehicle under the CDL definition](/study-guides/transportation-safety/what-is-a-commercial-motor-vehicle), ELDT does not come up at all.

## Can you take ELDT online?

You can take the theory online. You cannot take the driving online. The definition of theory instruction in 49 CFR 380.605 lists lectures, computer-based lessons, driving simulation and online training. Behind-the-wheel training only counts while you control the vehicle yourself, and the appendices say a simulator cannot stand in for it.

This gives three typical routes:

1. **One school for everything.** Theory in class or online, range and road at the same location.
2. **Two providers.** An online theory course first, then a local school for driving. The rule allows this split, but range and road must stay with one provider.
3. **Online only.** Enough for hazmat, because that course has no driving part.

Before the range day, ask what you should bring. You will be on foot around moving trucks while others practice, so a bright vest of your own is a sensible first purchase:

{{product:hi-vis-vest}}

## How do you get ELDT certified, step by step?

You do not carry a certificate to the test. The provider sends your result to the Training Provider Registry, and the state checks it there before the skills test or the hazmat knowledge test.

1. Pass the state knowledge tests and get your commercial learner's permit. A [CDL permit practice test](/study-guides/transportation-safety/cdl-permit-test-questions) shows you the type of question.
2. Pick a listed provider for your class or endorsement.
3. Complete the theory and score at least 80 percent overall on the written assessment.
4. Complete range and public road training in a vehicle of the class you will test in. The instructor records your driving hours and signs off each skill.
5. Wait for the report. The provider has until midnight of the second business day.
6. Take the skills test. The permit must be at least 14 days old.

The one-year clock starts when you complete the first part. A theory course finished in March is no longer enough if the road part is still open the next April. Hazmat has no such limit, because it has only one part.

## What does hazmat ELDT training cover?

The hazmat course is 13 theory topics and has no minimum hours. It covers shipping papers, marking, labels and placards, loading and separating materials, bulk packages, tunnels and rail crossings, fueling, tire checks, route planning, reporting a release, emergency response and safety permits. If those words are new to you, read [what hazmat means](/study-guides/transportation-safety/what-is-hazmat) first.

Order matters here. For every other course the deadline is the skills test. For hazmat it is the knowledge test, so an applicant who books the written test first will be sent away. The endorsement also needs a TSA security threat assessment. That is a separate application, and ELDT does not include it.

## How do you check an ELDT provider?

Check the Training Provider Registry on the day you sign up and again before your first driving lesson. Providers put themselves on the list by declaring that they meet the rules, so a listing alone is not a quality mark. In December 2025 the American Association of Motor Vehicle Administrators reported that FMCSA had removed nearly 3,000 providers that had been inactive for over a year, and put 4,000 more on notice for not meeting the training standards.

| Check | Why it matters | Rule |
|---|---|---|
| The exact location is listed | Every campus needs its own registry number | 49 CFR 380.703(a)(7) |
| No notice of proposed removal | Training after the removal date is invalid | 49 CFR 380.721, 380.723 |
| The course matches your goal | The report names class, endorsement and type of training | 49 CFR 380.717 |
| The vehicle matches your test | Same group and type as the skills test vehicle | 49 CFR 380.711 |
| The instructor qualifies | A CDL of the same or higher class and two years of experience | 49 CFR 380.605 |
| The school has its state license | Needed for in-person training | 49 CFR 380.703(a)(5) |

Certificates from a removed provider stay valid if the training took place before the removal, according to the same AAMVA notice. There is one exception in the rule: when a driver knowingly took part in fraud, the agency can cancel training after the fact. A school that offers a certificate without the course puts your license at risk as well as its own.

Ask one more question that the rule does not answer: how many hours will you really drive? The rule sets no minimum, so schools differ. A dash camera is useful on practice drives, because you can review your lane position and following distance afterward:

{{product:dash-cam}}

More license, hazmat and vehicle guides are in the [transportation safety section](/study-guides/transportation-safety).

{{figure:infographic}}

## Sources

- [49 CFR part 380, subpart F, Entry-level driver training requirements](https://www.ecfr.gov/current/title-49/part-380/subpart-F)
- [49 CFR part 380, subpart G, Training Provider Registry](https://www.ecfr.gov/current/title-49/part-380/subpart-G)
- [Appendix A to part 380, Class A curriculum](https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20A%20to%20Part%20380) and [Appendix E, hazmat curriculum](https://www.ecfr.gov/current/title-49/part-380/appendix-Appendix%20E%20to%20Part%20380)
- [49 CFR 383.71, Driver application procedures](https://www.ecfr.gov/current/title-49/section-383.71) and [383.25, Commercial learner's permit](https://www.ecfr.gov/current/title-49/section-383.25)
- [49 CFR 383.77, Skills test waivers for military drivers](https://www.ecfr.gov/current/title-49/section-383.77)
- [Training Provider Registry, Federal Motor Carrier Safety Administration](https://tpr.fmcsa.dot.gov/)
- [AAMVA, FMCSA removes noncompliant training providers (December 9, 2025)](https://aamva.org/publications-news/aamva-news/fmcsa-removes-noncompliant-training-providers)
- [Minnesota Commercial Driver's Manual (archived copy)](https://www.lrl.mn.gov/docs/2026/other/261434.pdf)

Last checked: January 1, 2027.
