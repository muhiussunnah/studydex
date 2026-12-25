---
title: "9-Line MEDEVAC: What to Say on Each Line, With the Codes and an Example"
slug: "9-line-medevac"
subject: "dod-security-training"
volume: 8100
answer: "A 9-line MEDEVAC request reports, in order: pickup location; radio frequency and call sign; patients by precedence; special equipment; patients by type; security of the pickup site; marking method; patient nationality and status; and CBRN contamination. In peacetime, line 6 becomes wounds or illness and line 9 becomes terrain. Lines 1 through 5 go first, within 25 seconds, because the mission cannot launch without them."
updated: "2027-01-08"
publishAt: "2027-01-08T19:01:00.000Z"
metaTitle: "9-Line MEDEVAC: All Nine Lines, Codes and an Example"
metaDescription: "The 9-line MEDEVAC request line by line: brevity codes, the five lines that launch the mission, time limits, MIST and a practice request builder."
products: ["tourniquet", "first-aid-kit", "cpr-face-shield"]
figures:
  diagram: {alt: "Diagram of the 9-line MEDEVAC request: lines 1 to 5 (location, radio, precedence, equipment, patient type) are sent within 25 seconds and launch the mission; a table shows lines 6 to 9 in wartime and peacetime, with line 6 changing from site security to wounds and line 9 from CBRN contamination to terrain", caption: "Lines 1 to 5 go first; lines 6 and 9 change between wartime and peacetime. Sources: ATP 4-02.2 (2019) and ATP 4-02.11 (2026).", width: 1600, height: 900}
  infographic: {alt: "9-line MEDEVAC infographic: the 25-second limit for lines 1 to 5; a table of codes A to E for precedence, equipment, marking and nationality; evacuation time limits of 1 hour for urgent and urgent-surgical, 4 hours for priority and 24 hours for routine; the wartime line 6 codes N, P, E and X; the four parts of a MIST report; and a reminder to hold back the smoke or panel color", caption: "Codes, time limits and the MIST report on one page, from ATP 4-02.2 and ATP 4-02.11.", width: 1200, height: 3830}
