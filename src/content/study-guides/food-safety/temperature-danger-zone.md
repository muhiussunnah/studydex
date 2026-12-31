---
title: "Food Danger Zone: Temperatures, Time Limits and a Quick Checker"
slug: "temperature-danger-zone"
subject: "food-safety"
volume: 8100
publishAt: "2027-03-01T22:09:00.000Z"
updated: "2027-03-01"
answer: "The food danger zone is 41°F to 135°F (5°C to 57°C) in the FDA Food Code, the model rule for restaurants and stores. USDA tells people at home 40°F to 140°F. Bacteria grow fast inside this range. Keep cold food at 41°F or below, hot food at 135°F or above, and limit the time in between."
metaTitle: "Food Danger Zone: Temperature Range and Time Limits"
metaDescription: "The food danger zone is 41°F to 135°F in the FDA Food Code and 40°F to 140°F in USDA home advice. Check a temperature and time to keep, reheat or discard."
products: ["fridge-thermometer", "cube-timer", "index-cards"]
figures:
  diagram: {alt: "Temperature scale from 0 to 200 degrees Fahrenheit with four bars: FDA Food Code 41 to 135, USDA home advice 40 to 140, New York State food service rule 45 to 140, and near ideal for bacteria 70 to 125. Below: 135 is the hot holding limit, cooling food must pass 70 within 2 hours, and reheat to 165 within 2 hours", caption: "Three official ranges side by side. Compiled by StudyDex from the FDA Food Code 2026, USDA and New York State rules.", width: 1600, height: 900}
  infographic: {alt: "Food danger zone infographic: 41 to 135 degrees Fahrenheit for food businesses and 40 to 140 at home; hours until bacteria grow tenfold, from 81.8 hours at 45 degrees to 3 hours at 95 degrees; three cooling steps from 135 to 70 to 41 degrees; time limits of 4, 6, 2 and 1 hours; and a warning that reheating cannot destroy some toxins", caption: "Growth times come from the model table in Annex 3 of the FDA Food Code 2026.", width: 1200, height: 3496}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the FDA Food Code 2026 (3-403.11, 3-501.14, 3-501.16, 3-501.19 and Annex 5) and the USDA Danger Zone fact sheet."
  props: {"title": "Keep, reheat or discard?", "prompt": "Measure the food in its thickest part. Then enter the temperature and the time.", "inputs": [{"id": "place", "label": "What is happening to the food?", "options": [{"label": "Business: cold holding", "value": "cold"}, {"label": "Business: hot holding", "value": "hot"}, {"label": "Business: cooling cooked food", "value": "cool"}, {"label": "Business: reheating for hot holding", "value": "reheat"}, {"label": "At home or at a picnic", "value": "home"}], "default": "hot"}, {"id": "temp", "label": "Food temperature", "unit": "°F", "min": 0, "max": 250, "placeholder": "For example 128"}, {"id": "hours", "label": "Hours so far", "min": 0, "max": 24, "placeholder": "For example 1.5", "help": "Holding and home: time outside the safe range. Cooling: time since 135°F. Reheating: time since you started."}, {"id": "air", "label": "Air temperature around the food", "options": [{"label": "90°F or cooler", "value": "mild"}, {"label": "Above 90°F", "value": "hot"}], "default": "mild", "showIf": "place == \"home\""}], "checks": [{"when": "place == \"cold\" and temp > 135", "text": "That is hot food. Choose hot holding."}], "results": [{"id": "coldover", "label": "Degrees above the cold limit of 41°F", "formula": "max(temp - 41, 0)", "decimals": 0, "unit": "°F", "showIf": "place == \"cold\"", "bands": [{"when": "temp <= 41", "badge": "Keep", "tone": "yes", "text": "{temp} is inside the Food Code limit for cold food (3-501.16). Check it again on your normal schedule."}, {"when": "hours > 6 or (hours > 4 and temp > 70)", "badge": "Discard", "tone": "no", "text": "It is past every time limit in the Food Code (3-501.19). Do not taste it to check."}, {"when": "hours > 4", "badge": "Discard, with one exception", "tone": "no", "text": "Past 4 hours the food may stay only under a written 6-hour plan: it started at 41°F or below, never passed 70°F and carries a time mark (3-501.19)."}, {"badge": "Act now", "tone": "maybe", "text": "Too warm for cold holding. Chill it to 41°F at once and tell the person in charge. Time alone may control it for up to 4 hours, but only under a written plan with a time mark (3-501.19)."}]}, {"id": "hotunder", "label": "Degrees below the hot limit of 135°F", "formula": "max(135 - temp, 0)", "decimals": 0, "unit": "°F", "showIf": "place == \"hot\"", "bands": [{"when": "temp >= 140", "badge": "Keep", "tone": "yes", "text": "{temp} passes the Food Code limit of 135°F and the 140°F that USDA and New York State use."}, {"when": "temp >= 135", "badge": "Keep under the Food Code", "tone": "yes", "text": "{temp} passes the Food Code (3-501.16). It is below 140°F, so it would fail in a place such as New York State that still uses the older number."}, {"when": "hours > 4", "badge": "Discard", "tone": "no", "text": "More than 4 hours below 135°F is past the Food Code time limit (3-501.19). The exception is a whole roast cooked by the Food Code chart, which may be held at 130°F."}, {"when": "temp >= 130", "badge": "Act now", "tone": "maybe", "text": "Only whole roasts cooked by the Food Code chart may be held at 130°F. For anything else, tell the person in charge and get it back above 135°F quickly."}, {"badge": "Act now", "tone": "maybe", "text": "Too cool for hot holding. Tell the person in charge. The usual choices are a fast reheat to 165°F, or serving it within 4 hours if a written time plan covers it. If nobody knows how long it has been out, throw it away."}]}, {"id": "coolleft", "label": "Hours left to the next cooling deadline", "formula": "max(if(temp > 70, 2, 6) - hours, 0)", "decimals": 1, "unit": "h", "showIf": "place == \"cool\"", "bands": [{"when": "temp > 70 and hours > 2", "badge": "Discard", "tone": "no", "text": "Cooked food has to fall from 135°F to 70°F in the first 2 hours. FDA guidance says to throw it away when it misses that point."}, {"when": "temp > 41 and hours > 6", "badge": "Discard", "tone": "no", "text": "Cooked food has to reach 41°F within 6 hours in total. FDA guidance says to throw it away when it is still warmer."}, {"when": "temp > 70", "badge": "Keep cooling", "tone": "maybe", "text": "Next target: 70°F by the 2-hour mark. If it is too slow, reheat it to 165°F for 15 seconds and start again with a faster method, such as thinner portions or an ice bath."}, {"when": "temp > 41", "badge": "Keep cooling", "tone": "maybe", "text": "Next target: 41°F by hour 6. This only counts if the food was at 70°F or below when 2 hours had passed."}, {"badge": "Cooled", "tone": "yes", "text": "It is at 41°F or below. It is safe to store if it also passed 70°F within the first 2 hours. Put the date on it."}]}, {"id": "heatgap", "label": "Degrees still to go to 165°F", "formula": "max(165 - temp, 0)", "decimals": 0, "unit": "°F", "showIf": "place == \"reheat\"", "bands": [{"when": "hours > 2", "badge": "Over the time limit", "tone": "no", "text": "Reheating may take 2 hours at most, counted from 41°F (3-403.11). Ask the person in charge. Next time use a stove, oven or steamer, not the steam table."}, {"when": "temp >= 165", "badge": "Ready to hold", "tone": "yes", "text": "Keep it at 165°F for 15 seconds, then hold it at 135°F or above."}, {"when": "temp >= 135", "badge": "Keep heating", "tone": "maybe", "text": "Enough only for food from a sealed package made in an inspected plant. Food you cooked and cooled yourself has to reach 165°F."}, {"badge": "Keep heating", "tone": "maybe", "text": "All parts have to reach 165°F before 2 hours are up. Stir it, and in a microwave cover it and let it stand for 2 minutes."}]}, {"id": "homeleft", "label": "Hours left under the USDA home rule", "formula": "max(if(air == \"hot\", 1, 2) - hours, 0)", "decimals": 1, "unit": "h", "showIf": "place == \"home\"", "bands": [{"when": "temp <= 40", "badge": "Keep", "tone": "yes", "text": "It is cold enough for USDA advice (40°F or below). The clock starts when it gets warmer."}, {"when": "temp >= 140", "badge": "Keep", "tone": "yes", "text": "It is hot enough for USDA advice (140°F or above). The clock starts when it cools down."}, {"when": "hours > if(air == \"hot\", 1, 2)", "badge": "Throw it away", "tone": "no", "text": "USDA allows 2 hours out, or 1 hour when the air is above 90°F. Reheating does not make it safe again."}, {"badge": "Eat it or chill it now", "tone": "maybe", "text": "Put what is left in shallow containers and into the refrigerator before the time runs out."}]}], "url": "https://www.fda.gov/media/194741/download", "urlLabel": "FDA Food Code 2026 (PDF)", "footnote": "For food that needs time and temperature control. Your state or county may use an older Food Code with other numbers, and its rule wins. When you do not know how long food was out, throw it away."}
