---
title: "Rule of Nines: Burn Percentages for Adults, Children and Infants"
slug: "rule-of-nines"
subject: "first-aid-cpr"
volume: 33100
publishAt: "2027-02-15T20:39:00.000Z"
updated: "2027-02-15"
answer: "The rule of nines estimates how much of the body is burned. In an adult, the head and neck count as 9%, each arm 9%, the front of the trunk 18%, the back 18%, each leg 18% and the groin 1%. In an infant, the head is 18% and each leg 14%. Superficial (first-degree) burns are not counted."
metaTitle: "Rule of Nines for Burns: Adult, Child and Infant Chart"
metaDescription: "Adult: head 9%, each arm 9%, front 18%, back 18%, each leg 18%, groin 1%. Infant: head 18%, each leg 14%. Add up a burn with the free TBSA calculator."
products: ["first-aid-kit", "tourniquet", "cpr-face-shield", "bls-manual"]
figures:
  diagram: {alt: "Simple body maps with rule of nines percentages. Adult front: head 4.5, chest 9, abdomen 9, each arm 4.5, groin 1, each leg 9. Adult back: head 4.5, back 9 and 9, each arm 4.5, each leg 9. Infant front and back: head 9, trunk 18, each arm 4.5, each leg 7. Side notes say that superficial burns are not counted and that the patient's palm with fingers is about 1 percent", caption: "One side at a time: add the front and the back for the whole body part. Sources: American Burn Association; Eplasty, 2023.", width: 1600, height: 900}
  infographic: {alt: "Rule of nines infographic: how the head share falls from 18 percent at age 1 to 10 percent at age 9 while each leg grows from 14 to 18 percent, four steps to work out burn size, what counts and what does not, the palm method, and the size at which the American Burn Association asks for an immediate consultation", caption: "How the percentages move with age, and how to add up a burn. Sources: American Burn Association, Eplasty 2023, AAFP.", width: 1200, height: 3636}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "Burn size calculator (rule of nines)", "prompt": "Pick the chart, then say which parts are blistered, white, leathery or charred. Leave out skin that is only red and dry.", "inputs": [{"id": "chart", "label": "Chart", "options": [{"label": "Age 10 or older (adult chart)", "value": "A"}, {"label": "Child, 2 to 9 years", "value": "C"}, {"label": "Infant or 1-year-old", "value": "I"}], "default": "A"}, {"id": "age", "label": "Age in years", "whole": true, "min": 2, "max": 9, "showIf": "chart == \"C\""}, {"id": "head", "label": "Head and neck", "options": [{"label": "Not burned", "value": 0}, {"label": "Front or back", "value": 0.5}, {"label": "Front and back", "value": 1}], "default": 0}, {"id": "front", "label": "Front of the trunk (chest and abdomen)", "options": [{"label": "Not burned", "value": 0}, {"label": "Upper or lower half", "value": 0.5}, {"label": "All of it", "value": 1}], "default": 0}, {"id": "back", "label": "Back of the trunk (with buttocks)", "options": [{"label": "Not burned", "value": 0}, {"label": "Upper or lower half", "value": 0.5}, {"label": "All of it", "value": 1}], "default": 0}, {"id": "rarm", "label": "Right arm and hand", "options": [{"label": "Not burned", "value": 0}, {"label": "Front or back", "value": 0.5}, {"label": "Front and back", "value": 1}], "default": 0}, {"id": "larm", "label": "Left arm and hand", "options": [{"label": "Not burned", "value": 0}, {"label": "Front or back", "value": 0.5}, {"label": "Front and back", "value": 1}], "default": 0}, {"id": "rleg", "label": "Right leg and foot", "options": [{"label": "Not burned", "value": 0}, {"label": "Front or back", "value": 0.5}, {"label": "Front and back", "value": 1}], "default": 0}, {"id": "lleg", "label": "Left leg and foot", "options": [{"label": "Not burned", "value": 0}, {"label": "Front or back", "value": 0.5}, {"label": "Front and back", "value": 1}], "default": 0}, {"id": "groin", "label": "Groin", "options": [{"label": "Not burned", "value": 0}, {"label": "Burned", "value": 1}], "default": 0, "showIf": "chart == \"A\""}, {"id": "palms", "label": "Extra spots, counted in the patient's own palms", "help": "Palm with fingers together. Only for spots on parts you left at \"Not burned\".", "min": 0, "max": 20, "emptyAs": 0, "placeholder": "0"}], "checks": [{"when": "head + front + back + rarm + larm + rleg + lleg == 7 and palms > 0", "text": "Every part is already ticked in full, so there is no skin left for extra spots."}], "results": [{"id": "headp", "label": "Head and neck on this chart", "formula": "if(chart == \"A\", 9, if(chart == \"I\", 18, 19 - age))", "decimals": 1, "unit": "%"}, {"id": "legp", "label": "Each leg on this chart", "formula": "if(chart == \"A\", 18, if(chart == \"I\", 14, 13.5 + 0.5 * age))", "decimals": 1, "unit": "%"}, {"id": "tbsa", "label": "Estimated burn size (TBSA)", "formula": "min(100, head * headp + (front + back) * 18 + (rarm + larm) * 9 + (rleg + lleg) * legp + if(chart == \"A\", groin, 0) + palms)", "decimals": 1, "unit": "%", "bands": [{"when": "value == 0", "badge": "Nothing counted yet", "tone": "maybe", "text": "Pick the burned parts. If the skin is only red and dry, 0% is the right answer: superficial burns are left out."}, {"when": "value < 10", "badge": "Below 10%", "tone": "maybe", "text": "Size is not the only test. Full-thickness burns, and deep burns of the face, hands, feet, groin or a joint, need a burn center's advice at any size. The American Burn Association adds that every burn in a child of 14 or younger may benefit from a referral."}, {"when": "value < 20", "badge": "10% or more", "tone": "no", "text": "From 10% partial thickness, the American Burn Association asks clinicians for an immediate consultation with a burn center. In real life this is a 911 call."}, {"badge": "20% or more", "tone": "no", "text": "A large burn. The military burn guideline says patients at this size usually need fluid resuscitation for 24 to 48 hours. In real life this is a 911 call."}]}], "url": "https://ameriburn.org/burnreferral", "urlLabel": "American Burn Association: rule of nines and referral guidelines", "footnote": "Training aid, not a diagnosis. Trained staff estimate the size on the patient and record it on their own form."}
  caption: "Adult and infant values from the American Burn Association; the yearly change for ages 2 to 9 from a 2023 review in Eplasty. Upper and lower halves of a child's trunk are plain arithmetic (half of 18)."
