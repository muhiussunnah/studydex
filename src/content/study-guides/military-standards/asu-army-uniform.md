---
title: "ASU Army Uniform: What to Wear and Until When"
slug: "asu-army-uniform"
subject: "military-standards"
volume: 22200
publishAt: "2027-02-25T12:36:00.000Z"
updated: "2027-02-25"
answer: "The ASU is the Army's blue service uniform. It keeps that role until September 30, 2027. From October 1, 2027 every Soldier must own the green AGSU, and the ASU becomes an optional uniform for formal and ceremonial events. Class A means with the coat, Class B means without it."
metaTitle: "ASU Army Uniform: Class A, Class B and End Date"
metaDescription: "The blue ASU stays an Army service uniform until September 30, 2027, then the green AGSU takes over. See which one to wear and count your service stripes."
products: ["highlighters", "cube-timer", "index-cards", "desk-lamp"]
figures:
  diagram: {"alt": "Timeline of Army service uniforms: the blue ASU is the only service uniform from late 2015, both uniforms are worn after the November 2018 announcement, and the green AGSU is required from October 1, 2027 while the ASU becomes optional, with a table comparing shirt, headgear and evening tie", "caption": "What changes on October 1, 2027, and how the two uniforms differ. Source: DA PAM 670-1 and army.mil/uniforms.", "width": 1600, "height": 900}
  infographic: {"alt": "ASU and AGSU infographic: the September 30, 2027 wear-out date, blue and green uniform parts compared, Class A, Class B, tropical and dress versions, years of service behind 1 to 10 service stripes, and which sleeve takes stripes and overseas bars", "caption": "Dates, parts, versions and sleeve marks of both Army service uniforms on one page. Sources: AR 670-1, DA PAM 670-1 and army.mil/uniforms.", "width": 1200, "height": 3778}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from AR 670-1 (paragraphs 3-7, 11-2, 14-2, 21-28 and 21-29) and DA PAM 670-1 (appendix D)."
  props: {"title": "Army uniform and sleeve planner", "prompt": "Pick the occasion and date, then enter your service to count stripes and overseas bars.", "inputs": [{"id": "event", "label": "Occasion", "options": [{"label": "Office or normal duty day", "value": "office"}, {"label": "Parade, ceremony, funeral or wedding", "value": "ceremony"}, {"label": "Ceremony in a hot climate", "value": "hot"}, {"label": "Formal evening event", "value": "evening"}, {"label": "Commercial travel on orders", "value": "travel"}]}, {"id": "when", "label": "Date you will wear it", "options": [{"label": "Up to September 30, 2027", "value": "before"}, {"label": "October 1, 2027 or later", "value": "after"}]}, {"id": "years", "label": "Full years of honorable service", "whole": true, "min": 0, "max": 40, "optional": true}, {"id": "extra", "label": "Extra months", "whole": true, "min": 0, "max": 11, "optional": true, "emptyAs": 0}, {"id": "overseas", "label": "Creditable months overseas", "whole": true, "min": 0, "max": 120, "optional": true, "help": "Only areas listed in para 21-29. The month you arrive and the month you leave both count as whole months."}], "tables": {"wear": {"columns": ["before", "after"], "rows": [["office", "AGSU Class B or ASU Class B: shirt, no coat", "AGSU Class B: tan shirt, no coat"], ["ceremony", "AGSU Class A or ASU Class A, as the order names it", "AGSU Class A"], ["hot", "Tropical dress variation of either uniform: Class B with ribbons", "AGSU tropical dress variation: Class B with ribbons"], ["evening", "ASU with bow tie, or AGSU with the green four-in-hand tie", "AGSU with the green four-in-hand tie, or the optional ASU"], ["travel", "AGSU, ASU, combat uniform or civilian clothes", "AGSU, combat uniform or civilian clothes"]]}, "rule": {"rows": [["office", "AR 670-1, paras 11-2 and 14-2. Your commander can name one uniform for everybody."], ["ceremony", "AR 670-1, paras 11-3 and 14-3. After the change the ASU is an optional ceremonial uniform, so wear it only when the order allows it."], ["hot", "DA PAM 670-1, para 11-6h, and Army Directive 2025-18. The local commander decides when it may be worn. No coat, at most six ribbons on the AGSU shirt."], ["evening", "DA PAM 670-1, paras 11-2b(3) and 20-22. The bow tie goes with the ASU only. No headgear is needed after retreat."], ["travel", "AR 670-1, para 3-7c. The commander can restrict it."]]}}, "results": [{"id": "rulenote", "label": "Rule", "formula": "rule(event)", "hidden": true}, {"id": "uniform", "label": "Uniform", "formula": "wear(event, when)", "note": "{rulenote}"}, {"id": "service", "label": "Service in months", "formula": "years * 12 + extra", "hidden": true}, {"id": "stripes", "label": "Service stripes (enlisted Soldiers only)", "formula": "if(service >= 354, max(10, floor(service / 36)), floor(service / 36))", "decimals": 0, "bands": [{"when": "value == 0", "badge": "None yet", "tone": "maybe", "text": "The first stripe comes after 3 years."}, {"when": "value <= 10", "badge": "Authorized", "tone": "yes", "text": "ASU: left sleeve only. AGSU: the same number on both sleeves."}, {"badge": "More than 10", "tone": "maybe", "text": "With more than 10 stripes authorized you choose whether to wear them."}]}, {"id": "wait", "label": "Months until the next stripe", "formula": "if(stripes == 9, 354 - service, (stripes + 1) * 36 - service)", "decimals": 0, "note": "The 10th stripe is authorized after 29 1/2 years, six months early."}, {"id": "bars", "label": "Overseas service bars", "formula": "floor(overseas / 6)", "decimals": 0, "bands": [{"when": "value == 0", "badge": "None", "tone": "maybe", "text": "You need 6 creditable months. Shorter periods can be added together."}, {"badge": "Right sleeve", "tone": "yes", "text": "One bar per 6 months, on the right sleeve of the ASU or AGSU coat. Officers and enlisted Soldiers wear them."}]}], "url": "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30302-AR_670-1-001-WEB-3.pdf", "urlLabel": "Open AR 670-1 (PDF)", "footnote": "StudyDex is not a government site. Your commander, the event order and your record in the personnel system decide."}
