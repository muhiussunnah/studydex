---
title: "What Does GVWR Mean? GVWR vs GCWR, GAWR and Curb Weight"
slug: "what-is-gvwr"
subject: "transportation-safety"
volume: 4400
publishAt: "2027-03-17T18:18:00.000Z"
updated: "2027-03-17"
answer: "GVWR means gross vehicle weight rating: the maximum loaded weight the manufacturer sets for one vehicle, including the vehicle itself, fuel, people and cargo. It is printed on the certification label at the driver's door, or on the left front side of a trailer. The rating never changes with the load. GCWR is the rating for truck and trailer together."
metaTitle: "What Does GVWR Mean? GCWR, GAWR and Curb Weight"
metaDescription: "GVWR is the most a vehicle may weigh fully loaded. Calculate payload left, truck and trailer weight, the 10,001 and 26,001 lb lines and the bridge formula."
products: ["tire-gauge", "dash-cam", "hi-vis-vest", "roadside-kit"]
figures:
  diagram: {alt: "Diagram of a truck with a GVWR of 14,000 pounds: 7,600 pounds empty weight, 3,000 pounds of people and cargo and 3,400 pounds of payload left. A table explains GVWR, GVW, GCWR, GAWR and curb weight and shows that ratings stay fixed while weights change", caption: "One example truck and the five weight terms. Sources: 49 CFR 390.5T, 567.4 and 571.3; example weights by StudyDex.", width: 1600, height: 900}
  infographic: {alt: "Infographic on GVWR: truck weight classes 3 to 8 from 10,001 to over 33,000 pounds, which number decides for safety rules, CDL, Interstate limits and skills test, bridge formula limits for common axle groups, and where to find the label on trucks and trailers", caption: "Weight classes, federal lines and Interstate axle limits in one place. Sources: 49 CFR 565.15, 567.4, 390.5T, 383.5 and 23 CFR 658.17.", width: 1200, height: 3148}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from 49 CFR 390.5T, 383.5 and 567.4, and the federal bridge formula in 23 CFR 658.17 and FHWA's bridge table."
  props: {"title": "GVWR, payload and bridge formula calculator", "prompt": "Check a loaded vehicle against its ratings, or check an axle group against the Interstate weight limit.", "inputs": [{"id": "mode", "label": "What do you want to check?", "default": "load", "options": [{"label": "My vehicle and trailer", "value": "load"}, {"label": "An axle group on the Interstate", "value": "axle"}]}, {"id": "gvwr", "label": "GVWR on the driver's door label", "unit": "lb", "min": 1000, "max": 100000, "placeholder": "14000", "showIf": "mode == \"load\""}, {"id": "empty", "label": "Empty weight of the vehicle, with fuel", "unit": "lb", "min": 500, "max": 60000, "placeholder": "7600", "showIf": "mode == \"load\"", "help": "A scale ticket is best. Curb weight from the maker is a second choice."}, {"id": "load", "label": "People, cargo and trailer tongue weight", "unit": "lb", "min": 0, "max": 80000, "emptyAs": 0, "placeholder": "0", "showIf": "mode == \"load\""}, {"id": "tgvwr", "label": "GVWR of the trailer", "unit": "lb", "min": 0, "max": 100000, "emptyAs": 0, "placeholder": "0", "showIf": "mode == \"load\"", "help": "Leave empty when you tow nothing."}, {"id": "tload", "label": "Trailer weight, loaded", "unit": "lb", "min": 0, "max": 100000, "emptyAs": 0, "placeholder": "0", "showIf": "mode == \"load\""}, {"id": "axles", "label": "Axles in the group", "whole": true, "min": 2, "max": 9, "placeholder": "5", "showIf": "mode == \"axle\""}, {"id": "feet", "label": "Distance from first to last axle of the group, in whole feet", "whole": true, "min": 4, "max": 120, "placeholder": "51", "showIf": "mode == \"axle\""}, {"id": "gross", "label": "Weight on this group, in pounds", "min": 0, "max": 200000, "emptyAs": 0, "placeholder": "0", "showIf": "mode == \"axle\"", "help": "Optional. Leave empty to see only the limit."}], "results": [{"id": "actual", "label": "Loaded weight of the vehicle (GVW)", "formula": "empty + load", "unit": "lb", "decimals": 0, "showIf": "mode == \"load\""}, {"id": "left", "label": "Payload left before the GVWR", "formula": "gvwr - empty - load", "unit": "lb", "decimals": 0, "showIf": "mode == \"load\"", "bands": [{"when": "value < 0", "badge": "Over the rating", "tone": "no", "text": "The loaded vehicle is heavier than the manufacturer allows. Take weight off, or use a vehicle with a higher rating."}, {"when": "value < gvwr * 0.05", "badge": "Almost full", "tone": "maybe", "text": "Less than 5 percent is left. Weigh the vehicle, and check each axle against its own rating."}, {"badge": "Within the rating", "tone": "yes", "text": "The total fits. Each axle still has its own limit, the GAWR, on the same label."}]}, {"id": "tleft", "label": "Room left in the trailer rating", "formula": "tgvwr - tload", "unit": "lb", "decimals": 0, "showIf": "mode == \"load\" and tgvwr > 0", "bands": [{"when": "value < 0", "badge": "Trailer overloaded", "tone": "no", "text": "The trailer weighs more than its own GVWR."}, {"badge": "Within the rating", "tone": "yes", "text": "Load it so the axles share the weight."}]}, {"id": "comb", "label": "Weight that counts for federal rules", "formula": "max(gvwr, empty + load) + max(tgvwr, tload)", "unit": "lb", "decimals": 0, "showIf": "mode == \"load\"", "note": "For truck and trailer, the higher of rating and actual weight, added together. A higher GCWR on the truck's certification label counts instead while you tow."}, {"id": "line", "label": "Federal weight lines", "formula": "if(max(gvwr, empty + load) >= 26001 or (max(gvwr, empty + load) + max(tgvwr, tload) >= 26001 and max(tgvwr, tload) > 10000), \"CDL weight\", if(max(gvwr, empty + load) + max(tgvwr, tload) >= 10001, \"Safety rule weight\", \"Below both lines\"))", "showIf": "mode == \"load\"", "bands": [{"when": "value == \"CDL weight\"", "badge": "26,001 lb line crossed", "tone": "no", "text": "In commerce, a driver of this vehicle needs a CDL (49 CFR 383.5). The federal safety rules apply too on interstate trips."}, {"when": "value == \"Safety rule weight\"", "badge": "10,001 lb line crossed", "tone": "maybe", "text": "In interstate commerce this is a commercial motor vehicle for the safety rules (49 CFR 390.5T). No CDL by weight."}, {"badge": "Under 10,001 lb", "tone": "yes", "text": "No federal rule by weight. Seats for 16 people or placarded hazmat can still make it a commercial vehicle."}]}, {"id": "limit", "label": "Interstate limit for this axle group", "formula": "if(feet <= 8, 34000, min(80000, axles * 20000, 500 * ceil((feet * axles / (axles - 1) + 12 * axles + 36) - 0.5)))", "unit": "lb", "decimals": 0, "showIf": "mode == \"axle\"", "bands": [{"when": "feet <= 8", "badge": "Tandem limit", "tone": "maybe", "text": "Axles more than 40 and up to 96 inches apart share the tandem limit of 34,000 lb."}, {"when": "axles == 4 and feet >= 36 and value < 68000", "badge": "Exception possible", "tone": "maybe", "text": "Two tandem pairs at least 36 feet apart, first to last axle, may carry 34,000 lb each, 68,000 lb together."}, {"when": "value == 80000", "badge": "80,000 lb cap", "tone": "maybe", "text": "The total stops at 80,000 lb on the Interstate System without a permit."}, {"when": "value == axles * 20000", "badge": "Single axle limit", "tone": "maybe", "text": "No axle may carry more than 20,000 lb, so the group stops here."}, {"badge": "Bridge formula", "tone": "maybe", "text": "Also check the shorter groups inside the vehicle, such as axles 1 to 3 and 2 to 5."}]}, {"id": "room", "label": "Room left on this axle group", "formula": "limit - gross", "unit": "lb", "decimals": 0, "showIf": "mode == \"axle\" and gross > 0", "bands": [{"when": "value < 0", "badge": "Over the limit", "tone": "no", "text": "Move weight, add an axle or increase the distance between the axles."}, {"badge": "Within the limit", "tone": "yes", "text": "State limits on other roads can differ."}]}], "url": "https://www.ecfr.gov/current/title-23/section-658.17", "urlLabel": "23 CFR 658.17 on eCFR", "footnote": "Study aid. Use the figures from your own labels and a scale. The bridge result follows FHWA's table, which rounds to 500 lb and rounds exact halves down. Some states have grandfathered higher limits."}
