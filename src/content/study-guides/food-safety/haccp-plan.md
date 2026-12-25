---
title: "HACCP Plan: Meaning, Seven Principles and a Worked Example"
slug: "haccp-plan"
subject: "food-safety"
volume: 3600
answer: "A HACCP plan is a written document that names the hazards in a food process, the steps that control them, and the limits each step must meet. HACCP stands for Hazard Analysis and Critical Control Point. The plan follows seven principles: hazard analysis, critical control points, critical limits, monitoring, corrective actions, verification and records. Juice, seafood, meat and poultry processors need one; restaurants do only for special processes."
updated: "2027-01-20"
publishAt: "2027-01-20T12:59:00.000Z"
metaTitle: "HACCP Plan: Meaning, 7 Principles and a Worked Example"
metaDescription: "A HACCP plan is a written plan that controls food hazards at critical points. See the seven principles, who needs one by law and a fill-in plan builder."
products: ["fridge-thermometer", "cube-timer", "highlighters", "index-cards"]
figures:
  diagram: {alt: "The seven HACCP principles in order: hazard analysis, critical control points, critical limits, monitoring, corrective actions, verification and records. Beside them, a worked example for chicken soup with five control points: cook to 165°F, hot hold at 135°F or above, cool from 135°F to 70°F in 2 hours and to 41°F by 6 hours in total, cold hold at 41°F or below for 7 days at most, and reheat to 165°F for 15 seconds within 2 hours, each with an action if the limit is missed", caption: "The seven principles and an example plan for chicken soup. Limits: FDA Food Code 2026. Principles: FDA HACCP guidelines. The actions are our example.", width: 1600, height: 900}
  infographic: {alt: "HACCP infographic: a table of who must write a HACCP plan, covering juice, seafood, meat and poultry processors, other food factories and restaurants; five restaurant jobs that trigger a plan, such as curing, vacuum packing and sprouting; record retention times of one year, two years or six months; and a note that the 2026 Food Code adds a written food safety management system", caption: "Who needs a plan, which restaurant jobs trigger one and how long records are kept. From 21 CFR 120 and 123, 9 CFR 417 and the FDA Food Code 2026.", width: 1200, height: 3318}
