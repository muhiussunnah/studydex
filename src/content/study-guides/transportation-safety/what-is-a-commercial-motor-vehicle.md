---
title: "What Is a Commercial Motor Vehicle? The Two Federal Definitions"
slug: "what-is-a-commercial-motor-vehicle"
subject: "transportation-safety"
volume: 9900
publishAt: "2027-02-17T17:58:00.000Z"
updated: "2027-02-17"
answer: "A commercial motor vehicle (CMV) is a truck, bus or combination used in commerce that crosses a federal weight, passenger or hazmat line. For the safety rules, the line is 10,001 pounds in interstate commerce (49 CFR 390.5T). For a CDL, it is 26,001 pounds, 16 seats including the driver, or placarded hazmat (49 CFR 383.5)."
metaTitle: "What Is a Commercial Motor Vehicle? 10,001 vs 26,001 lb"
metaDescription: "A commercial motor vehicle starts at 10,001 lb for federal safety rules and 26,001 lb for a CDL. See both definitions, a calculator and 11 worked cases."
products: ["roadside-kit", "dash-cam", "hi-vis-vest", "tire-gauge"]
figures:
  diagram: {alt: "Diagram comparing the two federal definitions of a commercial motor vehicle. Safety rules, 49 CFR 390.5T: interstate commerce only, 10,001 pounds or more, 9 or more seats for compensation or 16 or more without, or placarded hazmat. CDL rules, 49 CFR 383.5: any commerce, single vehicle 26,001 pounds or more, or a combination of 26,001 pounds with a trailer over 10,000 pounds, 16 or more seats, or placarded hazmat", caption: "One phrase, two federal tests. Sources: 49 CFR 390.5T and 383.5 (eCFR, December 29, 2026).", width: 1600, height: 900}
  infographic: {alt: "Infographic on commercial motor vehicles: weight bars for the 10,001 and 26,001 pound lines against a cargo van, pickup with trailer, box truck, hotshot rig and dump truck, a table of which rules follow each definition, everyday cases for a church van, church bus, shuttle and motorhome, and the exceptions for personal, government, farm and military use", caption: "The two weight lines, what each one triggers, and everyday cases. Sources: 49 CFR parts 382, 383, 390 and 391; federal guidance of April 4, 1997.", width: 1200, height: 3364}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the two federal definitions in 49 CFR 390.5T and 49 CFR 383.5, read on eCFR with text current to December 29, 2026."
  props: {"title": "Is my vehicle a commercial motor vehicle?", "prompt": "Enter the vehicle and the trip. You get both federal answers, because they can differ.", "inputs": [{"id": "truck", "label": "Truck, van or bus: GVWR or loaded weight, whichever is higher", "unit": "lb", "min": 500, "max": 150000, "placeholder": "14000"}, {"id": "trailer", "label": "Trailer: GVWR or loaded weight, whichever is higher", "unit": "lb", "min": 0, "max": 150000, "emptyAs": 0, "placeholder": "0", "help": "Leave empty when you tow nothing. Add two trailers together."}, {"id": "seats", "label": "Seats by original design, driver included", "whole": true, "min": 1, "max": 120, "default": 2, "help": "Taking seats out does not lower this number."}, {"id": "pay", "label": "Passengers carried for compensation?", "default": "no", "options": [{"label": "No, or no passengers", "value": "no"}, {"label": "Yes, directly or in a package price", "value": "yes"}]}, {"id": "hm", "label": "Hazmat load that needs placards?", "default": "no", "options": [{"label": "No", "value": "no"}, {"label": "Yes", "value": "yes"}]}, {"id": "trip", "label": "Where does the trip or the freight go?", "default": "inter", "options": [{"label": "Across a state line, or part of a trip that does", "value": "inter"}, {"label": "Starts and ends inside one state", "value": "intra"}]}, {"id": "use", "label": "What is the trip for?", "default": "biz", "options": [{"label": "Work, business or an organization", "value": "biz"}, {"label": "Personal, no pay and no business", "value": "own"}]}], "results": [{"id": "comb", "label": "Combined weight that counts", "formula": "truck + trailer", "unit": "lb", "decimals": 0}, {"id": "safety", "label": "Safety rules definition, 49 CFR 390.5T", "formula": "if(truck + trailer >= 10001 or (seats > 8 and pay == \"yes\") or seats > 15 or hm == \"yes\", if(use == \"own\", \"Over the line, personal trip\", if(trip == \"intra\", \"Over the line, one-state trip\", \"Commercial motor vehicle\")), \"Not a commercial motor vehicle\")", "bands": [{"when": "value == \"Over the line, personal trip\"", "badge": "Personal-use exception", "tone": "maybe", "text": "49 CFR 390.3T(f)(3) leaves out occasional transport of personal property by individuals, without pay and without a business behind it. Deducting the costs as a business expense, or a corporate sponsor, can end the exception. A state may still have its own rules."}, {"when": "value == \"Over the line, one-state trip\"", "badge": "State rules decide", "tone": "maybe", "text": "390.5T covers interstate commerce only. Your state applies its own version of these rules to trips inside the state, and its weight line may differ. Freight that started or will end in another state still counts as interstate."}, {"when": "value == \"Commercial motor vehicle\" and truck + trailer >= 10001", "badge": "Safety rules apply", "tone": "yes", "text": "{comb} reaches the 10,001 lb line. USDOT number, marking, driver qualification, hours of service and inspection rules follow, unless an exception in 390.3T fits."}, {"when": "value == \"Commercial motor vehicle\" and hm == \"yes\"", "badge": "Safety rules apply", "tone": "yes", "text": "Placarded hazmat makes a vehicle of any weight a CMV."}, {"when": "value == \"Commercial motor vehicle\" and seats > 15", "badge": "Safety rules apply", "tone": "yes", "text": "More than 15 seats, driver included, is enough even without pay."}, {"when": "value == \"Commercial motor vehicle\"", "badge": "Safety rules apply", "tone": "yes", "text": "More than 8 seats, driver included, plus compensation is enough. With 9 to 15 seats and only indirect pay, 390.3T(f)(6) removes most of the rules."}, {"badge": "Below every line", "tone": "no", "text": "Under 10,001 lb, no placarded hazmat, and not enough seats."}]}, {"id": "cdl", "label": "CDL definition, 49 CFR 383.5", "formula": "if(truck + trailer >= 26001 and trailer > 10000, if(use == \"own\", \"Class A size, personal trip\", \"Commercial motor vehicle, Class A\"), if(truck >= 26001, if(use == \"own\", \"Class B size, personal trip\", \"Commercial motor vehicle, Class B\"), if(seats >= 16 or hm == \"yes\", if(use == \"own\", \"Class C type, personal trip\", \"Commercial motor vehicle, Class C\"), \"Not a commercial motor vehicle\")))", "bands": [{"when": "value == \"Commercial motor vehicle, Class A\"", "badge": "CDL needed", "tone": "yes", "text": "The combination reaches 26,001 lb and the trailer is over 10,000 lb. This definition covers trips inside one state too."}, {"when": "value == \"Commercial motor vehicle, Class B\"", "badge": "CDL needed", "tone": "yes", "text": "The single vehicle reaches 26,001 lb and the trailer, if any, is 10,000 lb or less. Trips inside one state count too."}, {"when": "value == \"Commercial motor vehicle, Class C\"", "badge": "CDL needed", "tone": "yes", "text": "The weight is below the Class A and B lines, but 16 or more seats or placarded hazmat needs a Class C CDL with the matching endorsement."}, {"when": "value == \"Not a commercial motor vehicle\"", "badge": "No federal CDL", "tone": "no", "text": "No federal CDL is required for this vehicle. A state may still ask for a special class of license."}, {"badge": "Ask your state", "tone": "maybe", "text": "Federal guidance says the CDL rules do not reach recreational vehicles used strictly for non-business purposes, but a state may still require a CDL or a non-commercial heavy license."}]}], "url": "https://www.ecfr.gov/current/title-49/section-383.5", "urlLabel": "49 CFR 383.5 on eCFR", "footnote": "Study aid, not legal advice. Exceptions for government, farm, military, emergency and school bus use are not part of the calculator; the page covers them. The combined weight is the sum of the ratings or weights you enter. If the certification label of the truck shows a higher GCWR, that figure counts while you are towing."}