widget:
  type: "fill-builder"
  placement: "top"
  props: {"title": "Practice 9-line builder", "prompt": "Pick an invented value for each line, then read the finished request aloud and time lines 1 to 5.", "fields": [{"id": "grid", "label": "Line 1: location of the pickup site", "help": "All three grids are made up. A real line 1 includes the grid zone letters.", "placeholder": "grid", "options": [{"label": "Practice grid 1 (field)", "text": "XX 000 000"}, {"label": "Practice grid 2 (road)", "text": "XX 111 111"}, {"label": "Practice grid 3 (hilltop)", "text": "XX 222 222"}]}, {"id": "radio", "label": "Line 2: frequency, call sign, suffix", "help": "Give the radio at the pickup site, not a relay. These are invented.", "placeholder": "frequency and call sign", "options": [{"label": "STUDENT 07 on 99.99", "text": "99.99, STUDENT 07"}, {"label": "STUDENT 08 on 99.98", "text": "99.98, STUDENT 08"}, {"label": "STUDENT 09, suffix ROMEO, on 99.97", "text": "99.97, STUDENT 09 ROMEO"}]}, {"id": "prec", "label": "Line 3: patients by precedence", "help": "Say BREAK between two categories.", "placeholder": "number and precedence", "options": [{"label": "1 urgent", "text": "1 Alpha"}, {"label": "1 urgent-surgical", "text": "1 Bravo"}, {"label": "2 priority", "text": "2 Charlie"}, {"label": "1 routine", "text": "1 Delta"}, {"label": "1 convenience", "text": "1 Echo"}, {"label": "1 urgent and 1 priority", "text": "1 Alpha, BREAK, 1 Charlie"}, {"label": "1 urgent-surgical and 2 routine", "text": "1 Bravo, BREAK, 2 Delta"}]}, {"id": "equip", "label": "Line 4: special equipment", "help": "None has its own code, so the line is never blank.", "placeholder": "equipment code", "options": [{"label": "A: none", "text": "Alpha"}, {"label": "B: hoist", "text": "Bravo"}, {"label": "C: extraction equipment", "text": "Charlie"}, {"label": "D: ventilator", "text": "Delta"}]}, {"id": "type", "label": "Line 5: patients by type", "help": "L is litter, A is ambulatory. The total should match line 3.", "placeholder": "litter and ambulatory", "options": [{"label": "1 litter", "text": "Lima 1"}, {"label": "1 ambulatory", "text": "Alpha 1"}, {"label": "2 litter", "text": "Lima 2"}, {"label": "2 ambulatory", "text": "Alpha 2"}, {"label": "1 litter and 1 ambulatory", "text": "Lima 1, BREAK, Alpha 1"}, {"label": "1 litter and 2 ambulatory", "text": "Lima 1, BREAK, Alpha 2"}, {"label": "2 litter and 1 ambulatory", "text": "Lima 2, BREAK, Alpha 1"}]}, {"id": "sec", "label": "Line 6: security (wartime) or wounds (peacetime)", "help": "Pick a wartime or a peacetime option, then stay with it on line 9.", "placeholder": "security or wounds", "options": [{"label": "Wartime N: no enemy troops in area", "text": "November"}, {"label": "Wartime P: possibly enemy troops, approach with caution", "text": "Papa"}, {"label": "Wartime E: enemy troops in area, approach with caution", "text": "Echo"}, {"label": "Wartime X: enemy troops in area, armed escort required", "text": "X-ray"}, {"label": "Peacetime: fall", "text": "1 closed ankle injury from a fall, no serious bleeding"}, {"label": "Peacetime: machinery", "text": "1 deep thigh wound from machinery, serious bleeding, blood type not known"}]}, {"id": "mark", "label": "Line 7: method of marking", "help": "Send the method only. Hold the color until the crew contacts you.", "placeholder": "marking code", "options": [{"label": "A: panels", "text": "Alpha"}, {"label": "B: pyrotechnic signal", "text": "Bravo"}, {"label": "C: smoke signal", "text": "Charlie"}, {"label": "D: none", "text": "Delta"}, {"label": "E: other", "text": "Echo"}]}, {"id": "nat", "label": "Line 8: nationality and status", "help": "No patient count is needed on this line.", "placeholder": "nationality code", "options": [{"label": "A: U.S. military", "text": "Alpha"}, {"label": "B: U.S. citizen", "text": "Bravo"}, {"label": "C: non-U.S. military", "text": "Charlie"}, {"label": "D: non-U.S. citizen", "text": "Delta"}, {"label": "E: enemy prisoner of war", "text": "Echo"}]}, {"id": "cbrn", "label": "Line 9: CBRN (wartime) or terrain (peacetime)", "help": "In wartime this line is included only when it applies.", "placeholder": "contamination or terrain", "options": [{"label": "Wartime: no contamination", "text": "not sent, no contamination"}, {"label": "Wartime C: chemical", "text": "Charlie"}, {"label": "Wartime B: biological", "text": "Bravo"}, {"label": "Wartime R: radiological", "text": "Romeo"}, {"label": "Wartime N: nuclear", "text": "November"}, {"label": "Peacetime: open field", "text": "flat open field, tree line on the north side, water tower to the east"}, {"label": "Peacetime: hillside", "text": "sloping clearing below a ridge, power line on the west side"}]}, {"id": "mist", "label": "MIST for one invented patient", "help": "Sent as soon as possible after the nine lines, never instead of them.", "placeholder": "mechanism, injury, signs, treatment", "options": [{"label": "Fall from a parked truck", "text": "M, fell from a parked truck. I, swollen left ankle. S, alert, breathing normally, pulse 84. T, ankle wrapped and raised."}, {"label": "Thigh wound from machinery", "text": "M, cut by machinery. I, deep wound to the left thigh. S, alert, pale, pulse 118. T, tourniquet on the left leg at 1015, kept warm."}, {"label": "Burned hands", "text": "M, burned by a hot engine. I, blistered burns to both hands. S, alert, pain 7 of 10, pulse 102. T, dry dressings, kept warm."}]}], "output": ["*** PRACTICE ONLY: INVENTED DATA, NOT A REAL REQUEST ***", "I have a MEDEVAC request. Over.", "Line 1: {grid}", "Line 2: {radio}", "Line 3: {prec}", "Line 4: {equip}", "Line 5: {type}. Over.", "(Lines 6 to 9 can follow while the crew is en route)", "Line 6: {sec}", "Line 7: {mark}", "Line 8: {nat}", "Line 9: {cbrn}. Over.", "MIST: {mist}"], "resultLabel": "Your practice request", "warning": "Training use only. Every grid, frequency, call sign and patient here is invented, and the tool takes no typed data on purpose. In a real emergency follow your unit's SOP, or call 911 if you are outside a military net.", "footnote": "Codes and line items: ATP 4-02.2, Table C-1 (July 12, 2019). Sequence, the opening call and the 25-second limit: ATP 4-02.11, para 3-62 (March 23, 2026). The sample values and the line 3 to line 5 cross-check are ours."}
  caption: "Built from Table C-1 of ATP 4-02.2 and the calling steps in ATP 4-02.11. All sample values are invented."
