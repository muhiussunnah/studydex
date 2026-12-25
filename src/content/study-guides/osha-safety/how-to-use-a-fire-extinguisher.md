---
title: "How to Use a Fire Extinguisher: PASS, the Right Distance and When to Leave Instead"
slug: "how-to-use-a-fire-extinguisher"
subject: "osha-safety"
volume: 3600
answer: "Pull the pin, aim low at the base of the fire, squeeze the lever slowly and sweep from side to side (PASS). Start at the distance printed on the label, often 6 to 8 feet. Do it only when the alarm is raised, the fire is no bigger than a wastebasket and not spreading, and your exit is behind you. Otherwise leave and close the door."
updated: "2027-01-28"
publishAt: "2027-01-28T16:09:00.000Z"
metaTitle: "How to Use a Fire Extinguisher: PASS Steps and When to Leave"
metaDescription: "Use a fire extinguisher with PASS: pull, aim low, squeeze, sweep. Check first whether to leave, how far to stand and which class fits the fire."
products: ["marine-extinguisher", "first-aid-kit", "go-bag", "weather-radio"]
figures:
  diagram: {alt: "Decision steps before using a fire extinguisher: alarm raised, fire smaller than a wastebasket, exit behind you, right class on the label, with a table of dangerous mixes such as water on burning cooking oil, water on live electrical equipment and an ordinary extinguisher on burning metal", caption: "Four yes answers before you pull the pin, and the mixes that make a fire worse. Sources: USFA, OSHA eTool, NFPA 10 Second Draft Report (2025), 29 CFR 1910.155.", width: 1600, height: 900}
  infographic: {alt: "Infographic on fire extinguisher use: the four PASS steps; bars comparing how many seconds common units last, from 8 to 10 seconds for a small dry chemical unit to about 60 seconds for a 2.5-gallon water unit; how far each type reaches; what each class letter stands for; and what to do after the fire is out", caption: "PASS, seconds of discharge, reach and class letters by type. Sources: USFA; NFPA 10 Second Draft Report (2025), annexes D, F and H; 29 CFR 1910.155.", width: 1200, height: 3530}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Fight it or leave?", "prompt": "Practice this now, not during a fire. Up to four questions, then what to do and why.", "start": "q1", "questions": {"q1": {"question": "Has the alarm been raised, and are people on their way out?", "help": "Raised means the pull station is pulled or 911 is called, not that you plan to do it in a minute.", "options": [{"label": "Yes, and I have been trained to use an extinguisher", "next": "q2"}, {"label": "Yes, but nobody has trained me, or my employer wants everyone out", "next": "untrained"}, {"label": "Not yet", "next": "alarm"}]}, "q2": {"question": "How big is the fire, and where is your exit?", "options": [{"label": "Smaller than a wastebasket, not spreading, and the exit is behind me", "next": "q3"}, {"label": "Bigger, spreading, or the room is filling with smoke", "next": "big"}, {"label": "Small, but it is between me and the way out", "next": "blocked"}]}, "q3": {"question": "What is burning?", "options": [{"label": "Paper, wood, cloth, trash", "next": "qa"}, {"label": "Gasoline, solvent, paint or another liquid", "next": "qb"}, {"label": "Equipment that is still plugged in or live", "next": "qc"}, {"label": "Cooking oil or grease", "next": "qk"}, {"label": "Metal chips or powder, such as magnesium", "next": "metal"}, {"label": "A lithium-ion battery, e-bike, scooter or power tool", "next": "lithium"}]}, "qa": {"question": "Which letters are on the extinguisher label?", "options": [{"label": "A or ABC", "next": "passa"}, {"label": "BC only, with no A (many CO2 units)", "next": "noa"}, {"label": "I cannot tell", "next": "unknown"}]}, "qb": {"question": "Which letters are on the extinguisher label?", "options": [{"label": "B, BC or ABC", "next": "passb"}, {"label": "A only (a water unit)", "next": "waterb"}, {"label": "I cannot tell", "next": "unknown"}]}, "qc": {"question": "Is there a C on the label?", "options": [{"label": "Yes: C, BC or ABC", "next": "passc"}, {"label": "No C, such as a water or foam unit", "next": "waterc"}, {"label": "I cannot tell", "next": "unknown"}]}, "qk": {"question": "Where is the oil, and what do you have in reach?", "options": [{"label": "A small pan at home, and a lid I can reach safely", "next": "lid"}, {"label": "A commercial kitchen with a Class K extinguisher", "next": "passk"}, {"label": "An ABC or BC extinguisher", "next": "drykitchen"}, {"label": "Water or a water-based unit", "next": "waterk"}]}}, "results": {"alarm": {"badge": "Alarm first", "tone": "no", "title": "Raise the alarm before you touch an extinguisher", "summary": "NFPA 10 says the alarm should not wait for the result of the extinguisher. If the fire wins, help is already on the way.", "steps": ["Shout, pull the nearest alarm and get people moving.", "Call 911 from a safe place.", "Only then decide whether the fire is small enough to fight."], "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/", "urlLabel": "USFA fire extinguisher checklist"}, "untrained": {"badge": "Leave", "tone": "no", "title": "Your job is to get out", "summary": "29 CFR 1910.157(b)(2) lets an employer name the only people who may use extinguishers and send everyone else out. If you were not trained, treat that as you.", "steps": ["Leave by the nearest exit and close the door behind you.", "Go to the meeting point so nobody searches for you.", "Ask your supervisor afterward about the yearly extinguisher training."], "url": "https://www.law.cornell.edu/cfr/text/29/1910.157", "urlLabel": "29 CFR 1910.157(b) and (g)"}, "big": {"badge": "Leave now", "tone": "no", "title": "It has outgrown a portable extinguisher", "summary": "Many units are empty in 8 to 10 seconds. That is enough for a wastebasket and not for a spreading fire, and the smoke reaches you before the flames do.", "steps": ["Leave and close every door you pass.", "Stay low if there is smoke.", "Do not go back in. Tell the fire department what is burning and who is missing."], "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/", "urlLabel": "USFA fire extinguisher checklist"}, "blocked": {"badge": "Use another exit", "tone": "no", "title": "Never let the fire stand between you and the door", "summary": "USFA's checklist asks for a clear escape route before anything else happens. A small fire can grow while you unload the extinguisher.", "steps": ["Turn around and take the second exit.", "No second exit? Put a closed door between you and the fire and call 911 with the room number.", "Afterward, ask why the exit route ran past that hazard."], "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/", "urlLabel": "USFA fire extinguisher checklist"}, "passa": {"badge": "Use PASS now", "tone": "yes", "title": "Right class for ordinary materials", "summary": "Paper, wood and cloth hold heat inside, so a fire that looks out can start again from the glowing part.", "steps": ["Pull, aim low, squeeze, sweep from the distance on the label.", "When the flames are gone, keep watching. Hit any glowing spot again.", "If it is not out when the unit is empty, leave and close the door."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), annex D"}, "passb": {"badge": "Use PASS now", "tone": "yes", "title": "Right class for burning liquids", "summary": "Distance matters more here than with paper. A jet from too close can push the liquid around.", "steps": ["Start from the distance on the label and sweep across the near edge first.", "Move forward only as the flames pull back.", "Do not walk into the spill afterward. Vapor can light again from any hot surface."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), annex D"}, "passc": {"badge": "Use PASS now", "tone": "yes", "title": "Right class for live equipment", "summary": "C means the agent does not conduct electricity. Once the power is off, what is left is an ordinary A or B fire.", "steps": ["Cut the power at the breaker if you can do it without passing the fire.", "Use PASS on the base of the flames.", "In a small closed room, leave after using CO2, because the gas displaces oxygen."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), annex F"}, "passk": {"badge": "Use PASS now", "tone": "yes", "title": "Class K is made for this", "summary": "The wet agent comes out as a fine spray. It cools the oil and lays foam over it, which keeps it from lighting again.", "steps": ["Start the hood system first if there is one, then use the Class K unit.", "Turn off the fuel or power to the appliance.", "Never move the pan or fryer while it is hot."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), annex D"}, "lid": {"badge": "Cover it", "tone": "yes", "title": "Put the lid on, not the extinguisher", "summary": "USFA's advice for a small pan fire is a lid or a baking sheet. It cuts off the air and spreads nothing.", "steps": ["Slide the lid over the pan from the side.", "Turn off the burner when you can reach it safely.", "Leave it covered until it is cold. If it is not out at once, get out and call 911."], "url": "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/cooking/", "urlLabel": "USFA cooking fire safety"}, "drykitchen": {"badge": "Second choice at best", "tone": "maybe", "title": "It can knock the flames down and leave hot oil that lights again", "summary": "NFPA 10 says an ABC dry chemical unit is not the first choice for burning cooking oil, for exactly that reason.", "steps": ["If a lid or a Class K unit is in reach, use that instead.", "From too close, the jet splashes burning oil. Keep to the distance on the label.", "In doubt, turn off the heat if it is safe, get out and call 911."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), F.5.1"}, "waterk": {"badge": "Never on this fire", "tone": "no", "title": "Water throws burning oil out of the pan", "summary": "NFPA 10 warns that water and foam units can cause dangerous splashing of burning grease and spread the fire.", "steps": ["Put the water down.", "Use a lid or a Class K unit if one is in reach.", "If not, leave, close the door and call 911."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), F.5.1"}, "waterb": {"badge": "Never on this fire", "tone": "no", "title": "A water jet can carry burning liquid with it", "summary": "The label has no B, so the unit was never tested on burning liquids.", "steps": ["Do not use it.", "Get a unit with a B on the label only if it hangs on your way out.", "Otherwise leave and close the door."], "url": "https://www.law.cornell.edu/cfr/text/29/1910.155", "urlLabel": "29 CFR 1910.155(c), fire classes"}, "waterc": {"badge": "Never on this fire", "tone": "no", "title": "Shock hazard", "summary": "NFPA 10 says units without a C rating present a shock hazard on live electrical equipment.", "steps": ["Do not use it while the power is on.", "Cut the power from a safe place if you can.", "If you cannot, leave and tell the fire department that the equipment is live."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), F.6"}, "noa": {"badge": "Wrong label", "tone": "no", "title": "No A on the label means it is not rated for this", "summary": "It may knock the flames down for a moment, but it leaves the hot material behind and the fire comes back.", "steps": ["Take a unit with an A on the label if one hangs on your way out.", "Otherwise leave and close the door.", "Report it: the wrong unit is hanging next to that hazard."], "url": "https://www.law.cornell.edu/cfr/text/29/1910.155", "urlLabel": "29 CFR 1910.155(c), fire classes"}, "metal": {"badge": "Never with an ordinary unit", "tone": "no", "title": "Only a Class D agent made for that metal", "summary": "One Class D powder does not work on every metal, and a strong jet can blow burning chips into the air.", "steps": ["Do not use water, CO2 or an ABC unit.", "If you were trained on your shop's Class D agent, use that. If not, leave.", "Tell the fire department which metal it is."], "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf", "urlLabel": "NFPA 10 Second Draft Report (PDF), annex C"}, "lithium": {"badge": "Leave now", "tone": "no", "title": "An extinguisher does not stop the reaction inside the cells", "summary": "EPA's response guide says no known method puts out a lithium-ion cell in thermal runaway. The gas is toxic and can ignite like a flare.", "steps": ["Get out, close the door and call 911.", "Say that it is a lithium-ion battery.", "Do not carry it outside, and do not return when the flames are gone. It can light again."], "url": "https://response.epa.gov/sites/16141/files/EPA%20OSC%20Lithium-Ion%20Battery%20Response%20Guide.pdf", "urlLabel": "EPA lithium-ion response guide (PDF)"}, "unknown": {"badge": "Leave", "tone": "no", "title": "If you have to guess, do not use it", "summary": "The wrong agent can spread burning oil or give you a shock. Reading a label for the first time during a fire takes time you do not have.", "steps": ["Leave and close the door.", "Call 911.", "Next week, walk your route to the exit and read the label of each unit on it."], "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/", "urlLabel": "USFA fire extinguisher checklist"}}, "footnote": "For learning before a fire. In a real one, if you hesitate over any answer, get out and call 911."}
  caption: "Built from the USFA extinguisher checklist, OSHA 29 CFR 1910.157, the NFPA 10 Second Draft Report (2025) and the EPA lithium-ion battery response guide."
