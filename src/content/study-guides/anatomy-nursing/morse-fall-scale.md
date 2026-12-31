---
title: "Morse Fall Scale: How the Score Works and What Counts as High Risk"
slug: "morse-fall-scale"
subject: "anatomy-nursing"
volume: 12100
publishAt: "2027-02-16T19:49:00.000Z"
updated: "2027-02-16"
answer: "The Morse Fall Scale is a six-item score from 0 to 125 that estimates a hospital patient's risk of falling; a higher total means more risk. A common sample reads 0 to 24 as no risk, 25 to 50 as low risk and 51 or more as high risk, but each hospital sets its own cut-off, often 45 or 50."
metaTitle: "Morse Fall Scale: Score, Risk Levels and Cut-Offs"
metaDescription: "The Morse Fall Scale runs from 0 to 125, and high risk starts at 45, 50 or 51 depending on the hospital. Six items, points and a reader for any total."
products: ["index-cards", "nclex-book", "stethoscope"]
figures:
  diagram: {alt: "Morse Fall Scale from 0 to 125 with six published lines where high risk starts: 40 in an ob-gyn ward study, 45 in a VA study, 46 on a MedStar Good Samaritan flyer, 50 in the Bronson hospitals policy, 51 in the sample printed in the scale handout and 70 or a red flag on a University of Toledo unit", caption: "Six published starting points for high risk on the same scale. Sources: PLOS ONE 2024, Journal of Hospital Medicine 2026, the hospital documents named in the chart and the scale handout.", width: 1600, height: 900}
  infographic: {alt: "Morse Fall Scale infographic: highest total 125, totals are multiples of 5 and 5 and 120 never occur; most points per item are walking aid 30, earlier fall 25, IV line 20, gait 20, second diagnosis 15 and mental status 15; score on admission, when the condition changes, after a transfer and after a fall; two 2026 studies of 5,004 and 4,887 patients found the total alone does not separate patients who fall", caption: "Points per item, when the VA card says to score and what two 2026 studies found about the total.", width: 1200, height: 2996}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "Morse total reader", "prompt": "Type a total from a practice chart and your unit's high-risk line. You see how six published rules read the same number.", "inputs": [{"id": "total", "label": "Morse total on the chart", "whole": true, "min": 0, "max": 125, "placeholder": "0 to 125"}, {"id": "cut", "label": "High risk starts at (your unit's policy)", "whole": true, "min": 20, "max": 100, "default": 45, "help": "Ask for this number on your first day. 45 is only a starting value here."}, {"id": "fall", "label": "Fall from a physical cause in the past 90 days?", "help": "For example weak legs, dizziness or a seizure, not a slip on a wet floor.", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}], "default": "no"}, {"id": "mind", "label": "Mental status item scored 15?", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}], "default": "no"}], "checks": [{"when": "total / 5 != floor(total / 5)", "text": "Every item is worth 0, 10, 15, 20, 25 or 30 points, so a Morse total is always a multiple of 5. Add the items again."}, {"when": "total == 5 or total == 120", "text": "No mix of answers adds up to 5 or to 120. Add the items again."}, {"when": "fall == \"yes\" and total < 25", "text": "A recent fall is worth 25 points on its own, so the total cannot be below 25."}, {"when": "mind == \"yes\" and total < 15", "text": "The mental status item is worth 15 points on its own, so the total cannot be below 15."}, {"when": "fall == \"yes\" and mind == \"yes\" and total >= 25 and total < 40", "text": "A recent fall (25) and the mental status item (15) add up to 40, so the total cannot be below 40."}], "tables": {"ways": {"columns": ["n"], "rows": ["0 1", "5 0", "10 1", "15 3", "20 2", "25 4", "30 5", "35 7", "40 8", "45 8", "50 11", "55 11", "60 11", "65 11", "70 11", "75 11", "80 8", "85 8", "90 7", "95 5", "100 4", "105 2", "110 3", "115 1", "120 0", "125 1"]}}, "results": [{"id": "mine", "label": "Your unit: high risk starts at", "formula": "cut", "decimals": 0, "bands": [{"when": "total >= cut", "badge": "High risk", "tone": "no", "text": "{total} reaches your unit's line. Name the items that scored when you report it."}, {"badge": "Below your line", "tone": "yes", "text": "{total} is under your unit's line. Basic fall precautions still apply to every patient."}]}, {"id": "hand", "label": "Sample printed in the scale handout: high risk starts at", "formula": "51", "decimals": 0, "bands": [{"when": "total >= 51", "badge": "High risk", "tone": "no", "text": "51 or more."}, {"when": "total >= 25", "badge": "Low risk", "tone": "maybe", "text": "25 to 50. The handout itself says to calibrate these lines for each setting."}, {"badge": "No risk", "tone": "yes", "text": "0 to 24."}]}, {"id": "va", "label": "VA inpatient study, 2026: high risk starts at", "formula": "45", "decimals": 0, "bands": [{"when": "total >= 45", "badge": "High risk", "tone": "no", "text": "45 or more. The average patient in this study was already above the line."}, {"badge": "Below the line", "tone": "yes", "text": "Under 45."}]}, {"id": "med", "label": "MedStar Good Samaritan flyer: high risk starts at", "formula": "46", "decimals": 0, "bands": [{"when": "total >= 46", "badge": "High risk", "tone": "no", "text": "46 or more. Because totals move in fives, that means 50 or more."}, {"when": "total >= 25", "badge": "Low risk", "tone": "maybe", "text": "25 to 45."}, {"badge": "No risk", "tone": "yes", "text": "0 to 24."}]}, {"id": "bron", "label": "Bronson hospitals policy: high risk starts at", "formula": "50", "decimals": 0, "bands": [{"when": "total >= 50", "badge": "High risk", "tone": "no", "text": "50 or more."}, {"badge": "Universal precautions", "tone": "yes", "text": "Under 50. This policy treats every patient as at risk of falling, whatever the score."}]}, {"id": "utmc", "label": "University of Toledo behavioral health unit, 2026: high risk starts at", "formula": "70", "decimals": 0, "bands": [{"when": "total >= 70", "badge": "High risk", "tone": "no", "text": "70 or more is one of three red flags in this guideline."}, {"when": "fall == \"yes\" or mind == \"yes\"", "badge": "High risk by red flag", "tone": "no", "text": "The total is under 70, but a fall from a physical cause in the past 90 days or a 15 on mental status is enough by itself."}, {"badge": "No red flag", "tone": "maybe", "text": "Without a red flag this unit goes on to three more tools before it decides."}]}, {"id": "n", "label": "Different answer mixes with this total", "formula": "ways(total, \"n\")", "decimals": 0, "note": "Out of 144 possible mixes (our arithmetic)."}], "url": "https://patientsafety.va.gov/patientsafety/docs/fallsToolkit/morse_falls_pocket_card.pdf", "urlLabel": "VA Morse Fall Scale pocket card (PDF)", "footnote": "For learning only, not a clinical tool. It reads a total that is already on a chart and does not score a patient. The Morse Fall Scale belongs to its author, Janice M. Morse. Trained staff make the record on the facility's own form."}
  caption: "Built from the VA pocket card, a scale handout adapted with SAGE's permission, two hospital policies, a hospital flyer and a 2026 VA study. Mix counts are our own arithmetic."
