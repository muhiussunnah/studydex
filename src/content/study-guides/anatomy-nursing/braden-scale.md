---
title: "Braden Scale: What the Score Means, the Six Subscales and the Cut-Off of 18"
slug: "braden-scale"
subject: "anatomy-nursing"
volume: 40500
publishAt: "2027-02-28T21:31:00.000Z"
updated: "2027-02-28"
answer: "The Braden Scale estimates how likely a patient is to develop a pressure injury. Six subscales add up to a total from 6 to 23, and a lower total means more risk. At or below 18 an adult usually counts as at risk: 15 to 18 mild, 13 to 14 moderate, 10 to 12 high, 9 or less severe."
metaTitle: "Braden Scale: Score Meaning, Risk Levels, 6 Subscales"
metaDescription: "Braden Scale scores run from 6 to 23 and lower means more risk: 18 or below is at risk. See the bands, six subscales, a total reader and practice charts."
products: ["nclex-book", "index-cards", "stethoscope"]
figures:
  diagram: {alt: "Braden Scale totals on one line from 6 to 23: 9 or less severe risk, 10 to 12 high risk, 13 to 14 moderate, 15 to 18 mild risk, 19 to 23 above the cut-off, with the at-risk line drawn after 18; below it the six subscales, five scored 1 to 4 and friction and shear scored 1 to 3", caption: "Every Braden total, the band it falls in and where the points come from. Sources: Braden form (1988) as hosted by the Indiana Department of Health; Bergstrom and others, 1998; bradenscale.com.", width: 1600, height: 900}
  infographic: {alt: "Braden Scale infographic: 3,072 answer patterns lead to only 18 totals; a total of 18 can come from 201 patterns and a total of 14 from 445; the cut-off was 16 in the 1987 studies and 18 in the 1998 study of 843 patients; suggested timing for acute care, skilled nursing, long-term residents and home care; Braden low means risk while Morse high means risk", caption: "Why the six lines matter more than the sum, how the cut-off moved from 16 to 18, and when the scale's owner suggests scoring again. Pattern counts are our own arithmetic.", width: 1200, height: 3304}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "Braden total reader", "prompt": "Type a total from a practice chart. The reader names the band, compares it with your facility's cut-off and tells you when the numbers cannot be right.", "inputs": [{"id": "total", "label": "Braden total on the chart", "whole": true, "min": 6, "max": 23, "placeholder": "6 to 23"}, {"id": "low", "label": "Lowest number on any of the six lines", "options": [{"label": "1", "value": "1"}, {"label": "2", "value": "2"}, {"label": "3", "value": "3"}], "help": "Friction and shear stops at 3, so the lowest line can never be a 4."}, {"id": "cut", "label": "At-risk cut-off in your facility's policy", "whole": true, "min": 10, "max": 23, "default": 18, "help": "18 is the usual adult cut-off. Change it if your policy uses another number."}], "checks": [{"when": "low == \"1\" and total > 21", "text": "With a 1 on any line the total cannot be higher than 21. Add the six numbers again."}, {"when": "low == \"2\" and (total < 12 or total > 22)", "text": "If the lowest line is a 2, the total has to be between 12 and 22. Add the six numbers again."}, {"when": "low == \"3\" and total < 18", "text": "If no line is below 3, the total is at least 18. Add the six numbers again."}], "tables": {"ways": {"columns": ["n"], "rows": ["6 1", "7 6", "8 21", "9 55", "10 115", "11 201", "12 301", "13 391", "14 445", "15 445", "16 391", "17 301", "18 201", "19 115", "20 55", "21 21", "22 6", "23 1"]}}, "results": [{"id": "band", "label": "Band for this total", "formula": "total", "decimals": 0, "bands": [{"upTo": 9, "badge": "Severe risk", "tone": "no", "text": "The 1988 form puts 9 or less in its lowest band. Some textbook copies print \"below 9\" and leave a 9 without a band."}, {"upTo": 12, "badge": "High risk", "tone": "no", "text": "10 to 12. The same form repeats at the bottom that 12 or less represents high risk."}, {"upTo": 14, "badge": "Moderate risk", "tone": "maybe", "text": "13 to 14 on the 1988 form."}, {"upTo": 18, "badge": "Mild risk", "tone": "maybe", "text": "15 to 18 on the 1988 form. Mild risk is still at risk."}, {"badge": "No risk band", "tone": "yes", "text": "The form prints no band for 19 to 23. That is a statement about the sum, not about each line."}]}, {"id": "gap", "label": "Points between this total and your facility's cut-off", "formula": "abs(total - cut)", "decimals": 0, "bands": [{"when": "total <= cut", "badge": "At risk", "tone": "no", "text": "{total} is at or below the cut-off of {cut}."}, {"badge": "Above the cut-off", "tone": "yes", "text": "{total} is above the cut-off of {cut}."}]}, {"id": "line", "label": "Lowest line on the chart", "formula": "if(low == \"1\", 1, if(low == \"2\", 2, 3))", "decimals": 0, "bands": [{"when": "total > cut and value < 3", "badge": "Total hides it", "tone": "no", "text": "The total is above the cut-off, yet one line scored {line}. Studies of patient charts found that such patients can still need prevention for that one factor."}, {"when": "value == 1", "badge": "Lowest level", "tone": "no", "text": "At least one line is at its lowest level. Name that line when you report the total."}, {"when": "value == 2", "badge": "Second lowest level", "tone": "maybe", "text": "Name the line that scored 2 when you report the total."}, {"badge": "No low line", "tone": "yes", "text": "Every line is a 3 or a 4."}]}, {"id": "n", "label": "Different answer patterns with this total", "formula": "ways(total, \"n\")", "decimals": 0, "note": "Out of 3,072 possible patterns (our arithmetic). The sum alone does not say which patient you have."}], "url": "https://secure.in.gov/health/files/Braden_Scale.pdf", "urlLabel": "Braden form with risk bands (Indiana Department of Health, PDF)", "footnote": "For learning only, not a clinical tool. It reads a total that is already on a chart; it does not score a patient, because the subscale wording is copyrighted (Health Sense Ai) and belongs on your facility's licensed form. A trained clinician makes the record."}
  caption: "Built from the risk bands on the 1988 Braden form, the cut-off of 18 confirmed on bradenscale.com and our own count of all 3,072 score patterns."
