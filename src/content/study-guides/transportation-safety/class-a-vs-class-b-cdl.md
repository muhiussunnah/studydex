---
title: "Class A vs Class B CDL: Differences, Class C and Endorsements"
slug: "class-a-vs-class-b-cdl"
subject: "transportation-safety"
volume: 14800
publishAt: "2027-03-05T20:32:00.000Z"
updated: "2027-03-05"
answer: "A Class A CDL covers combinations of 26,001 pounds or more when the trailer is rated above 10,000 pounds. A Class B CDL covers a single vehicle of 26,001 pounds or more, alone or towing 10,000 pounds or less. Class A holders may also drive Class B and C vehicles. Class C is for smaller vehicles with 16 or more seats or placarded hazmat."
metaTitle: "Class A vs Class B CDL: Trailer Weight Is the Difference"
metaDescription: "Class A and Class B CDL start at the same 26,001 lb. A trailer over 10,000 lb decides. Find your class, endorsements and restriction codes with the tool."
products: ["dash-cam", "tire-gauge", "hi-vis-vest", "roadside-kit"]
figures:
  diagram: {alt: "Diagram comparing CDL Class A, B and C. Class A: 26,001 pounds or more together with a trailer over 10,000 pounds, for example tractor-trailers. Class B: single vehicle of 26,001 pounds or more with a trailer of 10,000 pounds or less, for example dump trucks and large buses. Class C: below those lines with 16 or more seats or placarded hazmat", caption: "The three CDL groups and what each one lets you drive. Source: 49 CFR 383.91 (eCFR, December 29, 2026).", width: 1600, height: 900}
  infographic: {alt: "Infographic on CDL endorsements and restrictions: which tests the T, P, N, H, S and X endorsements need, which test vehicle leads to the L, Z, E, O, M and N restriction codes, how each code is removed, and the licence class of six common vehicles", caption: "Endorsement letters, restriction codes and how to avoid them. Sources: 49 CFR 383.93, 383.95, 383.135 and 383.153.", width: 1200, height: 3442}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from 49 CFR 383.5, 383.91, 383.93, 383.95 and 383.153, read on eCFR with text current to December 29, 2026."
  props: {"title": "CDL class, endorsement and restriction finder", "prompt": "Describe the vehicle you will drive for work and the vehicle you will use for the skills test.", "inputs": [{"id": "truck", "label": "Truck or bus: GVWR or loaded weight, whichever is higher", "unit": "lb", "min": 1000, "max": 150000, "placeholder": "33000"}, {"id": "trailer", "label": "Trailer: GVWR or loaded weight, whichever is higher", "unit": "lb", "min": 0, "max": 150000, "emptyAs": 0, "placeholder": "0", "help": "Leave empty when you tow nothing. Add two trailers together."}, {"id": "multi", "label": "How many trailers?", "default": "one", "showIf": "trailer > 0", "options": [{"label": "One", "value": "one"}, {"label": "Two or three", "value": "more"}]}, {"id": "seats", "label": "Seats by design, driver included", "whole": true, "min": 1, "max": 120, "default": 2}, {"id": "kids", "label": "Students on school trips?", "default": "no", "showIf": "seats >= 16", "options": [{"label": "No", "value": "no"}, {"label": "Yes, home, school or school events", "value": "yes"}]}, {"id": "tank", "label": "Bulk liquid or gas in tanks?", "default": "no", "help": "Yes when a tank holds more than 119 gallons and all tanks together hold 1,000 gallons or more.", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}]}, {"id": "hm", "label": "Hazmat load that needs placards?", "default": "no", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}]}, {"id": "brakes", "label": "Brakes of the test vehicle", "default": "air", "options": [{"label": "Full air brakes", "value": "air"}, {"label": "Air over hydraulic", "value": "mix"}, {"label": "No air brakes", "value": "none"}]}, {"id": "gear", "label": "Transmission of the test vehicle", "default": "auto", "options": [{"label": "Automatic or automated", "value": "auto"}, {"label": "Manual, with a clutch you operate", "value": "manual"}]}, {"id": "hitch", "label": "Trailer connection of the test vehicle", "default": "fifth", "showIf": "trailer > 10000", "options": [{"label": "Fifth wheel", "value": "fifth"}, {"label": "Pintle hook, ball or other", "value": "other"}]}], "results": [{"id": "cls", "label": "Your license class", "formula": "if(truck + trailer >= 26001 and trailer > 10000, \"Class A CDL\", if(truck >= 26001, \"Class B CDL\", if(seats >= 16 or hm == \"yes\", \"Class C CDL\", \"No CDL needed\")))", "bands": [{"when": "value == \"Class A CDL\"", "badge": "Class A", "tone": "yes", "text": "26,001 lb or more together, with a trailer over 10,000 lb. With the right endorsements it also covers Class B and C vehicles."}, {"when": "value == \"Class B CDL\"", "badge": "Class B", "tone": "yes", "text": "The single vehicle reaches 26,001 lb and the trailer, if any, is 10,000 lb or less. It also covers Class C vehicles."}, {"when": "value == \"Class C CDL\"", "badge": "Class C", "tone": "yes", "text": "Below the weight lines, but 16 or more seats or placarded hazmat still needs a CDL."}, {"badge": "Below the CDL line", "tone": "no", "text": "None of the three federal groups fits. Your state may still use its own class for this vehicle."}]}, {"id": "t", "label": "T endorsement", "formula": "\"Doubles and triples\"", "showIf": "cls != \"No CDL needed\" and trailer > 10000 and multi == \"more\"", "bands": [{"badge": "Knowledge test", "tone": "maybe", "text": "Two or three trailers behind a Class A power unit need the T endorsement."}]}, {"id": "p", "label": "P endorsement", "formula": "\"Passenger\"", "showIf": "seats >= 16", "bands": [{"badge": "Knowledge and skills test", "tone": "maybe", "text": "Take the skills test in a bus of the class you will drive, or the license is limited to smaller buses."}]}, {"id": "s", "label": "S endorsement", "formula": "\"School bus\"", "showIf": "seats >= 16 and kids == \"yes\"", "bands": [{"badge": "Knowledge and skills test", "tone": "maybe", "text": "It comes on top of P, not in place of it."}]}, {"id": "n", "label": "N endorsement", "formula": "\"Tank vehicle\"", "showIf": "cls != \"No CDL needed\" and tank == \"yes\" and hm == \"no\"", "bands": [{"badge": "Knowledge test", "tone": "maybe", "text": "Portable tanks on a flatbed count when they reach the two gallon limits. An empty storage tank carried as cargo does not."}]}, {"id": "h", "label": "H endorsement", "formula": "\"Hazardous materials\"", "showIf": "hm == \"yes\" and tank == \"no\"", "bands": [{"badge": "Knowledge test and TSA check", "tone": "maybe", "text": "Entry-level hazmat training comes before the knowledge test."}]}, {"id": "x", "label": "X endorsement", "formula": "\"Tank vehicle and hazmat\"", "showIf": "hm == \"yes\" and tank == \"yes\"", "bands": [{"badge": "Two knowledge tests and TSA check", "tone": "maybe", "text": "X is the single code for N and H together."}]}, {"id": "rb", "label": "Brake restriction after this test", "formula": "if(brakes == \"none\", \"L\", if(brakes == \"mix\", \"Z\", \"None\"))", "showIf": "cls != \"No CDL needed\"", "bands": [{"when": "value == \"L\"", "badge": "Code L", "tone": "no", "text": "No vehicle with any air brakes. Failing the air brake knowledge test has the same effect."}, {"when": "value == \"Z\"", "badge": "Code Z", "tone": "no", "text": "No vehicle with full air brakes. Air over hydraulic stays allowed."}, {"badge": "No brake code", "tone": "yes", "text": "You also have to pass the air brake knowledge test."}]}, {"id": "rg", "label": "Transmission restriction after this test", "formula": "if(gear == \"auto\", \"E\", \"None\")", "showIf": "cls != \"No CDL needed\"", "bands": [{"when": "value == \"E\"", "badge": "Code E", "tone": "no", "text": "No commercial vehicle with a manual transmission until you pass a modified skills test in one."}, {"badge": "No transmission code", "tone": "yes", "text": "You may drive manual and automatic."}]}, {"id": "ro", "label": "Trailer connection restriction", "formula": "if(hitch == \"other\", \"O\", \"None\")", "showIf": "cls == \"Class A CDL\"", "bands": [{"when": "value == \"O\"", "badge": "Code O", "tone": "no", "text": "No tractor-trailer with a fifth wheel. Removing it means all three skills tests again."}, {"badge": "No connection code", "tone": "yes", "text": "You may drive fifth-wheel tractor-trailers."}]}], "url": "https://www.ecfr.gov/current/title-49/section-383.91", "urlLabel": "49 CFR 383.91 on eCFR", "footnote": "Study aid for business use, not legal advice. States may add their own classes, endorsement letters and restriction codes. Military, farm, fire and snow removal drivers can fall under exceptions in 49 CFR 383.3."}