faq:
  - q: "Is it 135 or 140 degrees for hot food?"
    a: "For a restaurant or store under the FDA Food Code it is 135°F. The Code used 140°F until a supplement to the 2001 edition lowered it in 2003. USDA still tells home cooks 140°F, and a few places, such as New York State, still have 140°F in their food service rules."
  - q: "What is the danger zone in Celsius?"
    a: "The FDA Food Code gives 5°C to 57°C. The USDA range of 40°F to 140°F is about 4°C to 60°C. The cooling checkpoint of 70°F is 21°C, and the reheating temperature of 165°F is 74°C."
  - q: "Does reheating make food safe after hours in the danger zone?"
    a: "No, not always. Reheating to 165°F kills most bacteria, but the Food Code explains that some toxins, such as the one made by Staphylococcus aureus, survive it. If food is past its time limit, throw it away. Smell and taste do not show the toxin."
  - q: "Can a steam table reheat cold food?"
    a: "Do not count on it. Food for hot holding has to go from 41°F to 165°F within 2 hours, and FDA tells inspectors to question whether a steam table can do that. Reheat on a stove, in an oven or in a steamer, then move the food to the steam table to hold it."
  - q: "Which range should I use on a food handler test?"
    a: "Use the range in your course book. A course based on the FDA Food Code teaches 41°F to 135°F. If a question is about cooking at home, or names USDA, the answer is 40°F to 140°F. Older books may show 41°F to 140°F."
  - q: "Is all food unsafe in the danger zone?"
    a: "No. The limits are for food that needs time and temperature control, such as cooked rice, meat, dairy, cut melon and cooked vegetables. Bread, dry cereal, whole fruit and unopened cans can stay at room temperature, because bacteria cannot grow well in them."