faq:
  - q: "What does PASS stand for on a fire extinguisher?"
    a: "Pull, Aim, Squeeze, Sweep. Pull the pin with the nozzle pointing away from you. Aim low, at the base of the fire. Squeeze the lever slowly and evenly. Sweep the nozzle from side to side until the fire looks out, then keep watching it, because hot material can light again."
  - q: "How long does a fire extinguisher last when you use it?"
    a: "Seconds, not minutes. NFPA 10 says many units are empty in 8 to 10 seconds. Its table gives 8 to 25 seconds for common ABC units up to 17 pounds, 8 to 30 seconds for hand-held CO2 and about one minute for a 2.5-gallon water unit. If the fire is still burning when the unit is empty, leave."
  - q: "Can you use an ABC extinguisher on a grease fire?"
    a: "It is not the first choice. NFPA 10 warns that the oil can light again after an ABC dry chemical unit knocks the flames down. For a small pan at home, USFA's advice is to slide a lid or baking sheet over it. Commercial kitchens need a Class K unit. Never use water, and never carry the pan."
  - q: "Can you use a fire extinguisher on an electrical fire?"
    a: "Yes, if there is a C on the label, as on ABC, BC and CO2 units. C means the agent does not conduct electricity. A water or foam unit without a C can give you a shock. Cut the power if you can do that safely, because the fire can restart while the equipment is live."
  - q: "Are employees required to fight a fire at work?"
    a: "No OSHA rule makes every employee fight a fire. Under 29 CFR 1910.157, an employer can plan for everyone to leave or can name the people allowed to use extinguishers. If extinguishers are provided for employees to use, the employer has to teach them how when they start and at least once a year."
  - q: "Do you have to replace a fire extinguisher after using it once?"
    a: "Yes, refill or replace it right away, even after one short burst. NFPA 10 notes that a unit can lose the rest of its pressure after any discharge. At work, take it out of service and report it, so that a full one hangs in its place. Throw-away units cannot be refilled."