faq:
  - q: "Can you drive a Class B vehicle with a Class A CDL?"
    a: "Yes. 49 CFR 383.91 lets a Class A driver operate Group B and Group C vehicles, as long as the license carries the endorsements those vehicles need. A Class A driver without the P endorsement still cannot drive a city bus. It does not work the other way: a Class B license never covers a Class A combination."
  - q: "Is a dump truck Class A or Class B?"
    a: "A dump truck rated at 26,001 pounds or more is Class B by itself, or with a trailer of 10,000 pounds or less. It becomes Class A when you hook up an equipment trailer rated above 10,000 pounds. Smaller dump trucks of 26,000 pounds or less need no CDL unless they carry placarded hazmat."
  - q: "Can you pull a trailer with a Class B CDL?"
    a: "Yes, up to 10,000 pounds GVWR. The trailer's rating counts even when it is empty, and its actual weight counts if that is higher. A trailer rated 10,001 pounds behind a heavy truck already makes the combination Class A."
  - q: "Is a Class C CDL the same as a regular Class C license?"
    a: "No. California, for example, calls its ordinary car license Class C. A Class C commercial driver's license is a different document for vehicles below the Class A and B weight lines that carry 16 or more people, driver included, or placarded hazardous materials. Check whether your card says commercial."
  - q: "How do I upgrade from Class B to Class A?"
    a: "Pass the combination vehicles knowledge test to get a Class A learner's permit, complete Class A entry-level driver training from a registered provider, then pass the three skills tests in a Class A vehicle. The permit must be at least 14 days old before the skills test. Federal rules set a shorter theory curriculum for this upgrade."
  - q: "Which CDL endorsement needs a background check?"
    a: "Hazmat (H), and therefore the combined tank and hazmat code X. The Transportation Security Administration runs a security threat assessment before the state may issue, renew or transfer the endorsement, and it has to be renewed at least every five years. The other endorsements only need tests."
  - q: "What does the E restriction mean on a CDL?"
    a: "It means you took the skills test in an automatic and may not drive a commercial vehicle with a manual transmission. Any transmission without a driver-operated clutch counts as automatic. To remove the code you take a modified skills test in a manual vehicle, not the complete test."