faq:
  - q: "Does GVWR include the trailer?"
    a: "No. The GVWR covers one vehicle only. A truck has its own GVWR and the trailer has another one on its own label. What does count toward the truck's GVWR is the part of the trailer that rests on the hitch, the tongue weight, because the truck's axles carry it. For truck and trailer together, look at the GCWR."
  - q: "Is GVWR the same as the weight of my truck?"
    a: "No. The rating is a limit, and your truck weighs less when it is empty. The actual weight at a given moment is the gross vehicle weight (GVW), which changes with fuel, people and cargo. A truck rated at 14,000 pounds may weigh 7,600 pounds empty and still carries the 14,000-pound rating."
  - q: "Where do I find the GVWR on a trailer?"
    a: "Look at the forward half of the left side. 49 CFR 567.4 requires the trailer label there, readable from outside without moving any part. If the plate is missing, ask the manufacturer with the vehicle identification number. Under federal guidance an officer may presume that a truck without a plate is over the 10,001 or 26,001 pound line when its size, configuration and actual weight point that way."
  - q: "Can I change the GVWR of my vehicle?"
    a: "Not by adding springs or tires yourself. Before the first sale, a business that alters a vehicle must add a label with the changed ratings (49 CFR 567.7). The federal label rules have no step for raising the number on a vehicle you already own, so ask the state vehicle office what it would accept before you spend money on parts."
  - q: "What is the difference between GVWR and payload?"
    a: "Payload is what is left for people and cargo. Subtract the empty weight with fuel from the GVWR: 14,000 minus 7,600 gives 6,400 pounds. Tongue weight of a trailer comes out of the same number. Accessories you add later, such as racks or a toolbox, reduce it too."
  - q: "What GVWR requires a CDL?"
    a: "A single vehicle of 26,001 pounds or more, by rating or actual weight, needs a CDL when it is used in commerce. For a combination the line is also 26,001 pounds, but only if the trailer is above 10,000 pounds. Vehicles with 16 or more seats or placarded hazmat need one at any weight."
  - q: "What is the bridge formula in simple words?"
    a: "It limits weight by how many axles carry it and how far apart they are. More axles and more distance allow more weight, because the load on a bridge is spread out. On the Interstate, five axles across 51 feet may carry the full 80,000 pounds, while the same five axles across 40 feet may carry 73,000."