faq:
  - q: "Is a pickup truck a commercial motor vehicle?"
    a: "Usually not by itself. A pickup becomes one under the federal safety rules when it works in interstate commerce and its rating, or the sum of truck and trailer ratings, reaches 10,001 pounds. A 10,000-pound pickup with a 7,000-pound equipment trailer adds up to 17,000 pounds, so it counts even though the driver needs no CDL."
  - q: "Is an RV a commercial motor vehicle?"
    a: "Not when you use it for private trips. Federal guidance on 49 CFR 383.3 says the CDL rules do not apply to recreational vehicles used strictly for non-business purposes, and adds that a state may still require a CDL. Check your state's license classes if the motorhome or the combination is rated above 26,000 pounds."
  - q: "Is a 15-passenger van a commercial motor vehicle?"
    a: "It depends on payment. A van designed for 9 to 15 people, driver included, is a CMV under 49 CFR 390.5T only when passengers are carried for compensation across state lines. It never needs a CDL for its seats, because that line starts at 16. A 15-passenger van rated above 10,000 pounds also counts by weight."
  - q: "Do I need a CDL for every commercial motor vehicle?"
    a: "No. A CDL is tied to the 383.5 definition only: 26,001 pounds or more, 16 or more seats, or placarded hazmat. A 16,000-pound box truck in interstate freight is a CMV for safety rules, so hours of service and driver qualification rules can apply, but its driver uses an ordinary license."
  - q: "Is a rental box truck a commercial motor vehicle?"
    a: "For business freight across state lines, yes, once the rating reaches 10,001 pounds. A truck rated at exactly 26,000 pounds stays one pound below the CDL line, so read the label or ask the rental company. If you rent one to move your own household, the exception for occasional personal transport in 49 CFR 390.3T(f)(3) normally fits."
  - q: "What is the difference between 49 CFR 390.5 and 390.5T?"
    a: "They carry the same CMV definition. Section 390.5 has been suspended since January 2017 while parts of the Unified Registration System wait to take effect, and 390.5T is the temporary section in force. Many pages and even other rules still cite 390.5, so you will see both numbers for one definition."