---
## What is the difference between a Class A and a Class B CDL?

**The difference is the trailer.** Both classes start at 26,001 pounds. If the trailer is rated above 10,000 pounds and truck and trailer together reach 26,001, you need Class A. If one vehicle reaches 26,001 pounds and tows nothing, or tows 10,000 pounds or less, you need Class B. Class A is the wider license, because it also covers Class B and Class C vehicles.

| | Class A | Class B | Class C |
|---|---|---|---|
| Federal name | Combination vehicle, Group A | Heavy straight vehicle, Group B | Small vehicle, Group C |
| Weight line | 26,001 lb or more together | 26,001 lb or more for one vehicle | Below the A and B lines |
| Trailer | Over 10,000 lb | None, or 10,000 lb or less | None that would make it Group A |
| Why the CDL applies | Weight | Weight | 16 or more seats, or placarded hazmat |
| Common vehicles | Tractor-trailer, hotshot rig, truck with heavy equipment trailer | Dump truck, city bus, large straight truck | Small shuttle bus, van with placarded load |
| May also drive | Class B and C | Class C | Class C only |
| Extra knowledge test | Combination vehicles | None for the class itself | P or H, whichever applies |

The rating (GVWR) and the actual weight both count, and the higher figure decides. These are also the lines that make a vehicle a CMV for the license rules; the safety rules use a lower line, as the guide to [what a commercial motor vehicle is](/study-guides/transportation-safety/what-is-a-commercial-motor-vehicle) shows.