widget:
  type: "fill-builder"
  placement: "top"
  caption: "The fields follow the plan summary table in FDA's HACCP guidelines and Food Code 8-201.14(E). The critical limits come from the FDA Food Code 2026; the other options are examples we wrote."
  props: {"title": "Build one row of a HACCP plan", "prompt": "Name the food, pick a process step and fill in the rest. You get one finished row to copy. Choose the options that match your step, or your row will not make sense.", "fields": [{"id": "food", "label": "Food", "help": "Name one dish or one group of dishes made the same way.", "placeholder": "Chicken soup"}, {"id": "step", "label": "Process step (critical control point)", "help": "A step where control is essential to prevent or reduce the hazard.", "placeholder": "process step", "options": [{"label": "Receiving cold food", "text": "Receiving"}, {"label": "Cold holding", "text": "Cold holding"}, {"label": "Cooking", "text": "Cooking"}, {"label": "Hot holding", "text": "Hot holding"}, {"label": "Cooling", "text": "Cooling"}, {"label": "Reheating for hot holding", "text": "Reheating for hot holding"}]}, {"id": "hazard", "label": "Hazard", "help": "Say what could make someone sick at this step.", "placeholder": "hazard", "options": [{"label": "Bacteria survive cooking", "text": "Salmonella and other bacteria survive because the food is undercooked"}, {"label": "Bacteria grow in warm food", "text": "Bacteria grow while the food is between 41°F and 135°F"}, {"label": "Spores grow during slow cooling", "text": "Clostridium perfringens or Bacillus cereus spores survive cooking and grow during slow cooling"}, {"label": "Listeria grows in cold storage", "text": "Listeria monocytogenes grows slowly during cold storage"}, {"label": "Growth before arrival", "text": "Bacteria grew because the delivery was too warm"}]}, {"id": "control", "label": "Control measure", "help": "The action that prevents, removes or reduces the hazard.", "placeholder": "control measure", "options": [{"label": "Cook to a safe temperature", "text": "Cook every part of the food to the required internal temperature"}, {"label": "Keep it hot", "text": "Hold in preheated hot-holding equipment, covered and stirred"}, {"label": "Keep it cold", "text": "Hold in a refrigerator and date-mark the container"}, {"label": "Cool it fast", "text": "Cool in shallow pans, small portions or an ice bath, with stirring"}, {"label": "Reheat it fast", "text": "Reheat quickly on the stove or in the oven, not in the hot-holding unit"}, {"label": "Check the delivery", "text": "Accept only deliveries that arrive cold and undamaged"}]}, {"id": "limit", "label": "Critical limit", "help": "A number you can measure. Each option names its Food Code section.", "placeholder": "critical limit", "options": [{"label": "Poultry, stuffed food: 165°F", "text": "165°F, instantaneous (Food Code 3-401.11)"}, {"label": "Ground beef: 155°F for 17 seconds", "text": "155°F for 17 seconds (Food Code 3-401.11)"}, {"label": "Fish, whole cuts of beef: 145°F for 15 seconds", "text": "145°F for 15 seconds (Food Code 3-401.11)"}, {"label": "Hot holding: 135°F or above", "text": "135°F or above (Food Code 3-501.16)"}, {"label": "Cold holding: 41°F or below", "text": "41°F or below, used within 7 days (Food Code 3-501.16 and 3-501.17)"}, {"label": "Cold delivery: 41°F or below", "text": "41°F or below on arrival (Food Code 3-202.11)"}, {"label": "Cooling: two stages, 6 hours in total", "text": "135°F to 70°F within 2 hours, and to 41°F within 6 hours in total (Food Code 3-501.14)"}, {"label": "Reheating: 165°F for 15 seconds within 2 hours", "text": "165°F for 15 seconds, reached within 2 hours (Food Code 3-403.11)"}]}, {"id": "monitor", "label": "How it is monitored", "help": "What you measure and with what.", "placeholder": "monitoring method", "options": [{"label": "Probe in the thickest part", "text": "Clean probe thermometer in the thickest part of the food"}, {"label": "Probe in the center, with the time", "text": "Probe thermometer in the center of the pan, with the clock time"}, {"label": "Food temperature in the unit", "text": "Probe thermometer in the food, not only the display on the unit"}, {"label": "Temperature at the door", "text": "Thermometer between two packages as soon as the delivery arrives"}]}, {"id": "who", "label": "Who does it", "help": "A job title, not \"everyone\".", "placeholder": "job title", "options": [{"label": "Line cook", "text": "Line cook on duty"}, {"label": "Closing cook", "text": "Closing cook"}, {"label": "Receiving employee", "text": "Employee who signs for the delivery"}, {"label": "Shift supervisor", "text": "Shift supervisor"}]}, {"id": "often", "label": "How often", "help": "Often enough to act before the limit is missed.", "placeholder": "frequency", "options": [{"label": "Every batch", "text": "Every batch"}, {"label": "Every 2 hours", "text": "Every 2 hours"}, {"label": "At 2 hours and at 6 hours", "text": "At the start, at 2 hours and at 6 hours"}, {"label": "Every delivery", "text": "Every delivery"}, {"label": "Start of each shift and every 4 hours", "text": "At the start of each shift and every 4 hours"}]}, {"id": "action", "label": "Corrective action", "help": "What happens to the food when the limit is missed.", "placeholder": "corrective action", "options": [{"label": "Keep cooking", "text": "Keep cooking until the limit is met, then check again"}, {"label": "Discard if cooling is too slow", "text": "Discard if above 70°F after 2 hours or above 41°F after 6 hours. Before those times, reheat to 165°F for 15 seconds and restart with a faster method"}, {"label": "Discard if the time is unknown", "text": "Discard the food if nobody knows how long it was out of temperature, and repair the unit"}, {"label": "Reject the delivery", "text": "Reject the delivery and write down why"}, {"label": "Heat faster", "text": "Move to faster equipment, and discard if 165°F is not reached within 2 hours"}]}, {"id": "verify", "label": "Verification", "help": "A second check that the plan is being followed.", "placeholder": "verification", "options": [{"label": "Manager reviews the log daily", "text": "Person in charge reviews and initials the log every day"}, {"label": "Watch one check a week", "text": "Person in charge watches one check a week and compares it with the log"}, {"label": "Thermometer accuracy check", "text": "Person in charge checks thermometer accuracy in ice water every week"}]}, {"id": "record", "label": "Record", "help": "The form that proves it was done.", "placeholder": "record", "options": [{"label": "Cooking log", "text": "Cooking temperature log"}, {"label": "Cooling log", "text": "Cooling log with times and temperatures"}, {"label": "Holding log", "text": "Hot and cold holding log"}, {"label": "Receiving log", "text": "Receiving log with the invoice"}, {"label": "Reheating log", "text": "Reheating log with start and finish times"}]}], "output": ["Food: {food}", "Critical control point: {step}", "Hazard: {hazard}", "Control measure: {control}", "Critical limit: {limit}", "Monitoring (what and how): {monitor}", "Who: {who}", "How often: {often}", "Corrective action: {action}", "Verification: {verify}", "Record: {record}"], "resultLabel": "Your HACCP plan row", "warning": "This is a study and drafting aid. A plan required by law must match your own process and be approved by your regulatory authority where the rules say so.", "footnote": "Limits: FDA Food Code 2026. The cooling action follows Annex 5. Your state or county may use an earlier edition."}