---
## What is a commercial motor vehicle?

**A commercial motor vehicle is a vehicle used in commerce that reaches a weight, passenger or hazardous materials threshold set by federal rules.** There are two such definitions, and they do not match. The safety regulations use a line of 10,001 pounds. The commercial driver's license (CDL) rules use a line of 26,001 pounds. A 20,000-pound box truck is therefore a CMV for one set of rules and not for the other.

| Test | Safety rules: 49 CFR 390.5T | CDL rules: 49 CFR 383.5 |
|---|---|---|
| Trips covered | Interstate commerce | Interstate, foreign and one-state (intrastate) commerce |
| Single vehicle | Rated or weighing 10,001 lb or more | Rated or weighing 26,001 lb or more (Group B) |
| Truck and trailer | 10,001 lb or more together | 26,001 lb or more together, with a trailer over 10,000 lb (Group A) |
| Passengers for compensation | More than 8, driver included | 16 or more, driver included |
| Passengers without compensation | More than 15, driver included | 16 or more, driver included |
| Hazardous materials | Any quantity that requires placards | Any quantity that requires placards, or a listed select agent or toxin |

In both columns the higher figure counts: the manufacturer's rating or the actual weight. The driver is always one of the passengers in the seat count.

## Why are there two definitions of a CMV?

The two definitions come from two laws. Congress wrote the 10,001-pound test for the safety regulations in 49 U.S.C. 31132, and the 26,001-pound test for the license program in 49 U.S.C. 31301. The first decides which trucks, buses and companies follow the federal safety rules. The second decides which drivers need a CDL.

{{figure:diagram}}

You will see the safety definition cited as 390.5 or as 390.5T. The wording is the same. Section 390.5 has been suspended since January 2017, and the temporary section 390.5T is the one in force. The Federal Motor Carrier Safety Administration (FMCSA) repeats in Appendix A to part 390 that its thresholds "are not uniform", which is why a yes or no without a rule number is not a full answer.