## Which CDL class do I need for my vehicle?

Start with the trailer, then the truck, then the seats and the load. The table applies 49 CFR 383.91 to example ratings. Read the label on your own vehicle before you decide, since one model can be sold with several ratings.

{{figure:diagram}}

| Vehicle | Example rating | Class | Endorsement |
|---|---|---|---|
| Tractor and semitrailer | 80,000 lb together | A | None for dry freight |
| Tractor with two trailers | 80,000 lb together | A | T |
| Pickup or medium truck with a flatbed trailer | 14,000 lb + 14,000 lb | A | None |
| Dump truck | 33,000 lb | B | None |
| Dump truck with equipment trailer | 33,000 lb + 14,000 lb | A | None |
| Tractor with a light trailer | 26,000 lb + 10,000 lb | No CDL | None |
| Concrete mixer | 66,000 lb | B | None, by federal guidance |
| City bus or articulated coach | 40 or more seats, over 26,000 lb | B | P |
| School bus | 30,000 lb, 72 seats | B | P and S |
| Airport shuttle | 14,000 lb, 20 seats | C | P |
| Fuel delivery truck | 33,000 lb, 2,800-gallon tank | B | X (tank and hazmat) |

Two rows look odd and are correct. A 26,000-pound tractor with a 10,000-pound trailer adds up to 36,000 pounds and still needs no CDL, because neither part crosses its own line. A ready-mix concrete truck needs no tank endorsement, because federal guidance answers that question with a plain no.

## What is a Class C license, and who needs a Class C CDL?

A Class C CDL is for vehicles below the weight lines that carry 16 or more people, driver included, or hazardous materials that need placards. It is a narrow license, and it always comes with an endorsement, usually P or H.

The confusion comes from state car licenses. California gives its ordinary, non-commercial license the name Class C, so a job advertisement that asks for a "Class C license" may mean either one. Ask the employer whether the vehicle carries passengers or placarded freight. If it does not, and it is rated at 26,000 pounds or less, no federal CDL is involved.

Shuttle and delivery drivers step out next to traffic many times a day, and other road users have to see them. A bright vest in the cab costs little and is on in seconds:

{{product:hi-vis-vest}}

## What are the CDL endorsements?

There are five endorsement types in 49 CFR 383.93, plus the letter X for two of them together. Each one is a separate knowledge test, and two of them also need a skills test.

| Code | Endorsement | Tests | Allowed on a permit? |
|---|---|---|---|
| T | Double and triple trailers | Knowledge | No |
| P | Passenger, 16 or more seats | Knowledge and skills | Yes, without passengers |
| N | Tank vehicle | Knowledge | Yes, with an empty tank |
| H | Hazardous materials | Knowledge, plus TSA threat assessment | No |
| S | School bus | Knowledge and skills | Yes, without passengers |
| X | Tank vehicle and hazmat | Both knowledge tests, plus TSA | No |

A tank vehicle carries liquid or gas in tanks of more than 119 gallons each, with 1,000 gallons or more in total. That can include portable tanks strapped to a flatbed. The hazmat endorsement follows the placard; the guide to [hazmat and placards](/study-guides/transportation-safety/what-is-hazmat) shows when one is needed. Under 49 CFR 383.141 a state may also accept a valid [TWIC card](/study-guides/transportation-safety/what-is-a-twic-card) in place of the separate TSA clearance.