faq:
  - q: "Can I still wear my ASU after October 1, 2027?"
    a: "Yes, as an optional uniform for formal and ceremonial events. The Army's uniform page says the ASU takes that role when the AGSU becomes mandatory. What ends on September 30, 2027 is its place in the clothing bag, so the ASU no longer counts as the service uniform every Soldier must own."
  - q: "What does Class A mean in the Army?"
    a: "Class A means the full service uniform with the coat and tie. Class B is the same uniform without the coat. Older Soldiers also say \"Class As\" for the green uniform worn from 1954 to 2015, which was a different uniform from today's AGSU."
  - q: "Is the ASU the same as the Army Blue uniform?"
    a: "Nearly. The current pamphlet calls the coat \"Army blue\", and the ASU grew out of the older Army Blue uniform. The old-style women's blue uniform is still mentioned with its own nameplate rule. If you inherit an older set, compare each item with chapters 11 and 12 before you wear it."
  - q: "Do National Guard and Reserve Soldiers need the AGSU too?"
    a: "Yes. AR 670-1 applies to the Regular Army, the Army National Guard and the Army Reserve, and the Army's page says mandatory possession covers all Soldiers from October 1, 2027. Ask your supply sergeant how your unit is issuing it, because timing differs between units."
  - q: "Can retired Soldiers wear the ASU or the AGSU?"
    a: "Both can be right. Under paragraph 23-3 a retiree not on active duty may wear the uniform from the date of retirement or the one now prescribed for the Regular Army, but may not mix the two. Wear is limited to ceremonies, funerals, weddings, patriotic parades and similar occasions."
  - q: "Do officers wear service stripes?"
    a: "No. Service stripes are for enlisted personnel only. Officer coats have braid on the sleeve instead: gold on the ASU and a 1/2-inch cotton band on the AGSU. Both groups wear overseas service bars on the right sleeve when they have earned them."
