---
title: "Shelter in Place: What It Means and Where to Go for Each Hazard"
slug: "shelter-in-place"
subject: "fema-ics-nims"
volume: 9900
publishAt: "2027-02-20T18:03:00.000Z"
updated: "2027-02-20"
answer: "Shelter in place means go inside, stay there and put a barrier between you and a danger outside. Where you go depends on the hazard: the lowest inner room for a tornado, the highest floor for a flood, a closed-up inner room above ground for toxic fumes, and the basement or center for fallout. In a mobile home, leave for a tornado or hurricane."
metaTitle: "Shelter in Place: Meaning and Where to Go by Hazard"
metaDescription: "Shelter in place means go inside and stay there until officials clear it. See the right spot for each hazard, how long it lasts and when to leave instead."
products: ["crank-radio", "go-bag", "weather-radio"]
figures:
  diagram: {alt: "Cross-section of a two-story house with four numbered shelter spots: basement for tornado and high wind, highest floor for floods but never a closed attic, a closed inner room on the first floor for a chemical release, and the basement for nuclear fallout. Next to it a mobile home marked leave for a tornado or hurricane", caption: "One order, four different places. Drawn by StudyDex from FEMA pictogram guidance (2021) and Ready.gov hazard pages.", width: 1600, height: 900}
  infographic: {alt: "Shelter in place infographic: 24 hours inside after nuclear fallout; six first steps for toxic fumes; how long to stay for six hazards; shelter compared with lockdown; four alert names with their codes SPW, EVI, HMW and CDW; and how to find a public shelter by texting SHELTER and a ZIP code to 43362", caption: "First steps, duration and alert codes on one page, from FEMA, Ready.gov, the National Weather Service and the Standard Response Protocol.", width: 1200, height: 3834}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from FEMA's shelter-in-place sheets for ten hazards and three building types, plus Ready.gov's current hazard pages."
  props: {"title": "Where do I go?", "prompt": "Pick the hazard, then the place you are in. You get the spot, the next steps and how long to stay.", "start": "q1", "questions": {"q1": {"question": "What is the hazard?", "help": "Take the word from the alert on your phone, radio or loudspeaker.", "options": [{"label": "Tornado or high wind", "next": "q_tor"}, {"label": "Hurricane", "next": "q_hur"}, {"label": "Flood or flash flood", "next": "q_flood"}, {"label": "Toxic fumes or chemical release", "next": "q_chem"}, {"label": "Nuclear explosion or radiation", "next": "q_nuc"}, {"label": "Earthquake", "next": "r_eq"}, {"label": "Thunderstorm", "next": "r_ts"}, {"label": "Winter storm", "next": "r_ws"}, {"label": "Armed attacker", "next": "r_as"}, {"label": "Disease outbreak", "next": "r_pan"}, {"label": "The alert does not say", "next": "r_unk"}]}, "q_tor": {"question": "What building are you in?", "options": [{"label": "House or small building, 1 or 2 stories", "next": "r_tor_h"}, {"label": "Apartment, office or school, several stories", "next": "r_tor_m"}, {"label": "Mobile or manufactured home", "next": "r_tor_mh"}, {"label": "None: I am in a car or outside", "next": "r_tor_car"}]}, "q_hur": {"question": "Were you told to evacuate, or do you live in a mobile home?", "help": "Evacuation orders come first. The rest is for people who were told to stay or cannot leave any more.", "options": [{"label": "Told to evacuate", "next": "r_hur_go"}, {"label": "Mobile or manufactured home", "next": "r_hur_go"}, {"label": "Neither: staying, wind is the danger", "next": "r_hur_w"}, {"label": "Neither: staying, water is the danger", "next": "r_fl"}]}, "q_flood": {"question": "Can you still leave safely, and were you told to?", "options": [{"label": "Yes, I was told to evacuate", "next": "r_fl_go"}, {"label": "No order, or it is too late to leave", "next": "r_fl"}, {"label": "I am in a car", "next": "r_fl_car"}]}, "q_chem": {"question": "Where are you?", "options": [{"label": "Inside, the release is outside", "next": "r_ch_in"}, {"label": "Inside, and the chemical is in this building", "next": "r_ch_src"}, {"label": "In a car", "next": "r_ch_car"}, {"label": "Outside on foot", "next": "r_ch_out"}]}, "q_nuc": {"question": "What building are you in?", "options": [{"label": "House or small building, 1 or 2 stories", "next": "r_nu_h"}, {"label": "Apartment, office or school, several stories", "next": "r_nu_m"}, {"label": "Mobile or manufactured home", "next": "r_nu_mh"}, {"label": "None: I am outside", "next": "r_nu_out"}]}}, "results": {"r_tor_h": {"badge": "Go down", "tone": "yes", "title": "Basement, or an inner room on the lowest floor", "summary": "Small, without windows, away from outside walls.", "steps": ["No basement: use the first floor.", "Cover your head and neck with your arms, and pull blankets or furniture around you.", "Stay until forecasters and local officials say it is safe. Watch for debris when you come out."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_tor_m": {"badge": "Go down", "tone": "yes", "title": "Lowest level you can reach, inner room", "summary": "FEMA names the basement and parking levels too.", "steps": ["Choose a small room without windows.", "Cover your head and neck.", "Stay until forecasters and local officials say it is safe."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_tor_mh": {"badge": "Leave now", "tone": "no", "title": "Do not shelter in the home", "summary": "FEMA calls mobile homes unsafe in a tornado, whatever room you pick.", "steps": ["Go to a safe room, a storm shelter or a sturdy building.", "Take your go-bag and documents only if they are ready to grab.", "Look up the nearest one before storm season starts."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_tor_car": {"badge": "Find a building", "tone": "maybe", "title": "Drive to the closest sturdy shelter", "summary": "A car is not a safe place in a tornado. Bridges are not shelter either.", "steps": ["If you cannot reach a building, park out of the traffic lanes, keep the belt on and get your head below the windows.", "Or lie in an area clearly lower than the road and cover your head.", "Sheds, tents and mobile homes do not count as shelter."], "url": "https://www.ready.gov/tornadoes", "urlLabel": "Ready.gov, tornadoes"}, "r_hur_go": {"badge": "Leave now", "tone": "no", "title": "Evacuate to the nearest shelter", "summary": "FEMA gives no shelter-in-place option for a mobile home in a hurricane, and an evacuation order beats the shelter advice for every building.", "steps": ["Leave as soon as you are told. Do not drive around barricades.", "Do not walk, swim or drive through flood water.", "Text SHELTER and your ZIP code to 43362 to find an open shelter."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_hur_w": {"badge": "Go down", "tone": "yes", "title": "Small inner room on the lowest level", "summary": "That is the spot for high wind. If water starts to rise, the advice turns around: go up.", "steps": ["Choose a room without windows in a sturdy building.", "Keep your go-bag and documents with you.", "Stay until local officials give new instructions."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_fl": {"badge": "Go up", "tone": "yes", "title": "Highest level of the building, never a closed attic", "summary": "Rising water can trap you in a closed attic.", "steps": ["If the water becomes dangerous, get on the roof and call 911.", "Take your go-bag and documents up with you.", "Stay until local officials say you can leave."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_fl_go": {"badge": "Leave now", "tone": "no", "title": "Evacuate", "summary": "FEMA wrote its flood sheet for people who were told not to evacuate or who can no longer leave.", "steps": ["Go at once and stay off bridges over fast water.", "Do not drive around barricades.", "Six inches of moving water can knock you down."], "url": "https://www.ready.gov/floods", "urlLabel": "Ready.gov, floods"}, "r_fl_car": {"badge": "Turn around", "tone": "maybe", "title": "Do not drive into the water", "summary": "One foot of moving water can sweep a car away.", "steps": ["Trapped in fast water: stay inside the car.", "Water rising inside the car: get on the roof and call 911.", "Otherwise turn around and find higher ground."], "url": "https://www.ready.gov/floods", "urlLabel": "Ready.gov, floods"}, "r_ch_in": {"badge": "Stay in, close up", "tone": "yes", "title": "Inner room above ground, air systems off", "summary": "You want as few openings as possible between you and the air outside.", "steps": ["Bring pets in. Lock doors and windows, close vents and the fireplace damper.", "Turn off fans, heating and air conditioning.", "Seal the room with tape and plastic if officials advise it.", "Do not drink tap water until you are told it is safe.", "FEMA says this should not last longer than a few hours."], "url": "https://www.ready.gov/hazmat", "urlLabel": "Ready.gov, hazardous materials incidents"}, "r_ch_src": {"badge": "Get out", "tone": "no", "title": "Leave the building, away from the source", "summary": "Sheltering works only when the clean air is inside.", "steps": ["Do not pass through the contaminated area.", "If there is no clean way out, move as far from it as you can and shelter there.", "Call 911 once you are clear."], "url": "https://www.ready.gov/hazmat", "urlLabel": "Ready.gov, hazardous materials incidents"}, "r_ch_car": {"badge": "Windows up", "tone": "maybe", "title": "Close the car, then find a building", "summary": "A closed car is a stopgap on the way to a building.", "steps": ["Keep windows and vents closed.", "Turn off the air conditioner and heater.", "Go to the closest building and shelter there."], "url": "https://www.ready.gov/hazmat", "urlLabel": "Ready.gov, hazardous materials incidents"}, "r_ch_out": {"badge": "Move", "tone": "maybe", "title": "Upwind, to clean air or the closest building", "summary": "Decide fast which is nearer.", "steps": ["Move away at once, upwind of the source.", "Go into the closest building and close it up.", "If you may have been exposed, take off your clothes, bag them and wash with soap and water."], "url": "https://www.ready.gov/hazmat", "urlLabel": "Ready.gov, hazardous materials incidents"}, "r_nu_h": {"badge": "Go deep", "tone": "yes", "title": "Basement, or the middle of the lowest floors", "summary": "Mass between you and the fallout is what protects you.", "steps": ["Stay away from outer walls, windows and the roof.", "No basement: first or middle floor, in the center.", "Stay 24 hours unless officials say otherwise, or fire or collapse forces you out."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_nu_m": {"badge": "Go deep", "tone": "yes", "title": "Basement, parking level or the center of the building", "summary": "Underground parking counts as good shelter.", "steps": ["Stay away from outer walls, windows and the roof.", "Turn off units that bring in outside air.", "Stay 24 hours unless officials say otherwise, or fire or collapse forces you out."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_nu_mh": {"badge": "Better building", "tone": "maybe", "title": "Reach brick or concrete if it is minutes away", "summary": "Fallout starts to come down about 10 minutes after the explosion.", "steps": ["No time: stay in the middle of the home.", "Keep away from outer walls, windows and the roof.", "Stay 24 hours unless officials say otherwise."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_nu_out": {"badge": "Get inside", "tone": "maybe", "title": "Nearest building, brick or concrete if you can", "summary": "You have about 10 minutes before fallout arrives.", "steps": ["Take off your outer layer once inside. That can remove up to 90 percent of the material.", "Wash skin and hair that was not covered.", "Then go to the basement or the center of the building."], "url": "https://www.ready.gov/radiation", "urlLabel": "Ready.gov, radiation emergencies"}, "r_eq": {"badge": "Stay where you are", "tone": "yes", "title": "Drop, cover and hold on", "summary": "No room is worth running to while the ground shakes.", "steps": ["Inside: do not run out. Get under a sturdy table.", "In bed: stay there, face down, pillow over head and neck.", "Outside: stay outside, away from buildings and power lines.", "High-rise: do not use the elevator afterward."], "url": "https://www.ready.gov/earthquakes", "urlLabel": "Ready.gov, earthquakes"}, "r_ts": {"badge": "Stay in", "tone": "yes", "title": "Any sturdy building", "summary": "Lightning can travel through pipes and wires.", "steps": ["Avoid running water and anything plugged in.", "No building near: a car with a metal top and sides.", "Stay for the length of the storm."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_ws": {"badge": "Stay in", "tone": "yes", "title": "At home, trips kept short", "summary": "Carbon monoxide is the indoor danger here.", "steps": ["Never heat the home with a gas stove or oven.", "Run a generator only outdoors, at least 20 feet from the house.", "Trapped in a car: stay in it."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_as": {"badge": "Run first", "tone": "no", "title": "Run, hide, fight, in that order", "summary": "FEMA files this under shelter in place, but hiding is its second choice.", "steps": ["Run if there is a way out. Call 911 when you are safe.", "If not, lock and block the door, lights off, phone silent.", "Stay hidden until police say the danger is over."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_pan": {"badge": "Stay home", "tone": "yes", "title": "At home, with fewer trips", "summary": "This is the meaning many people know from 2020.", "steps": ["Keep a supply of food, medicine and cleaning products.", "Follow your health department for the end date.", "In a medical emergency, still call 911."], "url": "https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf", "urlLabel": "FEMA pictogram guidance (May 2021), City of Lyons copy"}, "r_unk": {"badge": "Go in first", "tone": "yes", "title": "Inside, closed up, away from windows", "summary": "The standard alert asks for four things: go inside, close doors and windows, turn off air systems, and turn on the radio or TV.", "steps": ["Do those four at once.", "Then find the hazard on local radio, TV or your county page, and run this finder again.", "If the building itself is on fire or damaged, leave."], "url": "https://www.weather.gov/lub/nonweathercemdescriptions", "urlLabel": "National Weather Service, alert descriptions"}}, "footnote": "For planning and practice. In a real emergency, the instructions of your local officials come first. If you are in danger, call 911."}
faq:
  - q: "Is a shelter-in-place order mandatory?"
    a: "It depends on who issues it. The national alert is worded as a recommendation. A health or emergency order under state law can be binding: San Francisco's order of March 16, 2020 made violations a misdemeanor. A school or employer can set its own rule on site. For your safety the answer is the same, stay in."
  - q: "Can I pick up my child from school during a shelter in place?"
    a: "Wait until officials lift it. For a nuclear event FEMA says parents and caregivers should not leave to get children, because schools and day cares have plans and are looking after them. Going out exposes you, and an open door can expose the building. Ask the school for its reunification plan before anything happens."
  - q: "Should I go to the basement for a chemical release?"
    a: "Ready.gov says to pick an above-ground room with as few openings as possible. That is the opposite of tornado advice, so do not use one spot for both. If you are told to seal the room, an inner room without windows takes the least tape and plastic."
  - q: "Do I bring pets inside?"
    a: "Yes. FEMA and Ready.gov both say to bring pets in for tornadoes, chemical releases and fallout. If a pet was outside after fallout arrived, brush its coat gently and wash it. Public shelters accept service animals, but many do not take pets, so find a place that does in advance."
  - q: "What does SPW mean on an alert?"
    a: "SPW is the Emergency Alert System code for a Shelter in Place Warning, listed in 47 CFR 11.31. The message asks people to go inside, close doors and windows, turn off heating or air conditioning, and listen for more. EVI, Evacuation Immediate, is the opposite instruction."
  - q: "Is shelter in place the same as stay at home?"
    a: "No. Ready.gov separates them. Sheltering in place is a short protective action during an emergency. A stay-at-home order lets you go out for groceries, medicine and exercise. The words got mixed in March 2020, when San Francisco told residents to \"shelter in place--that is, stay at home\" for three weeks."
---
## What does shelter in place mean?

**Shelter in place means you go inside, stay where you are and use the building as a barrier until officials say it is safe.** It is for hazards that make the outside more dangerous than the inside, such as a storm, toxic fumes or radioactive fallout. You do not travel to a public shelter.

The order can come by phone alert, radio, siren, loudspeaker or a person at the door. On radio and TV it has its own code, SPW. The National Weather Service describes that message as four actions: go inside, close doors and windows, turn off air conditioning or heating, and turn on the radio or TV.

The words do not tell you which room to use. That is the part people get wrong, because the right spot for one hazard is the wrong one for another.

## Where should you go in the building?

**Go down for wind, up for water, inside and closed up for fumes, and as deep as you can for fallout.** FEMA's guidance covers ten hazards in three building types. The finder at the top holds all of them. This table shows the ones where the location matters.

{{figure:diagram}}

| Hazard | House, 1 or 2 stories | Several stories | Mobile or manufactured home |
|---|---|---|---|
| Tornado | Basement, or small inner room on the lowest floor | Basement, parking or lowest level, inner room | **Leave** for a safe room, storm shelter or sturdy building |
| Hurricane, high wind | Small inner room, lowest level | Same | **Leave** |
| Flood or storm surge | Highest level, not a closed attic | Highest level, not a closed attic | Hurricane: **leave**. Other flooding: highest point, then the roof |
| Chemical release | Closed inner room, above ground | Same | Same |
| Nuclear fallout | Basement, or the center of the first or middle floor | Basement, parking level or center | Brick or concrete building if you can reach one, or the middle of the home |
| Earthquake | Where you are: drop, cover, hold on | Same, and no elevators | Same |

Sources: FEMA's sheets of May and November 2021. The above-ground advice for chemicals is from Ready.gov.

A hurricane can bring wind and water on the same day. If water starts to come in while you are in a low inner room, move up.

## When should you leave instead?

**Leave when officials order an evacuation, when the danger is inside your building, or when you are in a mobile home and a tornado or hurricane is coming.** FEMA's chemical, flood and hurricane sheets all start with the same condition: use them only if you were told not to evacuate, or if it is too late.

- **Evacuation order:** go at once. An evacuation order always beats general shelter advice.
- **Fire, gas leak or damage in your building:** get out. Ready.gov names the same dangers as reasons to leave a fallout shelter early.
- **Chemical spill inside:** leave without crossing the spill. If you cannot, get as far from it as possible.
- **Mobile home in a tornado:** there is no good room. Know the nearest sturdy building before the season starts.

At work, the way out and the headcount belong in the written plan. Our guide to [what an emergency action plan must include](/study-guides/osha-safety/what-is-an-emergency-action-plan) lists the elements OSHA asks for.

## Shelter in place or lockdown: what is the difference?

**You shelter from a hazard. You lock down against a person.** In a shelter order you move to the right spot and keep listening. In a lockdown you lock the room, turn off the lights and stay silent. Schools and many campuses use fixed words for this, from the Standard Response Protocol.

| Order | When it is used | What you do |
|---|---|---|
| Shelter | A hazard such as a tornado, earthquake or chemical release | Take the protective step named in the message |
| Secure | A threat outside the building | Everyone inside, outer doors locked, work goes on |
| Lockdown | A threat inside the building | Lock the room, lights off, out of sight, silent |
| Evacuate | People must move to another place | Leave by the route you are given |
| Stay at home | A disease outbreak or a long event | Limit trips. Shopping and exercise are still fine |

The first four rows follow the protocol's 2025 school guide. The last follows Ready.gov. Older plans say "lockout" for Secure. The protocol replaced that word in 2020.

An armed attacker is a special case. FEMA has a sheet for it in the same series, yet its first instruction is to run. Hiding comes second.

## What do you do in the first minutes?

**For toxic fumes, work from the outside in: people, doors, air systems, room, seal.** Here are the steps from Ready.gov and FEMA in one list:

1. Bring everyone and any pets inside.
2. Close and lock outside doors and windows.
3. Turn off fans, heating and air conditioning. Close vents and the fireplace damper.
4. Go to an inner room above ground, with as few openings as possible.
5. Seal doors, windows, vents and outlets with tape and plastic if local officials advise it.
6. Leave the tap water alone. FEMA says stored water is safer.
7. Listen, and stay until officials say it is over.

Steps 5 to 7 only work if the supplies are already in the house. FEMA tells you to bring your go-bag to the shelter spot for tornadoes, floods and hurricanes. Ready.gov adds duct tape, scissors and plastic for the room, so check a ready-made kit for those three and pack what is missing.

{{product:go-bag}}

You also need a way to hear the all-clear when the power is out. Ready.gov suggests a battery or hand-crank radio for exactly this case.

{{product:crank-radio}}

## How long does a shelter in place last?

**A short time for a tornado, a few hours for a chemical release, and at least 24 hours for nuclear fallout.** The end is an announcement, not a clock. Nobody should go outside to check.

| Hazard | FEMA's time | What ends it |
|---|---|---|
| Earthquake | As long as the shaking | The shaking stops. Expect aftershocks |
| Thunderstorm | The length of the storm | The storm has passed |
| Tornado | No fixed time | Forecasters and local officials |
| Chemical release | Should not last longer than a few hours | Local officials |
| Nuclear fallout | 24 hours | Officials, or a fire or collapse |
| Hurricane, flood | No fixed time | Local officials |

You may read "12 hours or less" for chemicals. That was in FEMA's May 2021 edition. The November 2021 edition says a few hours.

## How do you find out if there is an order near you?

**Look at the alert on your phone first, then at your county or city emergency management page.** Local officials write and send these messages. FEMA runs the system behind them but does not review or approve the text, so your county page is closer to the source than any national site.

| Alert | Code | What it asks |
|---|---|---|
| Shelter in Place Warning | SPW | Go in, close up, air systems off |
| Evacuation Immediate | EVI | Leave |
| Hazardous Materials Warning | HMW | Either one: evacuate for explosion or fire, shelter for toxic fumes |
| Civil Danger Warning | CDW | The text names the action |

If you want a place to go, that is a public shelter. Text SHELTER and your ZIP code to 43362, for example "SHELTER 01234."

Behind the message there is usually an incident command team that works with local officials. [How the Incident Command System works](/study-guides/fema-ics-nims/the-incident-command-system-ics-is) shows who does what, and [who handles the media at a scene](/study-guides/fema-ics-nims/at-the-incident-scene-who-handles-media-inquiries) explains where the official updates come from. More course answers are in the [FEMA ICS and NIMS study guides](/study-guides/fema-ics-nims).

{{figure:infographic}}

## Sources

- [FEMA, shelter-in-place pictogram guidance, ten hazards and three building types (May 2021), City of Lyons copy](https://www.cityoflyons.org/wp-content/uploads/2021/05/Fema-Shelter-in-Place-guidance-5-25-2021.pdf)
- FEMA, November 2021 sheets: [multistory buildings (UCCS copy)](https://dess.uccs.edu/sites/default/files/inline-files/Shelter%20in%20place%20Guidelines.pdf), [chemical hazard (New Jersey OEM copy)](https://www.nj.gov/njoem/plan-prepare/pdf/FEMA_shelter-in-place_guidance-chemical.pdf), [flooding (Los Angeles County copy)](https://www.pw.lacounty.gov/wmd/NFIP/documents/Shelter%20In%20Place%20for%20Flooding_Flash%20Flooding.pdf)
- [FEMA, official page for the pictogram guidance](https://www.fema.gov/node/shelter-place-pictogram-guidance)
- Ready.gov: [shelter](https://www.ready.gov/shelter), [hazardous materials](https://www.ready.gov/hazmat), [radiation](https://www.ready.gov/radiation), [tornadoes](https://www.ready.gov/tornadoes), [floods](https://www.ready.gov/floods), [earthquakes](https://www.ready.gov/earthquakes), [alerts](https://www.ready.gov/alerts)
- National Weather Service: [alert message descriptions](https://www.weather.gov/lub/nonweathercemdescriptions) and [what to do during a tornado](https://www.weather.gov/safety/tornado-during)
- [47 CFR 11.31, Emergency Alert System codes](https://www.law.cornell.edu/cfr/text/47/11.31)
- [San Francisco Health Officer Order C19-07 (March 16, 2020), EPA docket copy](https://yosemite.epa.gov/oa/eab_web_docket.nsf/Attachments%20By%20ParentFilingId/655BD1FC28D055FB852585300043AF6A/$FILE/Attachment%201%20-%20San%20Francisco%20Health%20Order%20C19-07.pdf)
- [I Love U Guys Foundation, Standard Response Protocol K12 guide, version 4.2](https://iloveuguys.org/downloads/SRP%20K12%202025%20Operational%20Guidance%20V4.2.pdf)

Last checked: January 1, 2027.