faq:
  - q: "What does HACCP mean?"
    a: "HACCP stands for Hazard Analysis and Critical Control Point. FDA describes it as a systematic approach to identifying, evaluating and controlling food safety hazards. In plain words: work out what could make people sick, find the steps where you can stop it, set a measurable limit for each step and keep proof that you met it."
  - q: "What are the 7 principles of HACCP in order?"
    a: "Conduct a hazard analysis, determine the critical control points, establish critical limits, establish monitoring procedures, establish corrective actions, establish verification procedures, and establish record-keeping and documentation. The order matters, because each step uses the result of the one before. You cannot set a limit until you know which step controls which hazard."
  - q: "Does every restaurant need a HACCP plan?"
    a: "No. The Food Code says HACCP at retail is generally voluntary. A plan is required for certain processes, such as curing, smoking food to preserve it, sprouting beans and most reduced oxygen packaging. Your state or county decides which Food Code edition applies and may add its own rules, so ask the health department before you start a special process."
  - q: "What is a critical control point?"
    a: "It is a step where control can be applied and is essential to prevent a food safety hazard, remove it or reduce it to an acceptable level. Cooking chicken is one, because no later step kills the germs. Washing hands matters just as much, but it is normally a standard procedure that supports the plan, not a control point in it."
  - q: "What is the difference between a critical limit and a target?"
    a: "The critical limit is the edge of safety, such as 165°F for chicken. If you miss it, a corrective action must follow. A target is stricter and gives you room, such as cooking to 170°F so that a slightly uneven piece still passes. Only the critical limit belongs in the critical limit column of the plan."
  - q: "How often must a HACCP plan be reviewed?"
    a: "Meat and poultry plants and seafood processors must reassess the plan at least once a year and whenever a change could affect the hazards. Juice processors must validate theirs at least once a year. For a restaurant, review it when a recipe, supplier, piece of equipment or Food Code edition changes, and follow any schedule in your approval."
---
## What is a HACCP plan?