---
## What is the food danger zone?

**The food danger zone is the temperature range where bacteria in food multiply fast: 41°F to 135°F in the FDA Food Code.** Below it, growth slows down a lot. Above it, bacteria stop growing. The range counts for the food itself, measured in the thickest part, not for the air around it.

Two things decide the risk: temperature and time. Food can pass through the zone safely when you cook, cool or reheat it. It becomes unsafe when it stays there too long.

The limits apply to [TCS food](/study-guides/food-safety/what-is-tcs-food), which means food that needs time and temperature control. Dry pasta can sit on a shelf at 75°F for months. Cooked pasta cannot.

## Why do some charts say 41°F to 135°F and others 40°F to 140°F?

**The two ranges come from two agencies that write for different people. FDA writes a model rule for food businesses. USDA writes simple advice for home kitchens.** Both are right in their own place.

{{figure:diagram}}

| Who says it | Cold limit | Hot limit | Who should follow it |
|---|---|---|---|
| FDA Food Code 2026 | 41°F | 135°F | Restaurants, stores, cafeterias, in places that adopted the current numbers |
| USDA food safety advice | 40°F | 140°F | People who cook at home |
| New York State food service rule | 45°F | 140°F | Food service there, unless a local rule is stricter |
| FDA Food Code 2001, first print | 41°F, with 45°F allowed for some old equipment | 140°F | Places still on this text without the 2003 supplement |

The history explains the gap. The Food Code itself used 140°F until 2003. Then a supplement to the 2001 edition replaced it with 135°F, also in the text about the danger zone. The Conference for Food Protection had asked for the change, and FDA relied on a science committee that looked at the germs that survive cooking. The toughest one, Clostridium perfringens, can grow at up to 126°F, so 135°F still leaves a margin.

The 2026 Food Code did not change either number. Your state decides which edition is law, though. FDA's count for the end of 2025 shows 18 state agencies on the 2022 edition, 15 on 2017, 14 on 2013 and 15 on something older. Ask your health department before you print a chart for the wall.

## How fast do bacteria grow in the danger zone?

**The warmer the food, the faster the growth, up to about 125°F. FDA calls 70°F to 125°F close to ideal for bacteria.** The Food Code prints a growth model that shows how large the difference is. We turned it into plain hours and days.

| Food temperature | Time for bacteria to grow tenfold | Which germ is faster |
|---|---|---|
| 45°F | 81.8 hours, more than 3 days | Listeria |
| 50°F | 49 hours, about 2 days | Listeria |
| 62°F | 17 hours | Salmonella |
| 70°F | 8.8 hours | Salmonella |
| 95°F | 3 hours | Salmonella |

The model assumes ideal conditions for the germ, so it is not a permission to leave food out. It does explain two rules. Food that stays at 70°F or below gets six hours without cooling, while warmer food gets four. And cooling has to be fastest at the top of the range.

