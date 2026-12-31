---
title: "Autoclave Sterilization: Temperature, Time and Which Cycle for Which Load"
slug: "autoclave-sterilization"
subject: "osha-safety"
volume: 8100
publishAt: "2027-03-07T19:37:00.000Z"
updated: "2027-03-07"
answer: "An autoclave sterilizes with steam under pressure, at 250 °F (121 °C) or 270 °F (132 °C). For wrapped instruments the CDC minimum is 30 minutes at 250 °F in a gravity autoclave, or 4 minutes at 270 °F in a prevacuum one, plus drying. The time counts from the moment the chamber reaches temperature. Biohazard waste usually needs longer: CDC names 45 to 90 minutes."
metaTitle: "Autoclave Sterilization: Temperature, Time and Cycles"
metaDescription: "Find the right autoclave cycle: 30 minutes at 250 °F or 4 at 270 °F for wrapped items, drying times, indicators, and what must never go in."
products: ["lab-notebook", "safety-glasses", "first-aid-kit", "index-cards"]
figures:
  diagram: {alt: "Temperature line of one autoclave cycle at 250 degrees Fahrenheit in five phases: air out and heat up; exposure, whose clock starts when the chamber reaches temperature and lasts 30 minutes, or 15 at 270 degrees, or 4 in a prevacuum machine; exhaust, fast for solids and slow for liquids; drying for 15 to 30 minutes; and cool down with the pressure at zero. A dashed line shows the middle of a thick pack heating later than the chamber", caption: "The exposure clock starts when the chamber is at temperature. Sources: CDC Table 7, FDA guidance Appendix C, Weill Cornell EHS (September 2026). Curve by StudyDex, not to scale.", width: 1600, height: 900}
  infographic: {alt: "Autoclave infographic: 30 minutes at 250 degrees in a gravity autoclave or 4 minutes at 270 in a prevacuum one; minimum times for instruments, textile packs and utensils; six published times for biohazard bags from 30 to 120 minutes; what a printout, tape, air-removal test and spore test each prove; items that must never go in, such as bleach, solvents, sealed bottles and radioactive material; striped tape is no proof of sterility", caption: "Cycle times, waste times, checks and forbidden items. Sources: CDC (pages reviewed in late 2026), FDA, and four university safety offices.", width: 1200, height: 3560}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from CDC Tables 7 and 8 and Appendix C of FDA's reprocessing guidance. Waste and liquid times come from CDC and the University of Illinois."
  props: {"title": "Autoclave cycle finder", "prompt": "Pick the machine, the load and the temperature. You get the published minimum, the drying time and a plan for the whole cycle.", "unitSwitch": false, "inputs": [{"id": "ster", "label": "Autoclave type", "options": [{"label": "Gravity displacement", "value": "G"}, {"label": "Prevacuum (dynamic air removal)", "value": "P"}], "help": "On the machine's plate or in its manual. Simple tabletop models are usually gravity."}, {"id": "load", "label": "Load", "options": [{"label": "Wrapped instruments", "value": "wi"}, {"label": "Textile packs", "value": "tp"}, {"label": "Wrapped utensils", "value": "wu"}, {"label": "Unwrapped metal, no hollow parts", "value": "un"}, {"label": "Unwrapped mix with rubber, plastic or hollow parts", "value": "um"}, {"label": "Biohazard waste bags", "value": "waste"}, {"label": "Liquids in bottles or flasks", "value": "liquid"}]}, {"id": "temp", "label": "Exposure temperature", "options": [{"label": "250 °F (121 °C)", "value": "250"}, {"label": "270 °F (132 °C)", "value": "270"}, {"label": "275 °F (135 °C)", "value": "275"}]}, {"id": "ifu", "label": "Exposure time in the item's own instructions", "unit": "min", "min": 1, "max": 120, "optional": true, "help": "From the manufacturer, for this same machine type and temperature."}, {"id": "heat", "label": "Time your machine takes to heat up", "unit": "min", "min": 0, "max": 90, "optional": true, "help": "From an old printout. With it you get the length of the whole cycle."}], "tables": {"expo": {"columns": ["G 250", "G 270", "G 275", "P 250", "P 270", "P 275"], "rows": ["wi 30 15 10 0 4 3", "tp 30 25 10 0 4 3", "wu 30 15 10 0 4 3", "un 0 3 3 0 3 3", "um 0 10 10 0 4 3", "waste 0 0 0 0 0 0", "liquid 0 0 0 0 0 0"]}, "drymin": {"columns": ["G 250", "G 270", "G 275", "P 250", "P 270", "P 275"], "rows": ["wi 15 15 30 0 20 16", "tp 15 15 30 0 5 3", "wu 15 15 30 0 20 16", "un 0 0 0 0 0 0", "um 0 0 0 0 0 0", "waste 0 0 0 0 0 0", "liquid 0 0 0 0 0 0"]}, "drymax": {"columns": ["G 250", "G 270", "G 275", "P 250", "P 270", "P 275"], "rows": ["wi 30 30 30 0 30 16", "tp 15 15 30 0 20 3", "wu 30 30 30 0 20 16", "un 1 1 1 0 0 0", "um 1 1 1 0 0 0", "waste 0 0 0 0 0 0", "liquid 0 0 0 0 0 0"]}}, "results": [{"id": "e", "label": "Listed", "formula": "expo(load, ster, temp)", "decimals": 0, "unit": "min", "hidden": true}, {"id": "dhi", "label": "Longest listed drying", "formula": "drymax(load, ster, temp)", "decimals": 0, "unit": "min", "hidden": true}, {"id": "none", "label": "Listed cycle", "formula": "\"None in the CDC and FDA tables\"", "showIf": "load != \"waste\" and load != \"liquid\" and e == 0", "bands": [{"badge": "Pick another", "tone": "no", "text": "The tables give no minimum for this load at this temperature in this machine. Choose another temperature, or use a cycle that the maker of the item has validated."}]}, {"id": "shown", "label": "Minimum exposure, counted once the chamber is at temperature", "formula": "e", "decimals": 0, "unit": "min", "showIf": "load != \"waste\" and load != \"liquid\" and e > 0", "bands": [{"when": "load == \"un\" or load == \"um\"", "badge": "For immediate use only", "tone": "maybe", "text": "This is the fast cycle that CDC calls flash sterilization. The item comes out unwrapped, so it cannot be stored as sterile. CDC advises against it for implants and as a way to save time."}, {"badge": "Published minimum", "tone": "yes", "text": "Heat-up, exhaust and drying are not part of this number. The sterilizer maker's cycle and the item's own instructions come first."}]}, {"id": "use", "label": "Table and instructions together", "formula": "max(e, ifu)", "decimals": 0, "unit": "min", "showIf": "load != \"waste\" and load != \"liquid\" and e > 0", "bands": [{"when": "ifu > e", "badge": "Follow the instructions", "tone": "maybe", "text": "The maker of the item asks for more than the table. Run the longer time."}, {"when": "ifu == e", "badge": "They agree", "tone": "yes", "text": "Table and maker name the same time."}, {"badge": "Check again", "tone": "no", "text": "The instructions ask for less than the table. Make sure you picked the same machine type and temperature that they were written for, and ask before you run it."}]}, {"id": "dry", "label": "Minimum drying time", "formula": "drymin(load, ster, temp)", "decimals": 0, "unit": "min", "showIf": "load != \"waste\" and load != \"liquid\" and e > 0 and dhi > 1", "bands": [{"when": "dhi > value", "badge": "Range", "tone": "maybe", "text": "The tables give {dry} to {dhi}. Heavy metal sets and thick packs need the upper end. Anything still damp gets redone."}, {"badge": "At least", "tone": "yes", "text": "A pack that is damp when you take it out counts as contaminated."}]}, {"id": "plan", "label": "Heat-up, table time and longest drying together", "formula": "heat + e + dhi", "decimals": 0, "unit": "min", "showIf": "load != \"waste\" and load != \"liquid\" and e > 0", "note": "Add the exhaust and cooling time of your machine."}, {"id": "waste", "label": "Biohazard waste", "formula": "\"45 to 90 minutes at 250 °F\"", "showIf": "load == \"waste\"", "bands": [{"badge": "Test it", "tone": "maybe", "text": "CDC says 10 pounds of lab waste need at least 45 minutes, and large loads up to 90. State rules differ. Your spore test in the middle of a full bag decides whether your time is enough."}]}, {"id": "liq", "label": "Liquids", "formula": "\"Liquid cycle with slow exhaust\"", "showIf": "load == \"liquid\"", "bands": [{"badge": "Goes by volume", "tone": "maybe", "text": "The University of Illinois runs 22 minutes for volumes under 100 mL and 40 minutes above that, at 250 °F. Loosen the caps, leave room in the bottle and never use fast exhaust."}]}], "url": "https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/steam-sterilization-cycle-times.html", "urlLabel": "CDC, Table 7: minimum cycle times for steam sterilization", "footnote": "Minimums for training and planning. For patient-care items follow the instructions of the device, the wrap and the sterilizer, which are validated together."}
