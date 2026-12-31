---
title: "Fume Hood: What It Does, How to Use It and How to Read the Airflow"
slug: "fume-hood"
subject: "osha-safety"
volume: 12100
publishAt: "2027-02-18T20:19:00.000Z"
updated: "2027-02-18"
answer: "A fume hood is a ventilated lab enclosure that pulls air past you, across your work and out through a duct, so you do not breathe the vapor. Check the airflow monitor, keep the sash at or below the arrow and work at least 6 inches inside. Most labs look for 80 to 120 feet per minute at the opening. OSHA sets no number."
metaTitle: "Fume Hood: How It Works, Safe Use and Face Velocity"
metaDescription: "A fume hood pulls vapor away from your face and out of the lab. See how to use it, what 80 to 120 fpm means, and check your own hood's airflow."
products: ["safety-glasses", "lab-notebook", "first-aid-kit", "index-cards"]
figures:
  diagram: {alt: "Side view of a person working at a fume hood with seven numbered parts: the sash, kept at or below the arrow and lower than the face; the airflow monitor; a line six inches behind the sash; the airfoil at the front edge; baffles and slots at the back with equipment raised two inches; the exhaust duct; and a cross draft behind the person that can pull vapor back out", caption: "Air enters at the front, crosses the work and leaves behind the baffles. Sources: OSHA QuickFacts 3407, 29 CFR 1910.1450, Cal/OSHA 5154.1, Weill Cornell EHS (July 2026). Drawing by StudyDex, not to scale.", width: 1600, height: 900}
  infographic: {alt: "Fume hood infographic: work at least 6 inches behind the sash; four checks before opening a bottle; how Weill Cornell grades a hood, from fail under 80 feet per minute, pass from 80 to 150, restricted from 151 to 180 and fail above 180; the right enclosure for germs, hot perchloric acid, extremely toxic material and clean samples; three steps when the alarm sounds; and why evaporating waste in a hood is not disposal", caption: "Checks, airflow grades, the wrong jobs for a hood and what to do when the alarm sounds. Sources: OSHA, Cal/OSHA, CDC BMBL and four university safety offices.", width: 1200, height: 3744}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from Cal/OSHA 8 CCR 5154.1 and the published hood limits of Weill Cornell, Penn and the University of Washington. Air speed is airflow divided by the open area."
  props: {"title": "Fume hood face velocity check", "prompt": "Measure the open part of the hood and take the airflow from the monitor or the test report. The check works out the air speed at the opening.", "inputs": [{"id": "rule", "label": "Which rule does your lab follow?", "options": [{"label": "Usual US guidance, 80 to 120 fpm", "value": "U"}, {"label": "California, Cal/OSHA 5154.1", "value": "C"}, {"label": "Low-flow hood with its own design value", "value": "L"}], "help": "Your chemical hygiene plan says. Unsure? Take the first one."}, {"id": "design", "label": "Design face velocity on the hood label", "unit": "fpm", "min": 40, "max": 120, "showIf": "rule == \"L\"", "help": "For example 70."}, {"id": "wide", "label": "Width of the opening", "unit": "in", "min": 12, "max": 240, "help": "The clear opening between the side posts, not the outside of the hood."}, {"id": "high", "label": "Height of the opening", "unit": "in", "min": 1, "max": 72, "help": "From the airfoil up to the lower edge of the sash."}, {"id": "flow", "label": "Exhaust airflow", "unit": "cfm", "min": 10, "max": 12000, "help": "Cubic feet per minute, from the monitor or the certification report."}], "results": [{"id": "target", "label": "Minimum", "formula": "if(rule == \"C\", 100, if(rule == \"L\", design, 80))", "decimals": 0, "unit": "fpm", "hidden": true}, {"id": "fv", "label": "Average face velocity", "formula": "floor(flow * 144 / (wide * high) + 0.001)", "decimals": 0, "unit": "fpm", "bands": [{"when": "rule == \"L\" and value < 0.8 * design", "badge": "Stop work", "tone": "no", "text": "More than 20 percent under the design value of {design}. Close the sash, tag the hood and report it. The alarm should be sounding at this point."}, {"when": "rule == \"L\" and value <= 1.2 * design", "badge": "In range", "tone": "yes", "text": "Within 20 percent of the design value of {design}. Now check that a strip of tissue pulls inward along the whole opening."}, {"when": "rule == \"L\"", "badge": "Call EHS", "tone": "maybe", "text": "More than 20 percent above the design value of {design}. Ask EHS before you work with anything toxic."}, {"when": "rule == \"C\" and value < 100", "badge": "Stop work", "tone": "no", "text": "Cal/OSHA wants an average of at least 100 fpm, and no spot under 70, while someone works at the hood. Lower the sash or report the hood."}, {"when": "value < 80", "badge": "Stop work", "tone": "no", "text": "Under the 80 fpm where usual guidance starts. Do not open anything hazardous. Lower the sash, close it if the reading stays low, and call EHS."}, {"when": "value <= 120", "badge": "In range", "tone": "yes", "text": "A good average. It can still hide a dead spot, so check that a strip of tissue pulls inward along the whole opening."}, {"when": "value <= 180", "badge": "Call EHS", "tone": "maybe", "text": "Faster is not safer: above 120 fpm the air can turn turbulent and spill vapor. Weill Cornell restricts hoods above 150 fpm. Ask EHS before you use toxic chemicals."}, {"badge": "Stop work", "tone": "no", "text": "Weill Cornell fails a hood above 180 fpm. Check the numbers you typed, then call EHS."}]}, {"id": "need", "label": "Airflow this opening needs", "formula": "ceil(target * wide * high / 144)", "decimals": 0, "unit": "cfm", "note": "To reach {target} on average across the whole opening."}, {"id": "lower", "label": "Lower the sash to at most", "formula": "floor(flow * 144 / (wide * target), 1)", "unit": "in", "showIf": "fv < target", "note": "Works for a hood whose fan always moves the same amount of air. A hood that adjusts its own airflow has a fault if it reads low. The arrow on the hood wins when it sits lower."}], "url": "https://www.dir.ca.gov/title8/5154_1.html", "urlLabel": "Cal/OSHA, 8 CCR 5154.1, laboratory-type hood operations", "footnote": "A calculated average is not a hood test. Certification uses a calibrated meter at many points and smoke. Your EHS office decides whether a hood may be used."}