faq:
  - q: "What does a Braden score of 18 mean?"
    a: "At risk. The usual adult cut-off is 18 or below, so 18 is the highest total that still counts, and the 1988 form puts it in the mild band (15 to 18). The original 1987 studies used 16; the authors' 1998 study in hospitals, VA centers and nursing facilities moved it to 18."
  - q: "Is a high or a low Braden score better?"
    a: "High is better. A total of 23 means no limitation on any of the six lines, and 6 is the lowest possible total. The Morse Fall Scale runs the other way, so a high Morse total means more fall risk. The two are easy to mix up when both sit in the same chart."
  - q: "Is the Braden Scale a skin assessment?"
    a: "No. The scale's own website draws the line: a skin assessment looks at and touches the skin for color, moisture, temperature, texture and wounds, while the Braden Scale estimates the chance of a pressure injury. A patient can have intact skin and a low total, or a high total and an existing wound."
  - q: "Can a nursing assistant fill in the Braden Scale?"
    a: "It depends on state scope of practice and facility policy. In the 1987 reliability studies nurses' aides and licensed practical nurses reached agreement of r = .83 to .94, and registered nurses r = .99. An aide who notices less movement, damp skin or untouched meals should report it either way, because those are the things the scale scores."
  - q: "What is the difference between the Braden Scale and the Braden Scale II?"
    a: "Braden Scale II came out in January 2022. Its owner says the language was modernized and the scoring descriptions clarified, together with the original authors, without changing the idea behind the tool. It is available only with a license from Health Sense Ai, which also owns the copyright of the original scale."
  - q: "Is there a Braden Scale for children?"
    a: "Yes, separate versions. The Braden Q was made for children, and the Braden QD by Martha Curley and colleagues adds medical devices such as breathing masks. The owner of the adult scale says Braden Scale II was not specifically tested in patients under 18, so an adult total should not be read across to a child."
---
## What is the Braden Scale?

**The Braden Scale is a six-part score that estimates how likely a patient is to develop a pressure injury (also called a pressure ulcer or bedsore).** Each part gets a number, the numbers are added, and the total falls between 6 and 23. The lower the total, the higher the risk.

Barbara Braden and Nancy Bergstrom built the scale in the 1980s and published the first studies in *Nursing Research* in 1987. Here is what each part looks at, in our words. The official wording for each number is on your facility's form.