---
## What does GVWR mean?

**GVWR stands for gross vehicle weight rating, the highest loaded weight the manufacturer allows for a single vehicle.** Federal rules define it as "the value specified by the manufacturer as the loaded weight of a single vehicle" (49 CFR 571.3). It covers everything: the vehicle, fuel, driver, passengers, cargo and the part of a trailer that rests on the hitch. The number is fixed when the vehicle is certified and does not move when you load or unload.

| Term | Full name | What it tells you | Changes with load? | Where you find it |
|---|---|---|---|---|
| GVWR | Gross vehicle weight rating | Limit for one vehicle | No | Certification label |
| GAWR | Gross axle weight rating | Limit for one axle | No | Certification label |
| GCWR | Gross combination weight rating | Limit for truck and trailer together | No | Maker's towing data, sometimes the label |
| GVW | Gross vehicle weight | What the vehicle weighs now | Yes | Scale ticket |
| Curb weight | Empty weight with full fluids | Starting point for payload | No | Maker's data |
| Payload | Load capacity | GVWR minus empty weight | Shrinks as you load | Your own subtraction |

A manufacturer cannot print a number that is too low for the vehicle. Under 49 CFR 567.4 the GVWR must be at least the unloaded weight, plus the rated cargo load, plus 150 pounds for every seat.