faq:
  - q: "What is the difference between sterilizing and disinfecting?"
    a: "Sterilizing kills all microbes, including spores, the toughest form of some bacteria. Disinfecting kills most germs but can leave spores alive. An instrument that enters the body has to be sterile. A blood pressure cuff that touches healthy skin only needs cleaning and a low-level disinfectant."
  - q: "Does autoclave tape prove that a pack is sterile?"
    a: "No. The stripes show that the outside of the pack was hot. They say nothing about how long, or whether steam reached the middle. That is why CDC wants a chemical indicator inside the pack as well, a look at the printout, and regular spore tests. Ask for lead-free tape: Weill Cornell notes that striped tape often contains lead."
  - q: "How often does an autoclave need a spore test?"
    a: "At least once a week in patient care, says CDC, and with every load that contains an implant. Labs that treat waste follow their state and their safety office. UC San Diego and Florida International University both work with a monthly test. Test again after a repair, a move or a failed cycle before the machine goes back to work."
  - q: "Can you autoclave plastic?"
    a: "Some plastics. Polypropylene, recycling code 5, and polycarbonate handle 250 °F. Polyethylene and high-density polyethylene soften or melt. The same goes for biohazard bags: only bags marked as autoclave-rated survive a cycle. Check the maker's chart, because repeated cycles wear out even the plastics that are allowed."
  - q: "How long does an item stay sterile after the autoclave?"
    a: "Until something happens to it. Many hospitals no longer print an expiry date and use event-related shelf life: a wrapped pack stays sterile until it is torn, gets wet or loses its seal. Storage does the rest. CDC says off the floor, never under a sink, and handled as little as possible."
  - q: "Why does a load come out wet?"
    a: "Often there is too much metal in the set, which CDC names as a cause of wet packs. Packs standing too close or a drying time cut short do the same. Water carries germs through the wrap, so a wet pack is treated as contaminated. Repack it with less weight, stand pouches on edge and run the full drying time."