| Subscale | The question behind it | Points |
|---|---|---|
| Sensory perception | Can the patient feel discomfort from pressure and react to it? | 1 to 4 |
| Moisture | How often is the skin damp? | 1 to 4 |
| Activity | Does the patient get out of bed and walk? | 1 to 4 |
| Mobility | Can the patient shift position without help? | 1 to 4 |
| Nutrition | How much does the patient usually eat? | 1 to 4 |
| Friction and shear | Does the skin slide or drag when the patient moves or is moved? | 1 to 3 |

Two pairs are easy to confuse. *Activity* is about leaving the bed, *mobility* about changing position in it: a patient in a wheelchair can score low on the first and well on the second. *Sensory perception* covers both alertness and the ability to feel, so an alert patient with numb legs does not get full points.

## What does each Braden score mean?

A total of 18 or below means an adult patient counts as at risk. The 1988 form splits that group into four bands: 15 to 18 mild, 13 to 14 moderate, 10 to 12 high, and 9 or less severe. It prints no band for 19 to 23.

{{figure:diagram}}

The numbers are not identical everywhere. This table compares six places where a student may meet them:

| Source | What it says about the total |
|---|---|
| Braden and Bergstrom, 1987 | Cut-off of 16: it caught every patient who developed an injury in both studies |
| Bergstrom and others, 1998 (843 patients) | Overall cut-off of 18 |
| bradenscale.com FAQ (read January 1, 2027) | 18 is now considered the correct cut-off |
| 1988 form, Indiana Department of Health copy | 15 to 18 mild, 13 to 14 moderate, 10 to 12 high, 9 or less severe |
| OpenRN *Nursing Fundamentals* textbook | Same bands, but the lowest is printed as "below 9", so a 9 has no band |
| Nursing Open study, 2021 (200 patients) | 19 to 23 safe, 15 to 18 low, 13 to 14 medium, 10 to 12 high, 6 to 9 very high |

For a test question, use 18 as the cut-off and 9 or less as the lowest band. At work, use the number in your facility's policy. The U.S. Agency for Healthcare Research and Quality ([AHRQ toolkit](https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureulcer/tool/pu7b.html)) also treats 18 as the usual line and tells hospitals to fit it to their unit.

## Why does friction and shear stop at 3?

Because the authors described only three levels for it, not four. The other five subscales have four descriptions each. That is why the highest possible total is 23 (five times 4, plus 3) and not 24. If a practice chart adds up to 24, someone gave friction and shear a 4.

The same ranges allow a check most trainees never learn:

- If any line is a 1, the total cannot be above 21.
- If the lowest line is a 2, the total is between 12 and 22.
- If no line is below 3, the total is at least 18.

These limits are our own arithmetic. The tool at the top applies them for you.

## How is the Braden assessment done, and how often?

A trained nurse rates each of the six lines, picks the description that fits the patient now, and adds the numbers. Then comes the step that matters most: naming the low lines, because they show what to work on. How often this happens depends on the setting and the facility's policy.

| Setting | What the source says | Source |
|---|---|---|
| Acute care hospital | On admission, at shift change and when the condition changes | bradenscale.com, for Braden Scale II |
| Skilled nursing | On admission, then weekly | bradenscale.com |
| Long-term residents | On admission, weekly for the first month, then monthly | bradenscale.com |
| Nursing homes, what many clinicians do | On admission, weekly for four weeks, then quarterly or after a change | CMS Appendix PP, tag F686 |
| Home care | At each RN visit | bradenscale.com |

The first score is not the final word. In the 1998 study the score taken 48 to 72 hours after admission predicted injuries better than the one taken on admission.

No federal rule makes a nursing home use this scale. CMS says its requirements do not mandate a specific tool besides the resident assessment instrument, and its manual names the Braden Scale only as an example for item M0100. CMS also lets a clinician place a resident at a *higher* risk level than the total suggests, with the reason in the record.

Learning six names, two directions and four bands is flashcard work: one card per subscale, with the question on the front and the point range on the back.

{{product:index-cards}}

## Which mistakes do trainees make?

The mistake that matters most is stopping at the total. In a chart review of 20 patients with hospital-acquired pressure ulcers, 19 percent of the days that looked "not at risk" had low subscale scores that called for prevention.