faq:
  - q: "What is a high score on the Morse Fall Scale?"
    a: "It depends on the hospital. Published lines for high risk start at 40, 45, 46, 50, 51 and 70. The sample printed with the scale uses 51 or more, and many papers use 45. For an exam, use the numbers in your course book. For work, use the number in your unit's fall policy."
  - q: "Is 45 on the Morse Fall Scale high risk?"
    a: "At some hospitals, yes. A 2026 study of VA inpatients counted 45 or more as high risk, while a MedStar flyer calls 45 low risk because its high group starts at 46, and the sample in the scale handout starts at 51. The same patient can carry a different label one hospital over."
  - q: "What is the maximum Morse Fall Scale score?"
    a: "125. That is a recent fall (25), a second diagnosis (15), holding on to furniture to walk (30), an IV line or lock (20), an impaired gait (20) and overestimating one's own ability (15). The lowest total is 0. Totals of 5 and 120 cannot occur, so either one means an adding mistake."
  - q: "Does the Morse Fall Scale include medications?"
    a: "No. None of the six items asks about medicines, age or eyesight. VA's pocket card therefore lists a medication review as a separate step, and a Toledo guideline adds its own medication tool. If a patient takes something that causes dizziness or low blood pressure on standing, report it even when the total is low."
  - q: "Does a wheelchair or bed rest add points?"
    a: "Not on the walking aid item. A wheelchair, bed rest or help from a nurse scores 0 there; a cane, crutches or walker scores 15; holding on to furniture scores 30. For a wheelchair user, the gait item is scored on how the person moves from the wheelchair to the bed."
  - q: "Can the Morse Fall Scale be used for children?"
    a: "It was developed on medical, surgical, long-term and rehabilitation units. The Fall TIPS team, whose poster is based on the scale, says its tool was not designed for pediatric settings, which need a completely different assessment. Children's units use their own fall tools and policies."