---
## What is an autoclave?

**An autoclave is a strong steel chamber that sterilizes things with saturated steam under pressure.** Water boils at 212 °F in an open pot, and that is not hot enough to kill spores quickly. Pressure lets the steam reach 250 or 270 °F.

CDC calls steam the most widely used and most dependable way to sterilize. It is cheap, leaves no poison behind and goes through fabric. Four things have to be right at once: steam, pressure, temperature and time. Miss one and the load is only hot.

There are two main kinds. A **gravity** autoclave lets steam in, and the steam pushes the heavier air down and out through a drain. A **prevacuum** autoclave pumps the air out first, so steam gets into packs and hollow parts almost at once. That is why the second kind needs 4 minutes where the first needs 15 to 30.

## What temperature and time does an autoclave need?

The usual temperatures are 250 °F (121 °C) and 270 °F (132 °C). The time depends on the load, the wrapping and the machine. CDC's table and FDA's guidance agree on every wrapped load, and FDA adds a third column at 275 °F.

{{figure:diagram}}

| Load | Gravity 250 °F | Gravity 270 °F | Gravity 275 °F | Prevacuum 270 °F | Prevacuum 275 °F |
|---|---|---|---|---|---|
| Wrapped instruments | 30 min, dry 15-30 | 15 min, dry 15-30 | 10 min, dry 30 | 4 min, dry 20-30 | 3 min, dry 16 |
| Textile packs | 30 min, dry 15 | 25 min, dry 15 | 10 min, dry 30 | 4 min, dry 5-20 | 3 min, dry 3 |
| Wrapped utensils | 30 min, dry 15-30 | 15 min, dry 15-30 | 10 min, dry 30 | 4 min, dry 20 | 3 min, dry 16 |
| Unwrapped metal, no hollow parts | Not listed | 3 min | 3 min | 3 min | 3 min |
| Unwrapped mix with porous or hollow items | Not listed | 10 min | 10 min | 4 min | 3 min |