---
## How do you use a fire extinguisher?

**Use PASS: pull the pin, aim low at the base of the fire, squeeze the lever slowly, and sweep from side to side.** Start from the distance printed on the label and move in only as the flames shrink. Before any of that, raise the alarm and make sure your way out is behind you.

1. **Pull** the pin while the nozzle points away from you. That breaks the seal and frees the lever.
2. **Aim** low. The agent has to reach what is burning. Spraying the flames wastes it.
3. **Squeeze** slowly and evenly. Letting go stops most units, so you can pause and look.
4. **Sweep** across the whole base, a little past each edge, until nothing is burning.

Then back away with your eyes on the spot. If it flares up again, repeat. If the unit is empty and the fire is not out, leave and close the door.

A glance at the gauge comes first: the needle belongs in the green. Most units also lose pressure after even a short burst, so do not test-fire one. More [workplace safety guides](/study-guides/osha-safety) cover the plans and labels around this step.

## Should you fight the fire or leave?

Leave unless every one of these is true: people are warned and the fire department is called, the fire is small and contained, you are not breathing smoke, your exit is clear, and you know the unit suits the fire. One "no" or "not sure" means go. That is the checklist of the U.S. Fire Administration (USFA), and it puts leaving first.

{{figure:diagram}}

| Check | Fight only if | Leave if |
|---|---|---|
| Alarm | It has been raised and people are moving | Nobody knows about the fire yet |
| Size | It is about as big as a wastebasket and is not spreading | It has moved to other material, or the flames are higher than your head |
| Heat and smoke | You can stand at the label's distance in clear air | You feel strong heat 10 to 15 feet away, or smoke is filling the room |
| Exit | It is behind you | The fire is between you and the door |
| Extinguisher | The label carries the letter for this fire, and you were trained | You would have to guess |