faq:
  - q: "Should you turn a fume hood off when you finish?"
    a: "Only if your lab's procedure says so. Many buildings run their hoods all day, because the hoods are part of the room ventilation. If a hood does have a switch, leave it on while anything hazardous is inside. California says the ventilation has to keep running long enough to clear the air, and chemicals must be covered whenever it is off."
  - q: "How often does a fume hood have to be tested?"
    a: "OSHA's lab standard says hoods must work properly but names no interval. California requires a test at installation, every year after that and after repairs, with a two-year option if the monitor is on a calibration program. Weill Cornell and UC San Diego test every year, the University of Washington about every 18 months. The date is on the sticker."
  - q: "Can you store chemicals in a fume hood?"
    a: "Not as a cupboard. Bottles along the back block the slots the air has to leave through, and they give a fire more to burn. OSHA's appendix sends chemicals that need ventilation to a vented cabinet. Keep only what today's procedure uses in the hood, and clear it out when you are done."
  - q: "Is a ductless fume hood as safe as a ducted one?"
    a: "It works differently. A ductless hood passes the air through a filter and returns it to the room, so protection depends on the right filter for that chemical and on changing it in time. UC San Diego does not allow them. Weill Cornell wants its safety office to review the chemicals and the filter before a lab buys one."
  - q: "Does a fume hood protect against an explosion?"
    a: "The sash is a shield against splashes and small eruptions, and that is all. It is no blast barrier. For reactions that could run away or build pressure, ask EHS about a blast shield, a smaller scale or a remote setup, and keep the sash fully closed while the reaction runs."
  - q: "Do you still need goggles and gloves at a fume hood?"
    a: "Yes. The hood deals with what is in the air, not with what splashes or drips. OSHA's appendix names safety glasses with side shields as the minimum for all lab work. It calls splash goggles the better choice for flying pieces, very hot glassware, glassware under pressure or vacuum, and compounds that could explode. Gloves have to match the chemical, which section 8 of the safety data sheet covers."
---
## What is a fume hood?

**A fume hood is a ventilated box with a sliding window that pulls room air past you, over your work and out through a duct.** You work with only your hands and arms inside. The vapor, gas or dust goes up the exhaust and stays out of the air you breathe.