These are minimums, and the clock starts when the chamber has reached temperature. A cycle that says "30 minutes" can keep the machine busy for more than an hour. The instructions that come with an instrument overrule the table, because the maker tested that item in that cycle.

The last two rows are for items needed right away, when there is no time for a wrapped cycle. CDC still uses the old name, flash sterilization. The item comes out bare and hot, goes straight to use, and cannot go on a shelf.

## Which cycle do you use for liquids, glassware and waste?

Liquids need slow exhaust, dry goods take fast exhaust with drying, and waste usually needs the longest time. If the pressure drops quickly around a hot bottle, the liquid boils over or the glass breaks.

How long for a biohazard bag? We compared seven published answers, and they run from 30 minutes to 2 hours.

| Source | Time at 250 °F (121 °C) | Condition |
|---|---|---|
| UC San Diego | At least 30 min | Monthly spore test on the log |
| Weill Cornell (September 2026) | At least 30 min | At 20 psi, longer for large or dense loads |
| CDC sterilization guideline | At least 45 min | 10 pounds of microbiological waste, gravity machine |
| Florida International University (June 2025) | 50 min | Names no temperature for waste bags |
| University of South Carolina (October 2024) | At least 60 min | Recommended |
| CDC environmental guidelines | Up to 90 min | Depends on load size and container |
| University of Illinois (November 2026) | 60 to 120 min | Depends on load size and packing |

They differ because the problem is air, not heat. Air trapped in a full bag keeps steam away from the middle. So leave the bag open or loosely tied, add a little water if the contents are dry, never pack it tight, and prove your own time with a spore test in the middle of a real load. Your state decides what counts as treated waste. [An exposure control plan](/study-guides/osha-safety/exposure-control-plan) covers who may handle the bag before that.

## What should never go in an autoclave?

Anything that burns, corrodes, explodes or gives off poison when heated, and anything sealed. The safety offices we checked name the same items again and again.

| Keep out | Why |
|---|---|
| Bleach, and waste soaked in it | Can give off toxic gas; dried bleach is a fire risk |
| Solvents and flammable liquids | Fire or explosion |
| Strong acids and bases, phenol | Damage the chamber and give off fumes |
| Sealed bottles and tubes | Pressure builds up and they burst |
| Radioactive material | Goes to the radiation safety office |
| Oils and powders | Steam cannot get into them |
| Polyethylene and unrated red bags | Melt |

Chemical waste belongs in its own container, and work with volatile chemicals belongs in [a fume hood](/study-guides/osha-safety/fume-hood), not in a steam chamber.