## How long can food stay in the danger zone?

**In a food business: 4 hours with a written plan, or 6 hours if the food starts at 41°F and never passes 70°F. At home: 2 hours, or 1 hour when the air is above 90°F.** The home limit is shorter and needs no paperwork. Count all the time out of the refrigerator, not only the last hour.

| Situation | Limit | What you must do |
|---|---|---|
| Business, hot or cold food without temperature control | 4 hours | Written plan, time mark, then serve or discard |
| Business, starts at 41°F and never passes 70°F | 6 hours | The same, and watch the warmest part |
| Home or picnic | 2 hours | Chill or throw away |
| Home or picnic, above 90°F | 1 hour | Chill or throw away |

A business cannot simply decide on the spot to use the 4-hour rule. The plan must exist first, and unmarked food has to go. This works like a small part of a [HACCP plan](/study-guides/food-safety/haccp-plan): a limit, a check and an action. A timer that starts when the pan leaves the heat keeps the deadline from slipping during a rush.

{{product:cube-timer}}

## What is the minimum hot holding temperature?

**135°F for food held hot under the FDA Food Code. The one exception is a whole roast cooked by the Food Code chart, which may be held at 130°F.** Check with a probe thermometer before you stir, because stirring hides the cold spots. Measure in the middle, and on a steam table also near the surface, the part farthest from the heat. FDA's guide for inspectors works the same way.

If hot food has dropped below 135°F, do not just turn up the heat. First find out how long it has been low. FDA's guide for inspectors asks the same question, together with what the food is and how it was handled.

For cold holding the limit is 41°F. Refrigerator dials show a setting, not a result, so keep a thermometer in the warmest part of the unit.

{{product:fridge-thermometer}}

## How do you reheat food for hot holding?

**Heat every part to 165°F for 15 seconds, and get there within 2 hours.** This is for food that was cooked, cooled and is now going back on the line. In a microwave, stir or turn the food, cover it, heat it to 165°F and let it stand covered for 2 minutes.

Food from a sealed package made in an inspected plant needs only 135°F. One portion for one customer is different. Food that was cooked and chilled correctly may be served at any temperature when it goes straight to the person who ordered it (3-403.10). The 165°F rule starts when the food goes into hot holding.

## How fast must hot food cool?

**From 135°F to 70°F within 2 hours, then to 41°F within 6 hours in total.** If the first step takes one hour, you have five left for the second. Miss the 70°F point at 2 hours and the food has to go, even if it would reach 41°F in time.

The 2026 Food Code adds one method to the list: food no more than 2 inches deep. It also lets a health department approve uncovered cooling at that depth in a monitored cooler. Our guide on [cooling a large roast](/study-guides/food-safety/the-first-step-in-cooling-a-large-roast) compares all the methods.

None of these numbers help if the thermometer is wrong. See [how to calibrate a thermometer](/study-guides/food-safety/what-is-one-effective-way-to-calibrate-a-thermometer), and find more topics in the [food safety study guides](/study-guides/food-safety).

{{figure:infographic}}

## Sources

- [FDA Food Code 2026 (PDF)](https://www.fda.gov/media/194741/download), 3-403.10, 3-403.11, 3-501.14, 3-501.15, 3-501.16, 3-501.19; Annex 3 on cooling, holding and time control; Annex 5 on cooling and holding checks
- [FDA, Summary of Changes in the 2026 Food Code](https://www.fda.gov/food/fda-food-code/summary-changes-2026-fda-food-code)
- [FDA, Supplement to the 2001 Food Code (archived copy)](https://wayback.archive-it.org/7993/20170404235439/https://www.fda.gov/Food/GuidanceRegulation/RetailFoodProtection/FoodCode/ucm089117.htm), change from 140°F to 135°F
- [FDA, Food Code 2001](https://www.fda.gov/food/fda-food-code/food-code-2001), chapter 3
- [FDA, Adoption of the Food Code by state agencies](https://www.fda.gov/food/fda-food-code/adoption-fda-food-code-state-and-territorial-agencies-responsible-oversight-restaurants-andor-retail), numbers for December 31, 2025
- [USDA Food Safety and Inspection Service, Danger Zone (40°F - 140°F) fact sheet, July 2011](https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo11877/pdf/GOVPUB-A110-PURL-gpo11877.pdf)
- [New York State Sanitary Code, 10 NYCRR 14-1.40](https://www.law.cornell.edu/regulations/new-york/10-NYCRR-14-1.40)

Last checked: January 1, 2027.