---
The Army has two service uniforms at the moment. The blue one is the ASU, and the green one is the AGSU, the Army Green Service Uniform. The rules in force are AR 670-1 and DA PAM 670-1, both dated January 26, 2021, with an administrative change to the regulation on March 4, 2025. They replaced the 2017 editions, which came before the green uniform.

## What is the ASU in the Army?

ASU stands for Army Service Uniform. It is the dark blue coat with light blue trousers, a white shirt and a black tie. Soldiers wear it for ceremonies, funerals, boards, formal events and office duty. From corporal up, each trouser leg has a gold braid, 1 1/2 inches wide for men and 1 inch for women. Privates and specialists wear plain trousers.

| Part | ASU (blue) | AGSU (green) | Paragraph in DA PAM 670-1 |
|---|---|---|---|
| Coat | Army blue, four buttons | Heritage green with a belt | 11-7, 14-7 |
| Trousers | Light blue, gold braid from corporal up | Taupe, no braid | 11-8, 14-8 |
| Shirt | White | Tan | 11-9, 14-10 |
| Tie on duty | Black | Green | 20-22 |
| Usual headgear | Beret | Garrison cap | 11-2, 14-12 |
| Shoes | Black oxford | Walnut brown oxford | 20-27 |
| Service stripes | Left sleeve | Both sleeves | 21-28 |

Generals wear dark blue trousers. Women may choose slacks or a skirt, and with the ASU they wear a black neck tab in place of the tie. If you study this for a board, highlight the row that people mix up most: the beret belongs to blue, and the garrison cap belongs to green.

{{product:highlighters}}

## When does the Army stop wearing the ASU?

The wear-out date is September 30, 2027. On the next day, October 1, 2027, every Soldier must own the AGSU, and the ASU becomes an optional formal and ceremonial uniform. The dates are printed in appendix D of DA PAM 670-1 and repeated on the Army's uniform page.

{{figure:diagram}}

| Date | What happened or will happen | Status |
|---|---|---|
| 1954 to 2015 | Older green Class A uniform | No longer in force |
| October 2015 | Blue ASU is the service uniform for all | Ends in 2027 |
| November 11, 2018 | Army announces the AGSU | Done |
| Fiscal year 2021 | New Soldiers get the AGSU in training | In force |
| September 30, 2027 | Last day of the ASU as a clothing bag item | Planned |
| October 1, 2027 | AGSU required, ASU optional | Planned |

One warning. In September 2026 the Army confirmed that a set of uniform changes was under review. Task & Purpose reported that one idea would drop the wear-out date for officers. The Army called the ideas "pre-decisional", so the printed dates stand until a new publication says otherwise. The Army's uniform page also promises more updates to the 670-1 series. On January 1, 2027 the Army Publishing Directorate still listed the 2021 regulation and pamphlet as active.

## What is the difference between Class A and Class B?

Class A has the coat and Class B does not. That is true for the ASU and for the AGSU. Everything else follows from it, including the tie and the badges.

- **Class A:** coat, shirt, tie, headgear and all awards.
- **Class B:** shirt without the coat. The tie is required with long sleeves and optional with short sleeves.
- **Tropical dress variation:** Class B with ribbons. It counts as a Class A in hot weather when the local commander allows it.
- **Dress variation:** Class A for the evening. On the ASU a bow tie replaces the necktie after retreat.

A Class B shirt still has to look sharp. The shirt edge, belt buckle and trouser fly form one straight line, which Soldiers call the gig line. Hair rules are stricter in service uniform as well, and they are listed in our guide to [Army hair regulations](/study-guides/military-standards/army-hair-regulations).

## Which Army uniform do I wear to a ball, funeral or board?

Follow the order or invitation first. When it leaves the choice to you, the coat uniform is right for ceremonies, and either service uniform is allowed until the change in 2027.