faq:
  - q: "Do you count first-degree burns in the rule of nines?"
    a: "No. The American Burn Association lists superficial burns, such as a sunburn, as not counted in total body surface area. Only partial-thickness and full-thickness burns go into the sum. On a test question, look for the words red, dry and no blisters. That part of the body adds zero."
  - q: "What is the rule of nines for a 5-year-old?"
    a: "Head and neck 14%, each leg 16%, each arm 9%, front of the trunk 18% and back 18%. Start from the infant chart and take 1% off the head for each year over age 1, which is four years here. Add half a percent to each leg for the same four years."
  - q: "Is one arm 9% or 4.5%?"
    a: "A whole adult arm with the hand is 9%. The front alone is 4.5%, and so is the back alone. Both arms burned on the front only also make 9%. For legs, one side of one leg is 9% and the whole leg is 18%. Read the question twice for the word \"front\" or \"anterior.\""
  - q: "How big is 1% of the body?"
    a: "About the size of the patient's own palm with the fingers held together. The palm without the fingers is only about 0.5%, according to a 2020 review in American Family Physician. Use the patient's hand, not yours. A child's hand is small, but so is the child's skin area."
  - q: "What is TBSA?"
    a: "Total body surface area, the skin of the whole body taken as 100%. Burn size is written as a percentage of it, for example \"18% TBSA.\" It says how much skin is burned, not how deep the burn goes. Depth has to be judged separately, and it decides which skin you count."
  - q: "How accurate is the rule of nines?"
    a: "It is a rough first estimate. The American Burn Association calls it most accurate for adults and advises an adjusted chart, such as Lund and Browder, for children. A 2023 review adds that the rule gives the trunk about 5% that belongs to the legs. Hospitals recalculate after the wounds are cleaned."
  - q: "Do paramedics and military medics use it?"
    a: "Yes. The 2025 Ranger Medic Handbook tells medics to estimate burn size to the nearest 10% with the rule of nines. The Joint Trauma System burn guideline uses it for the first estimate and the Lund-Browder chart once the wounds have been cleaned."