## What is the difference between GVWR and curb weight?

Curb weight is the empty vehicle, ready to drive. GVWR is the same vehicle at its maximum. The difference is your payload. A truck with a GVWR of 14,000 pounds that weighs 7,600 pounds empty can take 6,400 pounds. With 3,000 pounds of people and tools on board, 3,400 pounds are left.

{{figure:diagram}}

Three mistakes use up payload without anyone noticing. Drivers forget themselves and their passengers. They add a rack, a toolbox or a liftgate and keep using the brochure weight. And they load a trailer without counting tongue weight. A scale ticket with a full tank fixes all three, because it shows the real starting weight.

Each axle has its own limit as well. The label lists the GAWR together with a tire size, because the rating assumes those tires at the right pressure. For trucks under the federal safety rules, 49 CFR 393.75 also forbids running a tire above the load marked on its sidewall, or below the cold pressure that load needs. A gauge is the simplest way to check:

{{product:tire-gauge}}

## GVWR vs GCWR: what changes when you tow?

GCWR is the limit for the whole combination: truck, trailer and everything in them. The GVWR of the truck still applies to the truck, and the trailer has its own GVWR. You have to stay within all of them at the same time.

For the federal rules, GCWR has a second meaning. It is the higher of two figures: the GCWR on the truck's certification label, or the sum of truck and trailer, using ratings or actual weights, whichever gives more. The label value does not count while nothing is hooked up.

| Setup, example ratings | Sum | 10,001 lb line | 26,001 lb line |
|---|---|---|---|
| Pickup 9,000 lb, no trailer | 9,000 lb | Below | Below |
| Pickup 9,000 lb, trailer 3,000 lb | 12,000 lb | Crossed | Below |
| Truck 19,500 lb, trailer 6,000 lb | 25,500 lb | Crossed | Below |
| Truck 19,500 lb, trailer 9,900 lb | 29,400 lb | Crossed | No CDL, trailer is not over 10,000 lb |
| Truck 16,000 lb, trailer 14,000 lb | 30,000 lb | Crossed | Crossed, Class A |
| Truck 26,000 lb, loaded to 26,400 lb | 26,400 lb | Crossed | Crossed by actual weight, Class B |

The last row shows why a rating of 26,000 pounds is not a guarantee. Overload the truck and the actual weight decides. The license side of these lines is explained in [Class A vs Class B CDL](/study-guides/transportation-safety/class-a-vs-class-b-cdl).

## Why do 10,001 and 26,001 pounds matter?

At 10,001 pounds, a vehicle in interstate commerce becomes a commercial motor vehicle for the federal safety rules. At 26,001 pounds, the driver needs a CDL. Both lines look at the higher of rating and actual weight, and [the two federal CMV definitions](/study-guides/transportation-safety/what-is-a-commercial-motor-vehicle) treat trailers differently.

Which number counts depends on the question you ask:

| Question | Number that decides | Rule |
|---|---|---|
| Is my vehicle overloaded? | Scale weight against GVWR, and each axle against GAWR | Certification label, 49 CFR 567.4 |
| Do the federal safety rules apply? | Higher of rating and weight, truck plus trailer | 49 CFR 390.5T |
| Do I need a CDL? | Higher of rating and weight, plus the 10,000 lb trailer test | 49 CFR 383.5 |
| Which class is my skills test vehicle? | Rating only | 49 CFR 383.133(c)(3) |
| May I drive on the Interstate at this weight? | Scale weight by axle, axle group and total | 23 CFR 658.17 |

