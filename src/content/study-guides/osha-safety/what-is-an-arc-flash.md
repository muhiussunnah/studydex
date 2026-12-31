---
title: "What Is an Arc Flash? Arc Flash vs Arc Blast vs Shock, and How to Read the Label"
slug: "what-is-an-arc-flash"
subject: "osha-safety"
volume: 6600
publishAt: "2027-03-14T21:13:00.000Z"
updated: "2027-03-14"
answer: "An arc flash is an electrical explosion: current jumps through the air between conductors and gives off intense light, molten metal and heat that can pass 35,000 °F. You can be burned without touching anything. The label on the equipment shows how far that heat reaches, how strong it is at working distance and where the shock hazard begins. Live work is the exception, not the default."
metaTitle: "What Is an Arc Flash? Meaning, Causes and the Label"
metaDescription: "An arc flash is an electrical explosion that can burn you without contact. See arc flash vs arc blast vs shock, and read a panel label line by line."
products: ["safety-glasses", "hard-hat", "ear-plugs"]
figures:
  diagram: {alt: "A sample arc flash label with six numbered lines and what each means: equipment and voltage, Panel MP-2 at 480 volts; arc flash boundary 3 feet 8 inches, where heat is 1.2 calories per square centimeter; incident energy 6.1 calories at 18 inches, higher if you are closer; limited approach 3 feet 6 inches, where the shock hazard starts; restricted approach 1 foot, never for unqualified workers; assessment date June 2024. A note says that reading a label is not permission to open the door", caption: "A sample label with invented values, read line by line. Sources: OSHA 4472 and FS-4474 (2024), Minnesota DLI on the 2026 NEC, NFPA 70E drafting documents. Layout by StudyDex.", width: 1600, height: 900}
  infographic: {alt: "Arc flash infographic: an arc can exceed 35,000 degrees Fahrenheit; arc flash and arc blast hurt without contact while shock needs contact or near contact; causes of electrical deaths at work 2011 to 2024 with overhead lines 42.8 percent and arc flash 2 percent; four steps at a labeled panel for people who are not electricians; what OSHA, the 2026 NEC and NFPA 70E say about labels; an arc flash can happen below 240 volts", caption: "Three hazards in one event, what kills in electrical accidents, and who asks for the label. Sources: OSHA, NIOSH, ESFI (2026), Minnesota DLI, NFPA.", width: 1200, height: 3498}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from OSHA fact sheet FS-4474, OSHA 4472 and Appendix E of 29 CFR 1910.269. It compares your distance with the numbers printed on the label."
  props: {"title": "Arc flash label reader", "prompt": "Copy the numbers from the label. The reader tells you which line you are standing behind. It never works out a missing number.", "inputs": [{"id": "who", "label": "You are", "options": [{"label": "Not a qualified electrical worker", "value": "U"}, {"label": "A qualified person for this equipment", "value": "Q"}], "help": "Qualified has a legal meaning: trained, with demonstrated skill, on this kind of equipment (29 CFR 1910.399)."}, {"id": "dist", "label": "Your distance from the open, live part", "unit": "in", "feet": true, "min": 0, "max": 1200, "help": "Measure from the nearest part of your body, or from a tool in your hand."}, {"id": "afb", "label": "Arc flash boundary on the label", "unit": "in", "feet": true, "min": 1, "max": 1200, "help": "Printed in feet and inches or in inches only."}, {"id": "lim", "label": "Limited approach boundary on the label", "unit": "in", "feet": true, "min": 1, "max": 1200, "help": "Some labels leave it out.", "optional": true}, {"id": "res", "label": "Restricted approach boundary on the label", "unit": "in", "feet": true, "min": 1, "max": 1200, "help": "The shorter of the two shock distances.", "optional": true}, {"id": "ie", "label": "Incident energy on the label", "unit": "cal/cm²", "min": 0, "max": 1000, "optional": true, "help": "Leave empty when the label shows a PPE category."}, {"id": "wd", "label": "Working distance on the label", "unit": "in", "min": 6, "max": 120, "optional": true, "help": "Printed next to the incident energy."}], "checks": [{"when": "res >= lim", "text": "The restricted boundary is always inside the limited one. Check these two numbers."}], "results": [{"id": "arc", "label": "Arc flash boundary", "formula": "if(dist > afb, \"You are outside it\", \"You are inside it\")", "bands": [{"when": "dist > afb", "badge": "Outside", "tone": "yes", "text": "Heat out here is expected to stay below 1.2 cal/cm². Noise and flying metal do not stop at the line, so further away is better."}, {"when": "who == \"U\"", "badge": "Step back", "tone": "no", "text": "Go back past {afb}. OSHA guidance lets an unqualified worker in only with the right protective equipment and a qualified employee closely supervising."}, {"badge": "Arc-rated PPE zone", "tone": "maybe", "text": "First question: why is it live? If the reason holds up, PPE for the energy on the label and your employer's permit come before you do anything here."}]}, {"id": "shock", "label": "Shock boundaries", "formula": "if(dist > lim, \"You are outside both\", if(dist > res, \"You are inside the limited boundary\", \"You are inside the restricted boundary\"))", "bands": [{"when": "dist > lim", "badge": "Outside", "tone": "yes", "text": "No shock hazard is expected from this distance, as long as nothing you hold reaches in."}, {"when": "dist > res and who == \"U\"", "badge": "Escort needed", "tone": "no", "text": "A shock hazard exists here. OSHA guidance: only when it is necessary, supervised and accompanied by a qualified worker."}, {"when": "dist > res", "badge": "Shock hazard", "tone": "maybe", "text": "You are close enough for a slip to become contact. Stay out of the restricted space, {res}, unless you have shock PPE and insulated tools."}, {"when": "who == \"U\"", "badge": "Get out", "tone": "no", "text": "An unqualified worker may never be inside {res}. OSHA guidance makes no exception, not even with an escort."}, {"badge": "Highest shock risk", "tone": "no", "text": "Only with rubber insulating equipment rated for the voltage and insulated tools, and only for work that cannot be done with the power off."}]}, {"id": "rating", "label": "Lowest arc rating that covers this label", "formula": "ie", "decimals": 1, "unit": "cal/cm²", "bands": [{"upTo": 1.2, "badge": "At or below burn onset", "tone": "maybe", "text": "The label puts the heat at the working distance at or below 1.2 cal/cm². Shock, noise and hot metal are still there."}, {"upTo": 40, "badge": "Match or exceed", "tone": "maybe", "text": "Every arc-rated layer system has a number in cal/cm². It has to be this high or higher. Your employer picks the gear and also covers face, hands and hearing."}, {"badge": "Above the top category", "tone": "no", "text": "This is more than the 40 cal/cm² of Category 4, the highest in the table OSHA reprints. Do not plan live work around a thicker suit."}]}, {"id": "near", "label": "Is the heat number valid where you stand?", "formula": "if(dist >= wd, \"Yes, or it is lower\", \"No, it is higher\")", "showIf": "ie > 0", "bands": [{"when": "dist >= wd", "badge": "At or beyond the working distance", "tone": "yes", "text": "The label counts the heat at {wd}. You are not closer than that."}, {"badge": "Closer than the label assumes", "tone": "no", "text": "The label counts the heat at {wd}. OSHA notes that heat falls with roughly the square of the distance, so closer in the real number is higher than the printed one."}]}], "url": "https://www.osha.gov/sites/default/files/publications/OSHA4474.pdf", "urlLabel": "OSHA FS-4474, boundaries around arc flash hazards (PDF)", "footnote": "A study aid for reading a label. It is not a risk assessment and not permission to work on or near live parts. The numbers on the label, your employer's procedure and the permit decide."}