The size, height and heat limits come from OSHA's "Fight or Flee" guidance. The rest is USFA's checklist.

At home, people go back inside for medicine, papers and a phone charger. A packed bag near the exit takes away that reason.

{{product:go-bag}}

## Which fire extinguisher do you use on which fire?

Match the letter on the label to what is burning. The letters are A, B, C, D and K, and one unit can carry several. The wrong match can be worse than no extinguisher: water throws burning oil, and it can conduct electricity back to you.

| Class | What is burning | What suits it | What makes it worse |
|---|---|---|---|
| A | Paper, wood, cloth, rubber, many plastics | Water, ABC dry chemical, foam | A BC unit may leave glowing material that lights again |
| B | Gasoline, oil, solvents, flammable gases | BC or ABC dry chemical, CO2, foam (not on gas) | A water jet, which spreads the liquid |
| C | Live electrical equipment | ABC, BC, CO2, clean agent | Water or foam without a C rating: shock hazard |
| D | Magnesium, titanium, sodium, lithium metal and other metals | The Class D agent made for that metal | Water, CO2 or ABC, and any strong jet |
| K | Cooking oils and fats in kitchen appliances | Wet chemical (Class K) | Water and foam, which splash burning oil |

Two details are easy to miss. **Class C is about live power.** Switch it off, and the fire becomes A or B. **Numbers count too.** On a label such as 2-A:10-B:C, the A number stands for water equivalent (1.25 gallons per point) and the B number for the area of burning liquid, in square feet, that a non-expert should be able to put out. OSHA reads 10-B as about 10 square feet.