---
## What are the rule of nines percentages?

**In an adult: head and neck 9%, each arm 9%, front of the trunk 18%, back of the trunk 18%, each leg 18%, groin 1%.** Together that is 100% of the skin, the total body surface area or TBSA. You add up the parts that are burned and get the size of the burn as a percentage.

Every part has a front and a back, and one side is half. The front of an adult leg is 9%. The front of an arm is 4.5%. The rule counts skin only. How deep the burn goes is a separate question, and it decides what you may count.

| Body part | Adult | Infant or 1-year-old | Front only (adult / infant) |
|---|---|---|---|
| Head and neck | 9% | 18% | 4.5% / 9% |
| Each arm with hand | 9% | 9% | 4.5% / 4.5% |
| Front of the trunk | 18% | 18% | 18% / 18% |
| Back of the trunk with buttocks | 18% | 18% | none |
| Each leg with foot | 18% | 14% | 9% / 7% |
| Groin | 1% | counted with the trunk | 1% / none |
| **Whole body** | **100%** | **100%** | |

The adult and infant figures are those of the American Burn Association (ABA). The Ohio State burn card for EMS prints the same ones. A few local charts, such as the Miami-Dade EMS appendix, also give an infant 1% for the groin. That makes 101%, so leave it out when you add up.

## Which burns do you count?

Count partial-thickness and full-thickness burns: skin with blisters, or skin that is white, leathery or charred. Leave out superficial burns, the red, dry kind you know from a sunburn. This is the step that most often spoils a practice answer.

{{figure:diagram}}

- **Superficial (first degree):** dry, red, no blisters. Not counted.
- **Partial thickness (second degree):** moist, blistered, very painful. Counted.
- **Full thickness (third degree):** dry and leathery, white, brown or black, little or no feeling. Counted.

So an adult with a red, dry face and blisters over the whole front of one leg has a 9% burn, not 13.5%.

## How do the percentages change for a child?

A small child has a big head and short legs. The infant chart gives the head 18% and each leg 14%. For each year over age 1, take 1% off the head and add 0.5% to each leg. Arms and trunk stay the same. By age 10 the numbers have nearly reached the adult ones, and the Ohio State card tells EMS crews to switch to the adult chart.

| Age | Head and neck | Each leg |
|---|---|---|
| Under 1, and 1 year | 18% | 14% |
| 3 years | 16% | 15% |
| 5 years | 14% | 16% |
| 7 years | 12% | 17% |
| 9 years | 10% | 18% |
| 10 and older (adult chart) | 9% | 18% |

### Why does my course show other numbers for children?

Because two child charts are in use. The one above is the quick version. The other follows the Lund and Browder chart more closely. The Minnesota Department of Health prints it, with credit to the ABA, and uses the adult chart only from about 14 years. Both add up to 100%, so never mix a head from one with legs from the other.

| Part | Quick chart, infant | Minnesota, under 1 | Minnesota, 1 to 4 | Minnesota, 5 to 9 | Minnesota, 10 to 14 |
|---|---|---|---|---|---|
| Head and neck | 18% | 21% | 19% | 15% | 13% |
| Each arm | 9% | 10% | 9.5% | 9.5% | 9.5% |
| Whole trunk | 36% | 31% | 32% | 32% | 32% |
| Groin | in the trunk | 1% | in the trunk | in the trunk | in the trunk |
| Each leg | 14% | 13.5% | 15% | 17% | 18% |

For an exam, use the chart in your own textbook. The calculator on this page uses the quick one.

## How do you work out the size of a burn?

Go part by part, take half when only one side is burned, and add up. These are made-up practice cases. Try each one first, then check it in the calculator.