Once you are above the first line, the company usually needs a [USDOT number](/study-guides/transportation-safety/dot-number), and officers may weigh and inspect the vehicle. Our guide to the [DOT inspection levels](/study-guides/transportation-safety/dot-inspection) shows what they look at.

## What is the bridge formula?

The federal bridge formula limits how much weight a group of axles may carry on the Interstate. It is separate from the GVWR: you can be under the manufacturer's rating and still be too heavy for the axle spacing. The formula is W = 500 x [L x N / (N - 1) + 12 x N + 36], where L is the distance in feet between the first and last axle of the group and N is the number of axles.

| Axle group | Distance, first to last axle | Limit |
|---|---|---|
| Single axle | Not applicable | 20,000 lb |
| Tandem | Up to 8 feet | 34,000 lb |
| 3 axles | 20 feet | 51,000 lb |
| 4 axles | 35 feet | 65,500 lb |
| Two tandems | 36 feet or more | 68,000 lb |
| 5 axles | 40 feet | 73,000 lb |
| 5 axles | 51 feet | 80,000 lb |

Take the four-axle row. 35 x 4 / 3 is 46.67, plus 48, plus 36 makes 130.67. Times 500 that is 65,333 pounds, and the Federal Highway Administration table shows 65,500 after rounding to the nearest 500. Exact halves are rounded down.

The total stops at 80,000 pounds without a permit. Trucks powered mainly by battery or natural gas may weigh up to 2,000 pounds more, 82,000 at most (23 U.S.C. 127). States set their own limits on other roads.

## Where do you find the GVWR of a truck or trailer?

On cars, vans and trucks the certification label is on the driver's side: on the hinge pillar, the door-latch post or the edge of the door. On a trailer it is on the forward half of the left side. Read the line that starts with "GVWR", not the tire placard, which gives cold pressure and cargo capacity.

Do not take the number from the model name. A "one-ton" or "3500" badge covers several ratings, and body builders add their own label when they finish a truck in stages. On a truck the maker also codes the rating into positions 4 to 8 of the vehicle identification number, but you need the maker's key to read it. In the federal table of rating classes (49 CFR 565.15), Class 3 starts at 10,001 pounds and Class 7 at 26,001 pounds, exactly on the two lines above.

If you check labels and hitches at the roadside or on a busy lot, make sure other drivers see you:

{{product:hi-vis-vest}}

Weight also decides how you train: the [ELDT rules](/study-guides/transportation-safety/eldt) start with the same 26,001-pound classes. You can browse all related pages in the [transportation safety guides](/study-guides/transportation-safety).

{{figure:infographic}}

## Sources

- [49 CFR 571.3, Definitions (GVWR, GAWR, GCWR, curb weight)](https://www.ecfr.gov/current/title-49/section-571.3)
- [49 CFR 567.4, Certification label requirements](https://www.ecfr.gov/current/title-49/section-567.4)
- [49 CFR 393.75, Tires](https://www.ecfr.gov/current/title-49/section-393.75)
- [49 CFR 565.15, VIN content, Table II, GVWR classes](https://www.ecfr.gov/current/title-49/section-565.15)
- [49 CFR 390.5T](https://www.ecfr.gov/current/title-49/section-390.5T) and [49 CFR 383.5](https://www.ecfr.gov/current/title-49/section-383.5), GVWR and GCWR in the safety and CDL rules
- [23 CFR 658.17, Weight limits on the Interstate System](https://www.ecfr.gov/current/title-23/section-658.17)
- [23 U.S.C. 127, Vehicle weight limitations](https://www.law.cornell.edu/uscode/text/23/127)
- [Federal Highway Administration, Bridge Formula Weights](https://ops.fhwa.dot.gov/freight/publications/brdg_frm_wghts/index.htm)
- [Regulatory guidance on 383.5 and 390.5, Federal Register, April 4, 1997](https://www.govinfo.gov/content/pkg/FR-1997-04-04/pdf/FR-1997-04-04.pdf)

Last checked: January 1, 2027.