faq:
  - q: "Can an arc flash happen at 120 volts?"
    a: "Do not rule it out. OSHA warns that arc flashes can occur below 240 volts and calls it a mistake to assume that equipment at 240 volts and under cannot arc. How severe one gets depends on the available current, how fast the breaker trips and how close you are, not on voltage alone."
  - q: "What is the difference between an arc flash and an arc fault?"
    a: "An arc fault is the unwanted flow of current through the air. An arc flash is the heat and light that a strong one gives off. NIOSH notes that people use arc flash, arc fault and arc blast for the same event, so ask what a course means by each word. The arc-fault breaker in a house is made to stop small arcs that start fires."
  - q: "What does 1.2 cal/cm² mean on an arc flash label?"
    a: "It is the amount of heat at which bare skin begins to get a second-degree burn. The arc flash boundary is the distance where the heat has dropped to that level. Inside the boundary, unprotected skin can burn worse. Flammable clothing adds to it, because it can catch fire and keep burning."
  - q: "What is an arc flash study?"
    a: "An engineering study of the electrical system. It looks at the available fault current, how fast breakers and fuses open and the distance to the worker, then gives the incident energy and boundary for each panel. Those numbers go on the label. NFPA 70E asks for the data to be reviewed at least every five years, and OSHA recommends new numbers after every major change to the system."
  - q: "Do you still need arc flash protection to test for voltage?"
    a: "Yes, treat the equipment as live until the test proves otherwise. OSHA counts parts that are switched off but not locked or tagged out as energized, and only a qualified person may do the test that verifies zero voltage. Your employer's procedure says which PPE belongs to that step."
  - q: "What should you do if someone is caught in an arc flash?"
    a: "Call 911 and keep other people back. Do not touch a person who is still in contact with a circuit: have the power shut off first. Once it is safe, stay with the person until help arrives, and start CPR if you are trained and there is no breathing. Have everyone who stood near the blast checked too."