| Mistake | Why it is wrong |
|---|---|
| Reading a high total as high risk | Braden runs downward: 6 is the worst total, 23 the best |
| Giving friction and shear a 4 | The line ends at 3 |
| Reporting only the sum | A total of 14 can come from 445 different patterns (our count) |
| Ignoring a 1 because the total is 20 | The low line is still a risk factor |
| Mixing up activity and mobility | One is walking, the other is changing position |
| Treating it as a skin check | It estimates risk; it does not describe the skin |
| Shortening or rewording the form | Braden and Maklebust wrote that "even minor alterations" may affect accuracy |

That last point is also why this page has a total reader and not a scoring form.

## Practice: read three charts

These charts are invented for practice. The six numbers follow the order of the table above.

| Chart | Six lines | Total | How to read it |
|---|---|---|---|
| A | 4, 3, 2, 3, 3, 2 | 17 | At risk, mild band. Activity and friction are the low lines |
| B | 4, 1, 4, 4, 4, 3 | 20 | Above the cut-off, but moisture is at its lowest level. Report the 1 |
| C | 2, 2, 1, 1, 2, 1 | 9 | Severe band. A 9 belongs here, whatever a "below 9" copy says |

Chart B is the trap, because the total and the patient disagree. An NCLEX review book gives you more practice questions on skin and safety:

{{product:nclex-book}}

When you practice on real charts in a clinical placement, remember that a score with a name on it is [protected health information](/study-guides/health-medicine/protected-health-information). Leave names, room numbers and dates out of your notes.

## Can you copy the form or use an online calculator?

Not freely. Health Sense Ai says it owns the copyright of both the Braden Scale and the Braden Scale II, and that permission for the Braden Scale II comes only through a license agreement. The copy hosted by Indiana carries a similar notice: publications and profit-making uses need additional permission. If your hospital uses the scale, ask whether its license covers the version in your electronic record.

An online calculator also cannot see the patient. Use one to check your adding, never as the record. For a patient's actual risk and care plan, follow your facility's form and the nurse in charge.

Next in our [anatomy and nursing guides](/study-guides/anatomy-nursing): the [Morse Fall Scale](/study-guides/anatomy-nursing/morse-fall-scale), a fall-risk score that runs in the opposite direction, and the [rule of nines](/study-guides/first-aid-cpr/rule-of-nines) for estimating how much skin a burn covers.

{{figure:infographic}}

## Sources

- [Braden Scale, official website: ownership and licensing](https://www.bradenscale.com/)
- [Braden Scale II FAQs: cut-off of 18, timing by setting, history, children](https://www.bradenscale.com/faqs-braden-scale-ii)
- [Braden Scale form with risk bands, copyright 1988, Indiana Department of Health (PDF)](https://secure.in.gov/health/files/Braden_Scale.pdf)
- [Bergstrom, Braden, Laguzza and Holman, The Braden Scale for Predicting Pressure Sore Risk, Nursing Research, 1987](https://pubmed.ncbi.nlm.nih.gov/3299278/)
- [Bergstrom and others, Predicting pressure ulcer risk: a multisite study, Nursing Research, 1998](https://pubmed.ncbi.nlm.nih.gov/9766454/)
- [Braden and Maklebust, Preventing Pressure Ulcers with the Braden Scale, reprinted by the American Journal of Nursing, 2024](https://pubmed.ncbi.nlm.nih.gov/38126832/)
- [Use of the Braden Scale in a community hospital: total score and subscale scores, 2014](https://pubmed.ncbi.nlm.nih.gov/25377103/)
- [CMS State Operations Manual, Appendix PP, tag F686 (revision of August 8, 2024, PDF)](https://www.cms.gov/medicare/provider-enrollment-and-certification/guidanceforlawsandregulations/downloads/appendix-pp-state-operations-manual.pdf)
- [CMS, MDS 3.0 RAI Manual v1.20.11, October 2026, Section M (PDF)](https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf)
- [OpenRN, Nursing Fundamentals, chapter 10.5 Braden Scale](https://wtcs.pressbooks.pub/nursingfundamentals/chapter/10-5-braden-scale/)
- [Pressure injuries in clinical settings of Tabriz, Nursing Open, 2021, Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC7877138/)
- [A comparison of the Braden Q and the Braden QD scale, Respiratory Care, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC9994368/)
- [AHRQ, Preventing Pressure Ulcers in Hospitals, Section 7 tools](https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureulcer/tool/pu7b.html)

Last checked: January 1, 2027.