The knowledge tests cover checks you will do every day, such as tire pressure and tread. A gauge that reads high enough for truck tires turns that chapter into practice:

{{product:tire-gauge}}

## What do the CDL restriction codes mean?

Restrictions are limits the state must print on the license, and most of them come from the vehicle you bring to the skills test. Test in the wrong truck and you can pass everything and still be barred from the job you wanted.

| Code | What you may not drive | What causes it | How to remove it |
|---|---|---|---|
| L | Vehicles with any air brakes | No air brakes on the test vehicle, or air brake knowledge test failed | Modified skills test, air brake pre-trip and knowledge test |
| Z | Vehicles with full air brakes | Air-over-hydraulic brakes on the test vehicle | Same as L |
| E | Manual transmission | Any transmission without a driver-operated clutch | Modified skills test in a manual |
| O | Fifth-wheel tractor-trailers | Pintle hook or other connection in the Class A test | All three skills tests again |
| M | Class A passenger vehicles | P skills test in a Class B bus | P skills test in a Class A bus |
| N | Class A and B passenger vehicles | P skills test in a Class C bus | P skills test in the larger bus |
| K | Trips outside your state | You certified intrastate driving only | New certification with the state |
| V | Nothing by itself | Marks a medical variance on record | Depends on the variance |

States may add codes of their own, as long as the card explains them. The removal steps for M and N follow from how the code is earned, since 383.135 describes only L, Z, E and O; ask your state for its exact procedure.

## Should you get a Class A or a Class B CDL?

Choose Class A if you want one license that covers tractor-trailers and everything below them. Choose Class B if the job is a straight truck or a bus and you do not plan to pull heavy trailers. The rules point to three practical differences:

1. **Test vehicle.** You need a combination of 26,001 pounds or more for the Class A skills test. A heavy pickup with a pintle or ball hitch trailer can qualify by weight, but it brings the O restriction.
2. **Knowledge tests.** Class A adds the combination vehicles test. Failing it means no Class A permit.
3. **Training.** First-time Class A and Class B applicants both need entry-level driver training. The Class A curriculum adds coupling, uncoupling and combination handling.

Nothing federal says you must start with Class B. If Class A is the goal, going straight there saves a second round of permit, training and skills tests. You can see the style of the written questions in the [CDL permit practice test](/study-guides/transportation-safety/cdl-permit-test-questions).

A recorder on the windshield helps new drivers of either class to review lane position and following distance after a shift:

{{product:dash-cam}}

The class only covers the driver. The company also needs a [USDOT number](/study-guides/transportation-safety/dot-number) in most interstate work, and other vehicle rules are collected in the [transportation safety guides](/study-guides/transportation-safety).

{{figure:infographic}}

## Sources

- [49 CFR 383.91, Commercial motor vehicle groups](https://www.ecfr.gov/current/title-49/section-383.91)
- [49 CFR 383.93, Endorsements](https://www.ecfr.gov/current/title-49/section-383.93)
- [49 CFR 383.95, Restrictions](https://www.ecfr.gov/current/title-49/section-383.95)
- [49 CFR 383.135, Passing knowledge and skills tests](https://www.ecfr.gov/current/title-49/section-383.135) and [383.153, codes on the license](https://www.ecfr.gov/current/title-49/section-383.153)
- [49 CFR 383.5, Definitions (tank vehicle, school bus, manual transmission)](https://www.ecfr.gov/current/title-49/section-383.5)
- [49 CFR 383.141, TSA approval for the hazmat endorsement](https://www.ecfr.gov/current/title-49/section-383.141)
- [Regulatory guidance on 383.5, 383.91, 383.93 and 383.95, Federal Register, April 4, 1997](https://www.govinfo.gov/content/pkg/FR-1997-04-04/pdf/FR-1997-04-04.pdf)
- [Minnesota Commercial Driver's Manual with the AAMVA model text (archived copy)](https://www.lrl.mn.gov/docs/2026/other/261434.pdf)
- [California DMV, Driver's licenses (non-commercial Class C)](https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/driver-licenses-dl/)

Last checked: January 1, 2027.