## How do you know the load is really sterile?

You need three kinds of proof, because each one misses something. The **printout** shows time, temperature and pressure in the chamber. **Chemical indicators** change color in the pack. **Biological indicators** hold spores of *Geobacillus stearothermophilus*, a heat-loving bacterium that dies later than nearly anything else. If those spores do not grow, the cycle did its job.

Prevacuum machines need one more: an air-removal test, also called Bowie-Dick, in an empty chamber every day before the first load.

A log ties it together. Date, cycle, load, operator, printout and test result on one line will show you which packs to pull back when a spore test fails.

{{product:lab-notebook}}

## How do you load and unload an autoclave safely?

Load loosely, wait for zero pressure, open the door a crack from the side and keep your face back. Steam, hot liquid and the shelves can all burn you.

1. Clean the items first. Steam does not get through dried blood.
2. Open hinges, take parts apart, stand pouches on edge, leave gaps.
3. Loosen every cap and fill bottles half to three quarters at most.
4. Put bottles and bags in a deep tray, never on the chamber floor.
5. Check that the drain strainer is clean and the door is latched.
6. At the end, wait for zero pressure. Open slowly and let the steam out for 30 seconds.
7. Leave liquids for 10 to 20 minutes. They can be hotter than boiling and erupt when moved.

Wear heat-resistant gloves, a lab coat, closed shoes and eye protection. Weill Cornell adds a face shield and an apron for liquids.

{{product:safety-glasses}}

Cool a steam burn under running water at once. [Degrees of burns](/study-guides/first-aid-cpr/degrees-of-burns) shows which ones need a doctor. More lab and workplace topics are in the [OSHA safety study guides](/study-guides/osha-safety).

{{figure:infographic}}

## Sources

- [CDC, Table 7: Minimum cycle times for steam sterilization cycles](https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/steam-sterilization-cycle-times.html)
- [CDC, Table 8: Examples of flash steam sterilization parameters (reviewed November 23, 2026)](https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/flash-steam-sterilization-parameters.html)
- [CDC, Steam Sterilization (reviewed November 23, 2026)](https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/steam-sterilization.html)
- [CDC, Sterilizing Practices](https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/sterilizing-practices.html)
- [CDC, Flash Sterilization](https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/flash-sterilization.html)
- [CDC, Other Sterilization Methods: dry heat for powders and oils](https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/other-sterilization-methods.html)
- [CDC, Regulated Medical Waste, Environmental Infection Control Guidelines (reviewed December 4, 2026)](https://www.cdc.gov/infection-control/hcp/environmental-control/regulated-medical-waste.html)
- [CDC, Dental infection control: sterilization monitoring](https://www.cdc.gov/dental-infection-control/hcp/dental-ipc-faqs/sterilization-monitoring.html)
- [FDA, Reprocessing Medical Devices in Health Care Settings, Appendix C (PDF)](https://www.fda.gov/media/80265/download)
- [Weill Cornell Medicine EHS, Autoclave Safety (September 2026, PDF)](https://ehs.weill.cornell.edu/sites/default/files/autoclavesafety.pdf)
- [University of Illinois, Autoclave Safety and Operation (November 3, 2026)](https://drs.illinois.edu/SafetyLibrary/AutoclaveSafetyAndOperation/)
- [UC San Diego, Autoclave biohazardous waste](https://blink.ucsd.edu/safety/research-lab/biosafety/autoclave/waste.html)
- [Florida International University, EHS-DOC106, Autoclave Safety (June 2025, PDF)](https://ehs.fiu.edu/_assets/docs/biological/ehs-doc106.00-autoclave-safety-2025.04.06.pdf)
- [University of South Carolina, Autoclave Safety Training Guide (October 2024, PDF)](https://www.sc.edu/about/offices_and_divisions/ehs/documents/biological_safety/autoclave-safety-guide.pdf)

Last checked: January 1, 2027.