Read the letters before you buy. The small marine unit below is rated 5-B:C. It suits fuel and electrical fires on a small boat and has no A, so it is not the unit for a wastebasket or a sofa.

{{product:marine-extinguisher}}

On a chemical container, the flame symbol tells you that the contents can burn. Our guide to the [GHS pictograms](/study-guides/osha-safety/ghs-pictograms) shows the others.

### What about lithium-ion batteries?

Get out, close the door and call 911. EPA's response guide says there is no known way to extinguish a lithium-ion cell in thermal runaway. Water cools the cells around it, which is why firefighters use a lot of it, but an ordinary extinguisher does not stop the reaction. The gas is toxic, and the battery can light again after the flames are gone.

Lithium-ion is also not the "lithium" in Class D. That class is about lithium metal, so a Class D unit is not the answer to a burning scooter.

### What about a pan of oil?

At home, slide a lid or a baking sheet over a small pan fire and turn off the heat when it is safe. Do not carry the pan, and do not use water. NFPA 10 treats an ABC unit as a poor choice here, because the oil stays hot enough to light again.

## How far away should you stand, and how long does it last?

Stand at the distance on the label. Fire departments and universities commonly teach 6 to 8 feet for an ABC unit, and some teach 8 to 10. CO2 has a much shorter reach, so you have to work closer. The table shows why you cannot take your time:

| Type of unit | Reach | Empty after |
|---|---|---|
| ABC dry chemical, 1 to 5 lb | 5 to 12 ft | 8 to 10 seconds |
| ABC dry chemical, 9 to 17 lb | 5 to 20 ft | 10 to 25 seconds |
| CO2, 2.5 to 15 lb | 3 to 8 ft | 8 to 30 seconds |
| Water, 2.5 gal | 30 to 40 ft | About 1 minute |
| Foam, 2.5 gal | 20 to 25 ft | About 50 seconds |
| Wet chemical (Class K), 0.8 to 2.5 gal | 8 to 12 ft | 30 to 85 seconds, depending on size |