---
## What is the Morse Fall Scale?

**The Morse Fall Scale is a six-item score that estimates how likely a hospital patient is to fall. The points add up to a total between 0 and 125, and a higher total means more risk.** Janice Morse and colleagues developed it in the 1980s, and a 1989 study used it to rate 2,689 patients every day in acute, long-term and rehabilitation units.

The six items and their points, in our own words:

| Item | What scores | Points |
|---|---|---|
| Earlier fall | A fall during this stay, or a recent one with a physical cause such as a seizure or a poor gait | 25 |
| Second diagnosis | More than one medical diagnosis on the chart | 15 |
| Walking aid | Cane, crutches or walker | 15 |
| | Holding on to furniture | 30 |
| IV | An IV line or a saline or heparin lock | 20 |
| Gait | Weak: stooped, short steps, keeps balance | 10 |
| | Impaired: struggles to rise, cannot walk without support | 20 |
| Mental status | Overestimates what they can do alone | 15 |

Anything not in the table scores 0. The points come from the pocket card of the VA National Center for Patient Safety, and three hospital documents we read use the same ones.

## What do low, moderate and high risk mean on the Morse Fall Scale?

The sample printed with the scale has three levels: 0 to 24 no risk, 25 to 50 low risk, 51 or more high risk. The same page says the lines should be calibrated for each setting, and hospitals do exactly that. Published lines for high risk run from 40 to 70.

{{figure:diagram}}

| Source | High risk | What sits below it |
|---|---|---|
| Sample in the scale handout (adapted with permission, SAGE) | 51 or more | 25 to 50 low, 0 to 24 none |
| VA inpatient study, *Journal of Hospital Medicine*, 2026 | 45 or more | Not given in the abstract |
| MedStar Good Samaritan Hospital flyer | 46 or more | 25 to 45 low, 0 to 24 none |
| Bronson hospitals, Michigan, policy G-07 (last revised 2019) | 50 or more | Universal precautions for everyone |
| University of Toledo behavioral health unit, April 2026 | 70 or more, a fall from a physical cause in the past 90 days, or 15 on mental status | Three more tools decide |
| Ob-gyn ward study, *PLOS ONE*, 2024 | 40 was the best line | Study result, not a policy |

One detail makes this table simpler. Every item is worth a multiple of 5, so every total is too. A line of 46 therefore works like 50, and a line of 51 works like 55.

There is no national cut-off to memorize. Before your first shift, ask two questions: at what total does this unit call a patient high risk, and does anything make a patient high risk regardless of the total?

## How do you do a Morse fall assessment?

Score it with the patient in front of you, not from the chart alone. Two of the six items need it: you have to see the patient walk or transfer, and you have to ask whether they can go to the bathroom alone.

1. Check the record for earlier falls, the list of diagnoses and an IV line or lock.
2. Watch the patient stand up and walk, or move from wheelchair to bed.
3. Ask what they can do alone, and compare the answer with the activity order. An answer that does not match the order scores 15.
4. Add the items, compare the total with your unit's line, and pass on the items that scored.

The VA card says to complete it on admission, when the condition changes, on transfer to a new unit and after a fall. Bronson's policy adds once per shift. Details differ too: the look-back for an earlier fall is three months in the handout, six months at Bronson and 90 days in Toledo's red flag, which counts only falls from a physical cause.

Eight point values and one local cut-off fit on a single flashcard that you can carry in clinicals:

{{product:index-cards}}

## Why can the same total mean different things?

Because the total hides which items scored. There are 144 possible answer mixes on the scale and 11 of them add up to exactly 50 (our arithmetic). These two invented patients both score 50:

| | Patient A | Patient B |
|---|---|---|
| Earlier fall | No: 0 | Yes, last month: 25 |
| Second diagnosis | Yes: 15 | No: 0 |
| Walking aid | Cane: 15 | None: 0 |
| IV | Lock in place: 20 | None: 0 |
| Gait | Normal: 0 | Weak: 10 |
| Mental status | Knows own limits: 0 | Says "I can go alone" against the order: 15 |
| **Total** | **50** | **50** |

Patient A calls for help and uses the cane. Patient B has already fallen and will try alone. At Bronson both are high risk; on the handout sample both are low risk; in Toledo only B is high risk, by red flag. That is why a handoff should name the items and not just the number.