---
## What is an arc flash?

**An arc flash is the heat and light released when electric current breaks through the air between two conductors, or from a conductor to ground.** OSHA calls it a type of electrical explosion. The arc can pass 35,000 °F, and it can burn a person who never touched the equipment.

It starts with something small. A dropped wrench bridges two bus bars. Dust or moisture gives the current a path. Insulation has worn through, a contact has corroded, or a breaker fails when somebody operates it. NIOSH adds that an arc flash can also happen on its own, with nobody working on the equipment.

Large panels, motor control centers, switchgear, transformers and disconnects are the usual places, according to OSHA. But anyone who works around energized equipment is exposed, and that includes the person who came to read a meter. If your course asks you to pick the true statement from a list, the short version with every option checked is on [which of the following is true of an arc flash](/study-guides/osha-safety/which-of-the-following-is-true-of-an-arc-flash).

## Arc flash vs arc blast vs electric shock

They are three hazards from the same source. Arc flash burns you with heat, arc blast hits you with pressure and metal, and shock sends current through your body. The first two need no contact.

| | Arc flash | Arc blast | Electric shock |
|---|---|---|---|
| What it is | Heat and light from the arc | Explosion as the metal conductor turns to vapor | Current through the body |
| What it does | Burns, eye injury, clothing on fire | Hearing loss, impact, flying and molten metal | Heart problems, internal burns, falls |
| Contact needed | No | No | Yes, or close enough for current to jump |
| Boundary on the label | Arc flash boundary | None of its own | Limited and restricted approach |
| What protects you | Power off; distance; arc-rated clothing and face shield | Power off; distance. Arc ratings do not measure pressure | Power off; insulating gloves, tools and barriers |

One number surprises people. The Electrical Safety Foundation (ESFI) counted 1,654 workplace deaths from electricity between 2011 and 2024, and it lists arc flash as the cause of about 2 percent. Contact with overhead lines stands at 42.8 percent. Contact is the bigger killer, so a face shield alone is not electrical safety.

## How do you read an arc flash label?

Read it from the outside in: which equipment, how far the danger reaches, how strong it is, and how old the numbers are. Take a panel labeled 480 V with an arc flash boundary of 3 feet 8 inches, a limited approach boundary of 3 feet 6 inches, and an incident energy of 6.1 cal/cm² at 18 inches.

{{figure:diagram}}

Standing 5 feet away, you are outside every line. At 3 feet you have crossed the arc flash boundary and the limited approach boundary. With your face 12 inches from the bus, the 6.1 on the label no longer describes your exposure, because it was worked out for 18 inches. OSHA's guidance on heat estimates says the energy is roughly inversely proportional to the square of the distance.

| Line on the label | The question it answers | Mistake people make |
|---|---|---|
| Nominal voltage | Which shock distances apply here? | Taking low voltage for low danger |
| Arc flash boundary | Where does unprotected skin burn? | Reading it as a safe line for noise and metal |
| Incident energy | How high must the arc rating be? | Ignoring the distance printed next to it |
| PPE category | Which clothing set does the table method give? | Mixing it with an incident energy number from somewhere else |
| Limited approach | Where does the shock hazard start? | Forgetting the pipe or tape measure in your hand |
| Restricted approach | Where is shock most likely? | Letting a helper lean in "just for a second" |
| Date | Has the system changed since? | Trusting a label older than the new transformer |

A label shows either incident energy with its working distance or a PPE category, not both. If the two shock distances are missing, ask for them. They depend on the voltage, not on the study.

## Does every electrical panel need an arc flash label?

Not under OSHA's own rules. In a 2006 letter OSHA said it has no specific requirement to mark equipment for arc flash. It does require signs or tags where they are needed to warn of electrical hazards, 1910.335(b)(1). The detailed label comes from two standards that states and employers adopt.

| Source | What it asks for | How it binds you |
|---|---|---|
| OSHA, 29 CFR 1910.335(b)(1) | Safety signs and tags where necessary to warn about electrical hazards | Federal law |
| National Electrical Code, 2026 edition, 110.16 | Label with voltage, arc flash boundary, incident energy or PPE level, and assessment date. No homes | Only where a state or city has adopted that edition |
| NFPA 70E, 130.5(H) | Voltage, boundary and at least one heat or PPE value, on equipment likely to be worked on while live | Through your employer, a contract, or as evidence of a known hazard |