Figures: annex H of the NFPA 10 Second Draft Report (2025), the public draft behind the 2026 edition. Your label comes first when it differs.

Two side effects matter in a small room. Dry chemical can cut visibility for several minutes. CO2 displaces oxygen, so leave a closed space as soon as you have used it.

## Do employees have to use a fire extinguisher at work?

No. OSHA lets the employer choose. The employer can plan for everyone to leave, can name certain employees who may use extinguishers, or can provide them for all employees. The choice belongs in the [emergency action plan](/study-guides/osha-safety/what-is-an-emergency-action-plan), so read yours before you need it.

| Your employer's plan | Your part | Training OSHA asks for |
|---|---|---|
| Everyone leaves | Get out | On the evacuation plan |
| Only named employees use extinguishers | Get out, unless you are named | Named employees: hands-on equipment training when assigned and every year |
| Extinguishers are there for all employees | Use one only on a small, early fire, or leave | Everyone: how extinguishers work and the hazards of early-stage fires, when hired and every year |

The rules are 29 CFR 1910.157(b) and (g). OSHA uses the term "incipient stage fire" for one that is still in its first stage and can be controlled with portable equipment, without protective clothing or breathing gear.

Electrical rooms are a special case. An [arc flash](/study-guides/osha-safety/which-of-the-following-is-true-of-an-arc-flash) can happen while you are fighting the fire, so cut the power first or stay out.

## What do you do after using a fire extinguisher?

Watch the spot, get checked if you were burned or breathed smoke, and take the unit out of service. Even one short burst can let the rest of the pressure leak away, so a used extinguisher must be refilled or replaced at once.

- **Call the fire department even if it is out.** Fire can sit inside a wall or a chair.
- **Air the room** before you clean up. Do not breathe the powder.
- **Report it at work,** so the unit is replaced and the cause gets fixed.
- **Restock the first aid supplies** if you used any. A general kit covers small cuts and scrapes. A burn that blisters or covers more than a small area needs medical care.

{{product:first-aid-kit}}

{{figure:infographic}}

## Sources

- [U.S. Fire Administration, fire extinguishers (checklist, PASS, classes)](https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/)
- [U.S. Fire Administration, cooking fire safety](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/cooking/)
- [29 CFR 1910.157, portable fire extinguishers](https://www.law.cornell.edu/cfr/text/29/1910.157)
- [29 CFR 1910.155, definitions of fire classes and incipient stage fire](https://www.law.cornell.edu/cfr/text/29/1910.155)
- [OSHA eTool, Evacuation Plans and Procedures: Fight or Flee?](https://www.osha.gov/etools/evacuation-plans-procedures/eap/fight-or-flee)
- [NFPA 10, Second Draft Report toward the 2026 edition (annexes C, D, F and H)](https://docinfofiles.nfpa.org/files/AboutTheCodes/10/10_SDR_A2025.pdf)
- [EPA, Lithium-Ion Battery Response Guide for on-scene coordinators](https://response.epa.gov/sites/16141/files/EPA%20OSC%20Lithium-Ion%20Battery%20Response%20Guide.pdf)
- [OSHA eTool, extinguisher basics (what the A and B numbers mean)](https://www.osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/about)
- [City of Chico, fire extinguisher facts (6 to 8 feet, PDF)](https://chico.ca.us/documents/Fire-Extinguisher-Facts.pdf)
- [Florida State University, how to use a fire extinguisher (8 to 10 feet for ABC, PDF)](https://safety.fsu.edu/safety_manual/How%20to%20Use%20a%20Fire%20Extinguisher.pdf)

Last checked: December 25, 2026.