faq:
  - q: "Which lines of the 9-line are needed to launch a MEDEVAC?"
    a: "Lines 1 through 5: location, radio frequency and call sign, patients by precedence, special equipment, and patients by type. ATP 4-02.11 says these five are required before a MEDEVAC can be launched and gives you 25 seconds to send them on first contact. Lines 6 through 9 can be sent while the aircraft or vehicle is on its way."
  - q: "Is urgent one hour or two hours?"
    a: "One hour. ATP 4-02.2 (July 2019) and ATP 4-02.11 (March 2026) both give a maximum of one hour for urgent and for urgent-surgical patients. Some study sites still print two hours. Priority stays at four hours and routine at 24 hours. If your card or notes say two hours, check them against the current publications."
  - q: "Who decides to request a MEDEVAC?"
    a: "ATP 4-02.2 gives the decision and the precedence to the senior medical person on scene, or the senior ranking person when no medical personnel are there. ATP 4-02.11 puts it slightly differently: the senior military person present decides, on the advice of the senior medical person. Your unit SOP settles who makes the call."
  - q: "Do you use the same 9-line for a ground ambulance?"
    a: "Yes. ATP 4-02.2 uses one format for air and ground evacuation requests, and ATP 4-02.11 repeats that there is no difference between them. The unit controlling the evacuation assets decides what to send, based on the patient, terrain, weather, enemy threat and what is available."
  - q: "What is the difference between MEDEVAC and CASEVAC?"
    a: "MEDEVAC uses dedicated, marked and medically equipped platforms with medical staff who give care on the way. CASEVAC moves casualties on nonmedical vehicles or aircraft without en route medical care. A properly marked MEDEVAC platform has protected status under the Geneva Conventions; ATP 4-02.11 warns that a CASEVAC platform does not."
  - q: "What if you have no secure radio?"
    a: "Use secure communications whenever you can, because an enemy who intercepts the request could strike the pickup site. But ATP 4-02.2 also says the patient's safety should not be put at further risk just because the request cannot be sent securely. The call sign may be sent in the clear."
  - q: "Is the NATO 9-liner the same as the U.S. one?"
    a: "It is similar, not identical. U.S. units use the U.S. format, report M030 in FM 6-99, with the brevity codes on the MEDEVAC Request Card. ATP 4-02.11 says the NATO 9-liner is used only when the orders process specifically directs it, so check your order before a multinational exercise."
---
## What are the nine lines of a MEDEVAC request?

**The nine lines are location, radio, precedence, equipment, patient type, security, marking, nationality and contamination, always in that order.** Each line has a set answer or a letter code, so the request stays short and sounds the same from every caller. The codes below come from Table C-1 of ATP 4-02.2, the Army's medical evacuation manual.