| Case | Working | Answer |
|---|---|---|
| Adult, blisters on the whole front of the trunk and all around the right arm | 18 + 9 | **27%** |
| Adult, blisters on the front of both legs, red dry skin on the face | 9 + 9 + 0 | **18%** |
| Adult, front of the left arm, plus spots the size of three of the patient's palms on the back | 4.5 + 3 | **7.5%** |
| Infant, 8 months, back of the head and the whole back | 9 + 18 | **27%** |
| Child, 4 years, the whole left leg | 14 + (3 x 0.5) | **15.5%** |

Medics in the field do not chase decimals. Tactical Combat Casualty Care asks for the nearest 10%, so 27% becomes 30%.

## When do you use the palm instead?

For small or scattered burns, when no single part is burned as a whole. The patient's palm with the fingers together is about 1% of the skin. The ABA suggests the method for burns under 15 to 20%.

The word "palm" causes mistakes. Without the fingers it is only about 0.5%. Some local EMS protocols still say that the palm alone is 1%, so check which hand your course means.

## What does the number decide?

Mostly who needs a burn center, and how fast. The ABA asks clinicians for an immediate consultation when partial-thickness burns reach 10% TBSA. Size is only one trigger. Full-thickness burns, deep burns on the face, hands, feet, groin or a joint, chemical burns, high-voltage injuries and suspected smoke inhalation count at any size.

A first aider does not need the exact figure. [Check that the scene is safe](/study-guides/first-aid-cpr/all-of-the-following-are-components-of-scene-size-up-except), stop the burning and call 911 for a large or deep burn. Tell the dispatcher which parts are burned: "both legs, front, blisters" is more useful than a percentage you are unsure of. The [steps for any injury](/study-guides/first-aid-cpr/what-are-the-steps-you-should-follow-for-any-injury-or-environmental) stay the same, and [Good Samaritan laws](/study-guides/first-aid-cpr/good-samaritan-law) protect ordinary help given in good faith.

For a small burn that you have cooled, a loose, clean, non-stick cover is the next step, so it helps to know where the gauze is before you need it.

{{product:first-aid-kit}}

More [first aid and CPR guides](/study-guides/first-aid-cpr) cover the skills you may need before the ambulance arrives.

{{figure:infographic}}

## Sources

- [American Burn Association, Guidelines for Burn Patient Referral, with rule of nines and palmar method](https://ameriburn.org/burnreferral)
- [American Burn Association, one-page referral guideline with adult and infant figures (PDF)](https://www.ameriburn.org/storyblok-asset/x/b7f8f5d4e8/one-page-guidelines-for-burn-patient-referral-1.pdf)
- [Eplasty (December 2023), Burn Size Estimation, with the rule of nines for children](https://pmc.ncbi.nlm.nih.gov/articles/PMC10794034/)
- [Ohio State Burn Center, A Guide to Burn Care for Referral Hospitals and EMS (PDF)](https://hrs.osu.edu/-/media/files/wexnermedical/healthcare-professionals/center-for-ems/ems-burn-card-updated.pdf)
- [Miami-Dade EMS Division, Appendix 7: Rule of Nines (PDF, 2016)](https://mdsceh.miamidade.gov/mobi/moms/appendix%2007.pdf)
- [Minnesota Department of Health, Determining Total Body Surface Area (PDF, September 2024)](https://www.health.mn.gov/communities/ep/surge/burn/tbsa.pdf)
- [HHS Radiation Emergency Medical Management, burn triage and treatment](https://remm.hhs.gov/burns.htm)
- [American Family Physician (2020), Outpatient Burn Care](https://www.aafp.org/pubs/afp/issues/2020/0415/p463.html)
- [2025 Ranger Medic Handbook, burn treatment page](https://www.jsomonline.com/Flipbook/RMHB/files/basic-html/page67.html)
- [Joint Trauma System, Burn Care guideline of June 10, 2025 (PDF)](https://jts.health.mil/assets/docs/cpgs/Burn_Care_CPG_10_June_2025_ID12_v1.3.pdf) and its [burn worksheet](https://jts.health.mil/assets/docs/forms/JTS_Burn_Resuscitation_Worksheet.pdf), read in excerpts, next to a [web copy of the earlier edition](https://tccc.org.ua/en/guide/burn-care-cpg)

Study material, not medical advice.

Last checked: January 1, 2027.