## Does the Morse Fall Scale predict falls?

Only partly, and two studies from 2026 say so plainly. Among 5,004 VA inpatients, those who fell had higher totals, but the average in *both* groups was already above the high-risk line of 45. In an acute care hospital with 4,887 patients, 343 of whom fell, totals did not differ once similar patients were compared.

The items did better than the sum. In the VA study an earlier fall, impaired mental status, use of a walking aid and a weak or impaired gait were each linked with falling. The VA card makes the same point in one line: fall risk is "more than a Total Score."

The scale also leaves things out. It does not ask about medicines, and some cause dizziness when a patient stands up; our guide to [reproductive and urinary drug classes](/study-guides/anatomy-nursing/ati-pharmacology-made-easy-5-0-the-reproductive-and-genitourinary) shows one example, tamsulosin. An NCLEX review book lets you practice questions that mix drugs, mobility and safety:

{{product:nclex-book}}

## Which mistakes do new staff make?

| Mistake | What the sources say |
|---|---|
| Using a cut-off from a website or another hospital | The handout says to calibrate the lines per setting |
| Giving points for a wheelchair or a nurse's arm | Both score 0 on the walking aid item |
| Forgetting a capped IV | A saline or heparin lock counts as 20 |
| Guessing the mental status item | It compares the patient's answer with the activity order |
| Not scoring again after a first fall | The total rises by 25 at once |
| Reading 0 as "cannot fall" | Bronson treats every patient as at risk, whatever the score |

In the Fall TIPS program nursing assistants do not enter the score. Their main role is to tell the nurse when a patient's fall risk changes. If you copy a chart for practice, take out names and dates first: a score tied to a person is [protected health information](/study-guides/health-medicine/protected-health-information).

## Who owns the Morse Fall Scale, and can you use it?

The scale is its author's work, so a hospital or app needs permission. The Fall TIPS program, which builds on it, says use is free of charge but that permission from the author is required. That is why this page explains the items in plain words and reads totals instead of offering a copy of the form.

For anything about a real patient, use your facility's form and ask the nurse in charge. For more study pages, see our [anatomy and nursing guides](/study-guides/anatomy-nursing).

{{figure:infographic}}

## Sources

- [VA National Center for Patient Safety, Morse Fall Scale pocket card (PDF)](https://patientsafety.va.gov/patientsafety/docs/fallsToolkit/morse_falls_pocket_card.pdf)
- [Morse Fall Scale handout with sample risk levels, adapted with permission from SAGE Publications (university copy)](https://moodle.unipampa.edu.br/moodle/mod/resource/view.php?id=161992)
- [AHRQ, Preventing Falls in Hospitals toolkit, which carries the scale as Tool 3H (PDF)](https://www.ahrq.gov/sites/default/files/publications/files/fallpxtoolkit_0.pdf)
- [Fall TIPS, frequently asked questions: permission, children, role of assistants](https://falltips.org/faqs/)
- [University of Toledo Medical Center, inpatient behavioral health fall prevention guideline, April 2026 (PDF)](https://www.utoledo.edu/policies/utmc/psychiatry-inpatient-services/general/pdfs/Fall%20Prevention%20Guideline%202026.pdf)
- [Bronson hospitals, Fall Prevention and Management policy G-07 (PDF)](https://mcrh.msu.edu/-/media/assets/mcrh/docs/programs/universalfallprecautionsbronsonlakeview.pdf)
- [MedStar Good Samaritan Hospital, fall prevention flyer, undated, print code suggests February 2015 (PDF)](https://www.medstarhealth.org/-/media/project/mho/medstar/services/geriatrics/fall_prevention_education_flyer.pdf)
- [Memorial Health, Morse Fall Scale item descriptions (PDF)](https://memorial.health/Resources/3d700643-402d-47ab-a49a-b6c6c6ac6b95/Morse-Fall-Scale.pdf)
- [Oppegaard and others, Beyond the score, Journal of Hospital Medicine, 2026](https://pubmed.ncbi.nlm.nih.gov/42584035/)
- [Zhang and others, Falls in Acute Care Patients, American Journal of Nursing, 2026](https://pubmed.ncbi.nlm.nih.gov/41881948/)
- [Re-evaluating the Morse Fall Scale in obstetrics and gynecology wards, PLOS ONE, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11376562/)
- [Morse and others, A prospective study to identify the fall-prone patient, Social Science and Medicine, 1989](https://pubmed.ncbi.nlm.nih.gov/2928815/)

Last checked: January 1, 2027.