| Line | What it reports | What you send | Easy mistake |
|---|---|---|---|
| 1 | Location of the pickup site | Grid coordinates, with the grid zone letters | A grid for the wrong place |
| 2 | Radio frequency, call sign, suffix | The radio at the pickup site, not a relay | A cell phone number instead of a call sign |
| 3 | Patients by precedence | A Urgent, B Urgent-Surgical, C Priority, D Routine, E Convenience | Rating a patient too high |
| 4 | Special equipment | A None, B Hoist, C Extraction equipment, D Ventilator | Skipping the line when nothing is needed: say A |
| 5 | Patients by type | L plus the number on litters, A plus the number ambulatory | A wrong patient count |
| 6 (wartime) | Security of the pickup site | N none, P possible enemy, E enemy in area, X armed escort required | Sending E when you need an escort |
| 7 | Method of marking | A Panels, B Pyrotechnic, C Smoke, D None, E Other | Giving away the color too early |
| 8 | Nationality and status | A U.S. military, B U.S. citizen, C Non-U.S. military, D Non-U.S. citizen, E Enemy prisoner of war | Adding patient counts, which are not needed |
| 9 (wartime) | CBRN contamination | C Chemical, B Biological, R Radiological, N Nuclear | Sending it when nothing applies |

The mistakes on lines 1, 2, 3 and 5 are the ones a U.S. Army range safety article from Grafenwoehr reported in real requests. The others are our reading of the notes in Table C-1. The same letter means different things on different lines, so always say the line number first.

## Which lines do you send first?

Send lines 1 through 5 first. ATP 4-02.11, the Army's March 2026 casualty response manual, says those five are required before a MEDEVAC can be launched and must go out within 25 seconds of the initial contact. Lines 6 through 9 can follow while the aircraft or vehicle is en route.

{{figure:diagram}}

The manual's steps, in plain words:

1. **Collect everything first.** Write down all nine lines in brevity codes before you key the radio.
2. **Open the call.** Say "I have a MEDEVAC request" and wait one to three seconds. No answer? Say it again.
3. **Send the lines in order.** State each line number and use the phonetic alphabet.
4. **Say "BREAK"** to split a long line, and between two categories on line 3 or line 5.
5. **End with "OVER"** and stay on the net for questions.

If another unit relays your request, line 2 still carries your frequency and call sign, not theirs. The crew needs to reach the people standing next to the patient.

## What do the MEDEVAC precedence categories mean?

Precedence tells the evacuation unit how fast each patient has to move. The patient's medical condition is the only factor that sets it. Urgent and urgent-surgical patients have a one-hour limit, priority patients four hours and routine patients 24 hours.

| Code | Category | Evacuate within | Used for |
|---|---|---|---|
| A | Urgent | 1 hour | Saving life, limb or eyesight, or preventing serious complications or permanent disability |
| B | Urgent-Surgical | 1 hour | The same stakes, plus a need for far-forward surgery to stabilize the patient |
| C | Priority | 4 hours | Prompt care needed; the patient could become urgent, needs treatment not available locally, or would suffer needlessly |
| D | Routine | 24 hours | Needs evacuation but is not expected to get significantly worse |
| E | Convenience | No limit given | Medical convenience, not necessity |

You will find study pages that still give urgent patients two hours. The July 2019 and March 2026 Army publications both say one. NATO has dropped the convenience category, but the Army keeps it.

Do not round up to be safe. ATP 4-02.2 warns that over-classification adds to the evacuation load, and air ambulances are scarce. Do not round down either: learn [the signs of life-threatening bleeding](/study-guides/first-aid-cpr/life-threatening-bleeding-is-characterized-by-which-of-the-following) before you need them.

## What changes between wartime and peacetime?

Only lines 6 and 9 change. In wartime, line 6 reports enemy activity at the pickup site and line 9 reports CBRN contamination. In peacetime, including training accidents, line 6 describes the wounds, injuries or illnesses, and line 9 describes the terrain around the landing site. Lines 1 through 5, 7 and 8 stay the same.

Here is the same format filled in both ways. **Everything in this example is invented for practice.**