| Occasion | Until September 30, 2027 | From October 1, 2027 |
|---|---|---|
| Office duty | Class B of either uniform | AGSU Class B |
| Parade, funeral, wedding | Class A of either uniform | AGSU Class A |
| Hot-weather ceremony | Tropical variation of either uniform | AGSU tropical variation |
| Formal evening | ASU with bow tie, or AGSU with green tie | AGSU with green tie, or the optional ASU |
| Commercial travel | Service or combat uniform, or civilian clothes | The same, with the AGSU as service uniform |

The bow tie detail matters. The pamphlet says an ASU with a black bow tie corresponds to a civilian tuxedo. The AGSU has no bow tie, so the green necktie stays on after retreat.

Uniform questions are a normal part of a promotion board. A short drill with a timer, two minutes per uniform, is an easy way to practice naming the parts. Add the [NCO Creed](/study-guides/military-standards/nco-creed) to the same session if you go before a board soon.

{{product:cube-timer}}

## How many service stripes and overseas bars do I wear?

You wear one service stripe for each 3 years of honorable service and one overseas bar for each 6 months in a listed area. Stripes are for enlisted Soldiers. Bars are for everybody.

| Question | Service stripes (para 21-28) | Overseas service bars (para 21-29) |
|---|---|---|
| Who | Enlisted only | All Soldiers |
| Rate | 1 per 3 years | 1 per 6 months |
| Sleeve on the ASU | Left, at 45 degrees | Right |
| Sleeve on the AGSU | Both, at 30 degrees | Right |
| First one | ASU: 4 inches above the cuff edge | Enlisted: 4 inches above the cuff edge |
| Special rule | 10th stripe after 29 1/2 years | Arrival and departure months count in full |

Example: a sergeant with 7 years and 2 months of service has 86 months. That gives two stripes, and the third comes 22 months later. With 14 creditable months overseas the same sergeant wears two bars, and 4 more months earn the third.

Service does not need to be continuous. Time in the Navy, Air Force, Marine Corps or Coast Guard counts, and so does creditable Reserve time. For overseas bars, only the areas and dates in paragraph 21-29 count. Operation Inherent Resolve from June 15, 2014 is on the list. A normal tour in Germany is not.

## What are the pink and green Army uniforms?

"Pinks and greens" is the nickname of the officer uniform of World War II: a dark olive coat with light trousers that looked slightly pink. The AGSU copies that look, which is why people use the old nickname for the new uniform. The official name is AGSU, and the trouser color is called heritage taupe.

It is not the same as the green Class A uniform that ended in 2015. That one had a green coat with matching green trousers and a black tie.

Other services use the word "dress" in their own way. Marines have four versions of the [Marine dress blues](/study-guides/military-standards/marine-dress-blues), and only one of them takes medals. You can find ranks, awards and fitness rules for all branches in the [military standards guides](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [AR 670-1, Wear and Appearance of Army Uniforms and Insignia](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30302-AR_670-1-001-WEB-3.pdf) (January 26, 2021, administrative revision March 4, 2025)
- [DA PAM 670-1, Guide to the Wear and Appearance of Army Uniforms and Insignia](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN30948-PAM_670-1-000-WEB-1.pdf) (January 26, 2021)
- [Army uniforms, frequently asked questions and timeline](https://www.army.mil/uniforms/index.html), U.S. Army
- [Army Directive 2025-18](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN45095-ARMY_DIR_2025-18-000-WEB-1.pdf), Appearance, Grooming, and Army Body Composition Program Standards (enclosure 2 covers the AGSU)
- [Army weighs uniform changes](https://taskandpurpose.com/news/army-considers-uniform-policy-changes/), Task & Purpose (September 11, 2026)
- [The end of the green service uniform, 1954 to 2015](https://www.armytimes.com/news/your-army/2015/10/01/the-end-of-the-green-service-uniform-1954-2015/), Army Times

Last checked: January 1, 2027.