**A HACCP plan is a written plan that lists the food safety hazards in a process, the steps that control them, and the limits, checks and records for each step.** HACCP stands for Hazard Analysis and Critical Control Point. The idea is to prevent a problem at the step where it can be stopped, not to find it by testing the finished food.

A critical control point (CCP) is a step where control is essential to prevent a hazard, remove it or bring it down to an acceptable level. A critical limit is the number that separates safe from unsafe at that step. The plan rests on everyday habits such as handwashing, cleaning and [preventing cross-contamination](/study-guides/food-safety/cross-contamination), which the Food Code calls prerequisite programs. If those fail, the plan cannot make up for it.

## What are the seven principles of HACCP?

They are hazard analysis, critical control points, critical limits, monitoring, corrective actions, verification and record-keeping, in that order. A national advisory committee on food microbiology set them out, and FDA publishes the current text, adopted in 1997. The Food Code uses the same seven.

{{figure:diagram}}

| Principle | Question it answers | What you write down |
|---|---|---|
| 1. Hazard analysis | What could make someone sick, and how likely is it? | A list of hazards for each step |
| 2. Critical control points | Which steps are essential to control them? | The CCPs, marked on a flow diagram |
| 3. Critical limits | What number must be met? | A temperature, time or pH |
| 4. Monitoring | Who checks, how and how often? | The method, job title and frequency |
| 5. Corrective actions | What happens when the limit is missed? | What to do with the food and the cause |
| 6. Verification | Is the plan being followed, and does it work? | Log reviews, thermometer checks |
| 7. Records | Can you prove it? | Logs, forms and the plan itself |

Five preparation tasks come first, which is why some courses teach 12 steps: put a team together, describe the food and how it is distributed, describe who will eat it, draw a flow diagram, and check that diagram against the real kitchen.

For a test, highlight the verb in each principle. Many wrong options swap monitoring (checking the food now) with verification (checking that the system works).

{{product:highlighters}}

## Who needs a written HACCP plan by law?

Processors of juice, seafood, meat and poultry need one whenever their hazard analysis finds a hazard that is reasonably likely to occur. Most other food factories need a different document, a food safety plan. Restaurants and stores follow their state or local food code.

| Business | What is required | Rule | How long records are kept |
|---|---|---|---|
| Juice processor | Written plan with a 5-log reduction in germs | 21 CFR 120.8, 120.24 | 1 year refrigerated; 2 years or shelf life if frozen or shelf-stable |
| Fish and seafood processor | Written plan for each location and type of product | 21 CFR 123.6 | 1 year refrigerated; 2 years frozen or shelf-stable |
| Meat or poultry plant | Written plan for each product | 9 CFR 417.2 | 1 year refrigerated; 2 years frozen or shelf-stable |
| Other food facilities | Food safety plan with preventive controls | 21 CFR 117.126 | At least 2 years |
| Restaurant, deli, grocery store | Plan only for listed processes | Food Code 8-201.13 | At least 6 months for cook-chill and sous vide |

The federal juice and seafood rules do not cover retail establishments. A store that packages its own juice falls under the Food Code instead: it either treats the juice under a HACCP plan or puts a warning label on it.

**HACCP and FSMA.** The FDA Food Safety Modernization Act (FSMA) rule in 21 CFR 117 asks for preventive controls, a wider set than CCPs. It adds controls for allergens, sanitation and suppliers, while keeping critical control points where a facility has them.

## When does a restaurant need a HACCP plan?

When it uses a process the Food Code treats as higher risk. Section 8-201.13 requires the plan before the activity starts. Plans tied to a variance, which is written permission to depart from the code, go to the regulatory authority for approval. The usual triggers in the 2026 edition are:

- Curing food, or smoking it to preserve it (smoking only for flavor does not count)
- Adding vinegar or another ingredient so that food no longer needs temperature control, such as acidified sushi rice
- Vacuum packing, cook-chill or sous vide packaging of [TCS food](/study-guides/food-safety/what-is-tcs-food)
- Sprouting seeds or beans
- Running a tank of live shellfish that people will eat