## Which rules apply once a vehicle is a CMV?

Look at the definition each rule borrows. Rules in parts 390 to 396 follow the 10,001-pound test. The CDL, the drug testing program and entry-level driver training follow the 26,001-pound test.

| Rule | Where it is | Which CMV it means |
|---|---|---|
| Company registration and USDOT number | 49 CFR 390.19T | 390.5T |
| Name and USDOT number on the vehicle | 49 CFR 390.21T | 390.5T |
| Driver qualification and medical certificate | 49 CFR part 391 | 390.5T |
| Emergency equipment, windshield, cargo securement | 49 CFR part 393 | 390.5T |
| Hours of service | 49 CFR part 395 | 390.5T |
| Inspection, repair and maintenance | 49 CFR part 396 | 390.5T |
| CDL and learner's permit | 49 CFR part 383 | 383.5 |
| Drug testing program | 49 CFR part 382 | 383.5 |
| Entry-level driver training | 49 CFR part 380, subpart F | 383.5 |

Equipment is a good example of the first group. A truck under the safety rules must carry a rated fire extinguisher plus three reflective triangles or six fusees (49 CFR 393.95). A consumer roadside kit does not replace those items. It suits the van or pickup that stays below the line, where jumper cables and basic gear are your own choice:

{{product:roadside-kit}}

Cameras are covered too. A dash cam or other safety device on the inside of a CMV windshield must sit no more than 8.5 inches below the upper edge of the wiped area and no more than 7 inches above its lower edge, outside the driver's sight lines (49 CFR 393.60(e)).

{{product:dash-cam}}

## Is my vehicle a commercial motor vehicle?

Compare the rating, the seats, the load and the trip with both tests. The cases below use example ratings; the answer for your vehicle depends on its own label. The calculator at the top of this page runs the same comparison with your numbers.

| Vehicle and use | Safety rules (390.5T) | CDL (383.5) |
|---|---|---|
| Box truck rated 26,000 lb, freight across a state line | Yes | No, one pound short |
| Pickup 10,000 lb with 7,000 lb trailer, contractor in two states | Yes, 17,000 lb together | No |
| Hotshot rig: 14,000 lb truck, 14,000 lb trailer, interstate loads | Yes | Yes, Class A |
| Truck 26,000 lb with a trailer of exactly 10,000 lb | Yes | No, although the sum is 36,000 lb |
| Dump truck 33,000 lb, work inside one state only | State rules decide | Yes, Class B |
| Church van for 15 with no pay, under 10,001 lb | No | No |
| Church bus for 25 with no pay, across state lines | Yes | Yes, with passenger endorsement |
| Shuttle van for 12 with paying riders, across state lines | Yes | No |
| Cargo van with a placarded hazmat load, across state lines | Yes | Yes, Class C with hazmat endorsement |
| Motorhome 30,000 lb on a family trip | No, a personal trip | Not federally; ask your state |
| City snowplow 33,000 lb | Exempt as government transport | Yes, Class B |

The fourth row surprises people. Federal guidance answers that exact case: a 26,000-pound tractor with a 10,000-pound trailer is not a CMV under 383.5, because neither the single vehicle nor the trailer crosses its own line. For hazmat, the trigger is the placard, not the product name; see [what hazmat means and when placards are required](/study-guides/transportation-safety/what-is-hazmat).

## What is a non-commercial motor vehicle?

A non-commercial motor vehicle is one that misses every threshold, or is used outside commerce. The CDL rules call it a "non-CMV": any vehicle or combination not covered by the 383.5 definition. Size alone does not settle it, because several uses are carved out:

- **Personal transport.** The safety rules skip occasional transport of personal property by individuals, with no pay and no business purpose (390.3T(f)(3)). Federal guidance extends this to hauling horses, cars or boats to shows when the hobby is not run for profit and has no corporate sponsor.
- **Recreational vehicles.** No federal CDL when the use is strictly non-business. States may be stricter.
- **Government vehicles.** Federal, state and local government transport is outside most safety rules, but the driver still needs a CDL.
- **Farm vehicles.** A "covered farm vehicle" is free of the CDL, medical certificate, hours of service and inspection rules under 390.39. Above 26,001 pounds this holds in the state of registration, or across state lines within 150 air miles of the farm.
- **Military drivers.** States must exempt service members who drive for military purposes from the CDL.
- **Fire trucks and rescue vehicles.** Exempt from the safety rules during emergency work, and states may waive the CDL.