| Line | Wartime practice request | Peacetime practice request |
|---|---|---|
| 1 | XX 000 000 | XX 111 111 |
| 2 | 99.99, STUDENT 07 | 99.98, STUDENT 08 |
| 3 | 1 Alpha, BREAK, 1 Charlie | 1 Delta |
| 4 | Alpha | Alpha |
| 5 | Lima 1, BREAK, Alpha 1 | Alpha 1 |
| 6 | November | 1 closed ankle injury from a fall, no serious bleeding |
| 7 | Charlie | Alpha |
| 8 | Alpha | Alpha |
| 9 | Not sent, no contamination | Flat open field, tree line to the north, water tower to the east |

Read the wartime column back in plain English: one urgent and one priority patient, no special equipment, one on a litter and one who can sit, no enemy in the area, site marked with smoke, U.S. military. The builder at the top of this page makes more combinations.

Two details protect the site. On line 7, name the method but not the smoke or panel color until the crew contacts you just before arrival; the crew identifies the color and you verify it. On line 9 in peacetime, tie the site to something visible from the air, such as a lake, mountain or tower.

## What is the MIST report, and when do you send it?

MIST stands for mechanism of injury, injury type, signs and symptoms, and treatments. It gives the receiving medical team a picture of each patient. It is extra information, often called the tenth line, and it goes out as soon as possible **after** the 9-line. ATP 4-02.2 says a mission should not be delayed to wait for it.

| Letter | Meaning | Invented example |
|---|---|---|
| M | Mechanism of injury | Cut by machinery |
| I | Injury type | Deep wound to the left thigh |
| S | Signs and symptoms | Alert, pale, pulse 118 |
| T | Treatments | Tourniquet on the left leg at 1015, kept warm |

A completed DD Form 1380, the Tactical Combat Casualty Care (TCCC) Card, serves as the MIST report. The card has a space for each limb's tourniquet and the time it went on, which is why tourniquet practice and MIST practice belong together. Your unit decides which tourniquet you train with and carry.

{{product:tourniquet}}

## Is there an official 9-line MEDEVAC card?

Yes. The Army's card is GTA 08-01-004, MEDEVAC Request Card. The Army Publishing Directorate lists it as active, dated July 31, 2016, and ATP 4-02.11 tells units to use it for the reporting lines and brevity codes. Get it through your unit or the Central Army Registry; a 2002 edition still circulates online.

| Publication | Date | What to use it for |
|---|---|---|
| GTA 08-01-004 | July 31, 2016 | Pocket card with lines and codes |
| ATP 4-02.2 | July 12, 2019 | The full 9-line table and precedence definitions |
| ATP 4-02.11 | March 23, 2026 | Calling procedure, launch rule and MIST; replaced TC 4-02.1 |
| FM 6-99 | May 17, 2021 | Report format M030 |

A request also tells anyone listening where your people are, so the [OPSEC basics](/study-guides/dod-security-training/what-is-opsec) apply to practice traffic too: never use a real grid, frequency or call sign in a study aid. More guides for service members are in the [DoD training section](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [ATP 4-02.2, Medical Evacuation (July 12, 2019), Table 2-1, Section II and Appendix C](https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/ARN17834_ATP%204-02x2%20FINAL%20WEB.pdf)
- [ATP 4-02.11, Casualty Response, Tactical Combat Casualty Care, and First Aid (March 23, 2026), paras 1-46 to 1-48, 3-62, 9-1 to 9-3 and 15-12 to 15-24](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN46159-ATP_4-02.11-000-WEB-1.pdf)
- [Army Publishing Directorate, ATP index (status and dates)](https://armypubs.army.mil/ProductMaps/PubForm/ATP.aspx)
- [Army Publishing Directorate, GTA index (GTA 08-01-004)](https://armypubs.army.mil/ProductMaps/PubForm/GTA.aspx)
- [U.S. Army, 7ATC's Safety Focus: 9-Line Medevac (June 7, 2017)](https://www.army.mil/article/189003/7atcs_safety_focus_9_line_medevac)

Last checked: December 23, 2026.