OSHA's lab standard, 29 CFR 1910.1450, calls it a laboratory-type hood: closed on five sides, with a movable sash or a fixed panel on the sixth. The same standard makes your employer keep hoods working properly and spell out in the Chemical Hygiene Plan how that is checked. A kitchen range hood shares the name and little else. It catches grease and steam above a stove, and it gives no protection from chemicals.

Use the hood for anything that can hurt you through the lungs: solvents, strong acids that fume, fine toxic powders, reactions you have not run before. [Chemical exposure at work](/study-guides/osha-safety/why-must-you-be-cautious-of-chemical-exposure-in-the-workplace) often gives no warning by smell, so read the safety data sheet and [the pictograms on the label](/study-guides/osha-safety/ghs-pictograms) before you decide the bench is good enough.

## How does a fume hood work?

A fan at the end of the duct sucks air out of the hood, and room air rushes in through the opening to replace it. That inward stream is the whole protection. Nothing solid stands between you and the vapor.

{{figure:diagram}}

This is why small habits matter. A box in front of the rear slots leaves the air nowhere to go. A lab coat rushing past the hood makes its own wind. And a sash pushed up for comfort spreads the same amount of air over a bigger opening, so it moves more slowly at every point.

There are two common controls. A constant-volume hood moves the same air all day, so face velocity changes with the sash. A variable-volume hood speeds up and slows down to hold one value, often 100 fpm. The label or the monitor usually tells you which one you have.

## What is a good face velocity for a fume hood?

An average of 80 to 120 feet per minute (fpm) is the usual target, and OSHA itself sets no number. The rules differ more than most training slides admit. We put seven of them side by side.

| Who sets it | Average air speed at the opening | The detail that matters |
|---|---|---|
| OSHA, 29 CFR 1910.1450 | None | The hood must "function properly". Its non-binding appendix said "typically 60-100" until the 2013 rewrite |
| Cal/OSHA, 8 CCR 5154.1 | At least 100 fpm | No spot under 70. It may idle at 60 when nobody is there, if it speeds up by itself |
| ANSI/ASSP Z9.5-2022 | No fixed value | Enough to contain the hazard, shown by tests, with an indicator or alarm |
| University of Pennsylvania (March 2026) | 80 to 120 fpm at 18 inches | Every reading within 20 percent of the average; alarm below 80 |
| Weill Cornell Medicine (July 2026) | Pass at 80 to 150 fpm | 151 to 180 is restricted, above 180 fails |
| University of Washington (March 2025) | Designed for 100 fpm, low-flow hoods for 70 | Alarm at about 80 percent of the design value |
| University of Nevada, Reno | 80 to 120 fpm | Red arrow at 16 inches, not 18 |

Take a hood with an opening 62 inches wide and 18 inches high. That is 7.75 square feet. With 775 cubic feet of air per minute, the average speed is 100 fpm. Push the sash up to 28 inches with the same fan and it drops to 64. The hood did not break. You opened it too far.

More speed is not better either. Stephen F. Austin State University warns that above 120 fpm the air can turn turbulent and let contaminants escape.

## How do you use a fume hood safely?

Read the monitor, set the sash, work 6 inches inside, keep your head out, and close the sash when you leave. Here is the check in order, with the reason for each step.

| Step | What to look at | Why |
|---|---|---|
| 1 | "Do Not Use" sign and date of the last test | A failed hood looks like a good one |
| 2 | Monitor or gauge in its range; tissue strip pulled inward | Shows that air is moving right now |
| 3 | Sash at or below the arrow, lower than your face | The hood was tested at that height |
| 4 | Work and bottles at least 6 inches behind the sash | Capture is weakest at the front edge |
| 5 | Slots clear, large equipment raised 2 inches | Air has to pass under and behind it |
| 6 | Slow arms, doors shut, nobody hurrying past | Cross drafts pull vapor out |
| 7 | Sash closed and bottles capped at the end | Contains a leak and saves energy |

Write the hood number and the airflow reading at the top of the page before each run. If someone feels unwell later, or a result looks odd, you know what the air was doing.

{{product:lab-notebook}}

The sash stops a splash only when it is between the liquid and your face. OSHA's appendix asks for safety glasses with side shields as a minimum for all lab work. It prefers chemical splash goggles when something could fly or burst, such as glassware under pressure.

{{product:safety-glasses}}

## What do you do when the fume hood alarm goes off?

Stop, check that the sash is at or below the arrow, then close it for a moment and open it again to working height. That is the University of Washington's sequence. If the alarm is still on, close the sash, put a sign on the hood and call your safety office.