There is one short exception. No plan is needed for reduced oxygen packaging if the package is labeled with the time and date, held at 41°F or below, and the food is taken out of it within 48 hours.

The 2026 Food Code also adds something new. Under 8-201.15, food establishments will need a written food safety management system within four years after their regulatory authority adopts that edition, though low-risk operations may be exempted. It covers procedures, training and monitoring records. It is not the same as a HACCP plan. Either way, the [person in charge](/study-guides/food-safety/a-person-in-charge-pic-must-be-an) has to make sure it is used on every shift.

## What does a HACCP plan look like for one dish?

It is one row for each critical control point. This example is chicken soup that is cooked today, cooled overnight and reheated for lunch. The Food Code calls that complex preparation, because the food passes through the danger zone more than once. The limits come from the 2026 Food Code; the checks and actions are our example.

| CCP | Hazard | Critical limit | Check | If the limit is missed |
|---|---|---|---|---|
| Cook | Salmonella survives | 165°F | Probe in the thickest chicken piece, every batch | Keep cooking |
| Hot hold | Bacteria grow | 135°F or above | Probe in the soup every 2 hours | Discard if the time below 135°F is unknown |
| Cool | Surviving spores grow | 135°F to 70°F in 2 hours, 41°F within 6 hours in total | Time and temperature at the start, 2 hours and 6 hours | Discard |
| Cold hold | Listeria grows | 41°F or below, 7 days at most | Food temperature each shift, date mark | Discard if the time above 41°F is unknown |
| Reheat | Growth during storage | 165°F for 15 seconds, within 2 hours | Probe and clock, every batch | Heat faster; discard after 2 hours |

Cooling is the row that fails most easily, because a deep pot stays warm in the middle for hours. If you catch it early, Annex 5 gives a way out: before the time limit passes, the food can be reheated to 165°F for 15 seconds and cooled again with a faster method. The same logic explains [the first step in cooling a large roast](/study-guides/food-safety/the-first-step-in-cooling-a-large-roast). A timer set for the two-hour check stops it from being forgotten during service.

{{product:cube-timer}}

Every row depends on a thermometer that reads correctly, so the plan should say how it is checked. [Calibrating it in ice water](/study-guides/food-safety/what-is-one-effective-way-to-calibrate-a-thermometer) is the usual method. For the cold-holding row, a thermometer inside the unit warns you between food checks, but the limit applies to the food.

{{product:fridge-thermometer}}

A different kitchen may choose different CCPs for the same soup. FDA's guidelines say so directly: layout, equipment and ingredients change the hazards. That is why a copied plan is only a starting point. The other [food safety guides](/study-guides/food-safety) explain the temperatures one at a time.

{{figure:infographic}}

## Sources

- [FDA, HACCP Principles & Application Guidelines, adopted August 14, 1997](https://www.fda.gov/food/hazard-analysis-critical-control-point-haccp/haccp-principles-application-guidelines)
- [FDA Food Code 2026](https://www.fda.gov/food/fda-food-code/food-code-2026), sections 3-202.11, 3-401.11, 3-403.11, 3-404.11, 3-501.14 to 3-501.17, 3-502.11, 3-502.12, 4-204.110 and 8-201.13 to 8-201.15, with Annexes 4 and 5
- [21 CFR Part 120, HACCP systems for juice (eCFR)](https://www.ecfr.gov/current/title-21/part-120)
- [21 CFR Part 123, Fish and fishery products (eCFR)](https://www.ecfr.gov/current/title-21/part-123)
- [9 CFR Part 417, HACCP systems for meat and poultry (eCFR)](https://www.ecfr.gov/current/title-9/part-417)
- [21 CFR Part 117, preventive controls for human food (eCFR)](https://www.ecfr.gov/current/title-21/part-117)

Last checked: December 25, 2026.