## How do you measure the weight and the seats?

Start with the gross vehicle weight rating (GVWR) on the manufacturer's label, usually in the driver's door area, and on the trailer's own plate. Then apply four rules from the definitions and the federal guidance.

1. **Add the ratings when you tow.** The combined rating is the higher of the GCWR on the truck's certification label or the sum of the ratings or actual weights. The truck's GCWR does not count while nothing is hooked up.
2. **Actual weight can win.** A van rated 9,900 pounds and loaded to 10,400 pounds has crossed the safety line.
3. **A missing plate does not help.** An officer may presume the rating from the size, configuration and actual weight of the vehicle.
4. **Seats mean original design.** Removing seats does not change what the vehicle was designed to carry, unless you convert it to a cargo vehicle.

## Can a state set a different weight line?

Yes, for trips that stay inside the state. 49 CFR 350.305 lets a state exempt vehicles below 26,001 pounds from its intrastate safety rules, except vehicles with placarded hazmat or 16 or more people. Texas uses that room: its rule covers intrastate vehicles above 26,000 pounds. Minnesota's commercial driver manual, by contrast, warns that vehicles above 10,000 pounds may fall under carrier rules. The CDL line does not move this way, because 383.5 already covers one-state trips.

"Inside the state" is about the shipment, not only your route. Freight that began or will end in another state is interstate commerce even if your leg never crosses the border. Drivers who pick up at ports have a further check to plan for, the [TWIC card for secure port areas](/study-guides/transportation-safety/what-is-a-twic-card). More guides on licenses, hazmat and vehicle rules are in the [transportation safety section](/study-guides/transportation-safety).

{{figure:infographic}}

## Sources

- [49 CFR 390.5T, Definitions (commercial motor vehicle, GVWR, GCWR, interstate commerce)](https://www.ecfr.gov/current/title-49/section-390.5T)
- [49 CFR 390.3T, General applicability and exceptions](https://www.ecfr.gov/current/title-49/section-390.3T)
- [49 CFR 383.5, Definitions for the CDL program](https://www.ecfr.gov/current/title-49/section-383.5) and [383.3, Applicability](https://www.ecfr.gov/current/title-49/section-383.3)
- [49 CFR 382.103, who is covered by the testing program](https://www.ecfr.gov/current/title-49/section-382.103)
- [49 CFR 350.305, Allowable variances for state intrastate rules](https://www.ecfr.gov/current/title-49/section-350.305)
- [49 CFR 390.39, Covered farm vehicles](https://www.ecfr.gov/current/title-49/section-390.39)
- [49 CFR 393.60 and 393.95, windshield devices and emergency equipment](https://www.ecfr.gov/current/title-49/part-393)
- [49 CFR part 390, Appendix A, applicability to passenger carriers](https://www.ecfr.gov/current/title-49/part-390/appendix-Appendix%20A%20to%20Part%20390)
- [49 U.S.C. 31132](https://www.law.cornell.edu/uscode/text/49/31132) and [49 U.S.C. 31301](https://www.law.cornell.edu/uscode/text/49/31301), the two statutory definitions
- [Regulatory Guidance for the Federal Motor Carrier Safety Regulations, 62 FR 16370 (April 4, 1997), questions on 383.3, 383.5, 390.3 and 390.5](https://www.govinfo.gov/content/pkg/FR-1997-04-04/pdf/FR-1997-04-04.pdf)
- [37 Texas Administrative Code 4.11, intrastate applicability](https://www.law.cornell.edu/regulations/texas/37-Tex-Admin-Code-SS-4-11)
- [Minnesota Commercial Driver's Manual, Part A (archived copy, Minnesota Legislative Reference Library)](https://www.lrl.mn.gov/docs/2026/other/261434.pdf)

Last checked: January 1, 2027.