Do not mute it and carry on. If something highly toxic is inside, skip the troubleshooting: close the sash, leave and call from outside. A power cut counts as a failed hood too. Know your way out and who to call before you need it, which is what [an emergency action plan](/study-guides/osha-safety/what-is-an-emergency-action-plan) is for.

## When is a fume hood the wrong choice?

When the danger is alive, explosive in the duct, or too toxic for an open front. Four boxes in a lab look alike and protect different things.

| Enclosure | Protects | Good for | Not for |
|---|---|---|---|
| Fume hood | You and the room | Vapors, gases, chemical dust | Germs and cell cultures: the exhaust is not sterilized |
| Biological safety cabinet | You, the room and, in Class II, the sample | Infectious material | Volatile toxic chemicals, if the air returns to the room |
| Clean bench | Only the sample | Clean, harmless work | Anything hazardous: it blows air at you |
| Glove box | You, with a closed front | Material too toxic for a hood | Quick everyday work |

Heating perchloric acid needs a special hood with a water wash-down, because its salts can build up in an ordinary duct and explode. Work with blood or cultures follows [the bloodborne pathogens rules](/study-guides/osha-safety/what-are-bloodborne-pathogens) and belongs in a cabinet with a HEPA filter. And no hood is a disposal method. Leaving waste solvent to evaporate is against OSHA's advice, and Cornell warns that it breaks environmental law.

## Which lab safety rules go with it?

The hood covers one hazard. OSHA's Appendix A, written from the National Research Council's guide, lists the rest: no food, drinks or cosmetics in a chemical lab, no pipetting by mouth, no working alone, and know where the eyewash, shower and [fire extinguisher](/study-guides/osha-safety/how-to-use-a-fire-extinguisher) are before you start. The [OSHA safety study guides](/study-guides/osha-safety) take those topics one at a time.

{{figure:infographic}}

## Sources

- [29 CFR 1910.1450, Occupational exposure to hazardous chemicals in laboratories, with Appendix A (eCFR)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-Z/section-1910.1450)
- [29 CFR 1910.1450, 2012 edition, with the earlier appendix (govinfo)](https://www.govinfo.gov/content/pkg/CFR-2012-title29-vol6/xml/CFR-2012-title29-vol6-sec1910-1450.xml)
- [OSHA QuickFacts 3407, Laboratory Safety: Chemical Fume Hoods (PDF)](https://www.osha.gov/sites/default/files/publications/OSHAquickfacts-lab-safety-chemical-fume-hoods.pdf)
- [Cal/OSHA, 8 CCR 5154.1, Ventilation requirements for laboratory-type hood operations](https://www.dir.ca.gov/title8/5154_1.html)
- [AIHA Synergist, The New Laboratory Ventilation Standard (ANSI/ASSP Z9.5-2022)](https://publications.aiha.org/20220607-lab-ventilation-standard)
- [Weill Cornell Medicine EHS, Chemical Hoods (July 2026, PDF)](https://ehs.weill.cornell.edu/sites/default/files/chemhoods.pdf)
- [University of Pennsylvania EHRS, Fume hood specifications (March 9, 2026)](https://ehrs.upenn.edu/health-safety/lab-safety/lab-design-equipment/fume-hood-and-laboratory-exhaust-specifications)
- [University of Washington EH&S, Fume Hoods (March 19, 2025)](https://www.ehs.washington.edu/chemical/fume-hoods-use-inspection-and-maintenance)
- [Cornell University EHS, Chemical Fume Hoods](https://ehs.cornell.edu/node/247)
- [UC San Diego, Chemical Fume Hoods Overview (October 21, 2026)](https://blink.ucsd.edu/safety/research-lab/chemical/hoods/index.html)
- [University of Nevada, Reno, Chemical Hygiene Plan, Chapter 12](https://www.unr.edu/ehs/policies-manuals/chemical-hygiene-plan/chapter-12)
- [Stephen F. Austin State University, Chemical Fume Hoods, policy 3.5 (PDF)](https://sfasu.edu/docs/safety/chemical-fume-hoods-3.5.pdf)
- [CDC and NIH, Biosafety in Microbiological and Biomedical Laboratories, 6th edition (PDF)](https://www.cdc.gov/labs/pdf/SF__19_308133-A_BMBL6_00-BOOK-WEB-final-3.pdf)

Last checked: January 1, 2027.