The 2026 code also dropped the old generic "Warning: arc flash hazard" sticker and the 1,000-amp threshold, says Minnesota's Department of Labor and Industry. In a state on an earlier edition you will still see that plain sticker. It tells you there is a hazard and nothing about its size.

## Is an arc flash risk assessment required?

For utility-type work, yes, in plain words: 1910.269(l)(8) tells employers to find out who is exposed to electric arcs and to estimate the heat. For other workplaces OSHA has no rule with "arc flash" in the title. It requires a general hazard assessment for PPE and eye or face protection where arcs could injure, and it strongly recommends an arc flash study for every employer with exposed workers.

The assessment decides what happens next, and protective clothing is the last answer. [The hierarchy of controls](/study-guides/osha-safety/hierarchy-of-controls) starts with switching off.

## Who may work on equipment while it is live?

Only qualified persons, and only when turning it off would add danger or is not feasible, 29 CFR 1910.333(a)(1) and (c)(2). Convenience is not on that list. Parts under 50 volts to ground may stay on, but only if that adds no risk of burns or an arc explosion. "Off" also means more than a flipped switch: parts that are not locked or tagged out count as energized, and a qualified person has to test them.

NFPA's 2027 edition of 70E adds a second person. In the public draft, someone trained in emergency response has to be present outside the larger boundary whenever a live-work permit calls for shock or arc flash PPE. OSHA has never adopted NFPA 70E, so ask which edition your employer follows.

Everyday gear is not arc protection. Polyester and nylon can melt onto skin, and ordinary plastic glasses are no arc-rated face shield. Safety glasses or goggles and hearing protection still belong under the arc-rated layers in the PPE table that OSHA reprints, and the employer decides the full set through [the PPE hazard assessment](/study-guides/osha-safety/what-is-ppe). For general shop work away from live parts, ordinary glasses do their normal job:

{{product:safety-glasses}}

The blast is loud enough that hearing protection is listed for every PPE category. Foam plugs are the simplest kind; check that your site accepts them for electrical work.

{{product:ear-plugs}}

Burn care is a separate skill. [Degrees of burns](/study-guides/first-aid-cpr/degrees-of-burns) explains what a second-degree burn looks like and when to call 911, and the rest of the [OSHA safety study guides](/study-guides/osha-safety) cover lockout, guards and other shop hazards.

{{figure:infographic}}

## Sources

- [OSHA 4472, Protecting Employees from Electric-Arc Flash Hazards (November 2024, PDF)](https://www.osha.gov/sites/default/files/publications/OSHA4472.pdf)
- [OSHA FS-4474, Establishing Boundaries Around Arc Flash Hazards (November 2024, PDF)](https://www.osha.gov/sites/default/files/publications/OSHA4474.pdf)
- [OSHA FS-4475, Being Aware of Arc Flash Hazards (November 2024, PDF)](https://www.osha.gov/sites/default/files/publications/OSHA4475.pdf)
- [29 CFR 1910.333, Selection and use of work practices (eCFR)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-S/section-1910.333)
- [29 CFR 1910.335, Safeguards for personnel protection (eCFR)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-S/section-1910.335)
- [29 CFR 1910.269, Electric power generation, transmission and distribution, with Appendix E (eCFR)](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-R/section-1910.269)
- [OSHA letter of interpretation, November 14, 2006: arc flash marking and NFPA 70E](https://www.osha.gov/laws-regs/standardinterpretations/2006-11-14)
- [Minnesota Department of Labor and Industry, 2026 National Electrical Code FAQ (December 18, 2026, PDF)](https://www.dli.mn.gov/sites/default/files/pdf/NECFAQ26.pdf)
- [NFPA, 70E second draft report, second revisions 51 and 78 (2025, PDF)](https://docinfofiles.nfpa.org/files/AboutTheCodes/70E/70E_A2026_EEW_AAA_SD_SRStatements.pdf)
- [NFPA, Understanding the new two-person requirement in the 2027 NFPA 70E (June 11, 2026)](https://community.nfpa.org/news/11532318)
- [NIOSH 2007-116D, Arc Flash Awareness: information and discussion topics (PDF)](https://stacks.cdc.gov/view/cdc/162071/cdc_162071_DS1.pdf)
- [NIOSH 2009-113, Electrical Safety student manual (what to do for a victim) (PDF)](https://www.cdc.gov/niosh/docs/2009-113/pdfs/2009-113.pdf)
- [ESFI, Workplace Electrical Fatalities 2011-2024 (March 2026, PDF)](https://www.esfi.org/wp-content/uploads/2026/03/ESFI-Workplace-Electrical-Fatalities-2011-2024.pdf)

Last checked: January 1, 2027.
