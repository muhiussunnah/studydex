---
title: "Degrees of Burns: 1st, 2nd, 3rd and 4th Degree, With First Aid for Each"
slug: "degrees-of-burns"
subject: "first-aid-cpr"
volume: 22200
publishAt: "2027-02-19T21:53:00.000Z"
updated: "2027-02-19"
answer: "A first-degree burn is red, dry and has no blisters, and a second-degree burn is moist, blistered and very painful. A third-degree burn is white, brown or black and leathery, often with no feeling, and a fourth-degree burn reaches muscle or bone. Cool a heat burn with clean running water for 5 to 20 minutes. Call 911 for third- and fourth-degree burns."
metaTitle: "1st, 2nd, 3rd and 4th Degree Burns: Signs and First Aid"
metaDescription: "First degree is red and dry, second has blisters, third is leathery, fourth reaches muscle or bone. Check the signs and get the first aid steps for each."
products: ["first-aid-kit", "bls-manual", "cpr-face-shield"]
figures:
  diagram: {alt: "Skin layers from the epidermis down to bone with one arrow per burn degree. First degree stops in the outer skin, second degree in the inner skin, third degree reaches the fat and fourth degree reaches muscle or bone. Under each arrow: what you see and the first aid in short, with 911 for third and fourth degree", caption: "Depth decides the degree. Sources: American Burn Association; American Family Physician, 2020; Eplasty, 2024; MedlinePlus.", width: 1600, height: 900}
  infographic: {alt: "Burn first aid infographic: how many minutes of cooling five US sources ask for, from at least 5 minutes to 20 minutes; steps for a heat burn; what to do and what to leave out, such as ice and butter; reasons to call 911; and the two ways of counting burn degrees up to the sixth", caption: "Cooling times compared, do and do not, and when to call 911. Sources: AHA and Red Cross 2024, American Red Cross, ABA, MedlinePlus, HHS.", width: 1200, height: 3703}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Which degree is it, and what do I do?", "prompt": "Three short questions about cause, skin and size. If the person has trouble breathing or is not fully awake, stop here and call 911.", "start": "cause", "questions": {"cause": {"question": "What caused the burn?", "options": [{"label": "Heat: flame, hot liquid, steam or a hot object", "next": "look"}, {"label": "The sun", "next": "sun"}, {"label": "A chemical", "next": "chem"}, {"label": "Electricity or lightning", "next": "elec"}, {"label": "A fire in a closed space, or there is soot around the nose or mouth", "next": "smoke"}]}, "look": {"question": "What does the skin look like?", "help": "Judge the worst spot, not the edge.", "options": [{"label": "Red and dry, no blisters", "next": "area1"}, {"label": "Red, moist or blistered, very painful", "next": "area2"}, {"label": "Pale or patchy red and white, drier, hurts less than you expect", "next": "deep2"}, {"label": "White, brown or black, leathery, little feeling", "next": "third"}, {"label": "You can see something below the skin", "next": "fourth"}, {"label": "It is a mix, or I cannot tell", "next": "unsure"}]}, "sun": {"question": "Are there blisters?", "options": [{"label": "No, just red and sore", "next": "sun1"}, {"label": "Yes", "next": "area2"}]}, "area1": {"question": "How much skin is red?", "options": [{"label": "A small area", "next": "first"}, {"label": "A large part of the body, or it is a baby or a frail older person", "next": "firstbig"}]}, "area2": {"question": "Is one of these true?", "help": "Larger than the person's palm. On the face, hand, foot, groin or a joint. All the way around an arm or leg. The person is a child.", "options": [{"label": "Yes, at least one", "next": "secondbig"}, {"label": "No, none of them", "next": "secondsmall"}]}}, "results": {"first": {"badge": "Likely first degree", "tone": "yes", "title": "Superficial burn: cool it and leave it alone", "summary": "Only the outer skin is hurt. This is the one kind that is not counted when burn size is worked out.", "steps": ["Take off rings, a watch or tight clothing near the burn.", "Hold it under cool running water for 5 to 20 minutes.", "Skip ice and butter. A plain cover is enough if clothes rub.", "Look again later the same day. Blisters mean it is deeper than you thought."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns", "urlLabel": "American Red Cross: burns"}, "firstbig": {"badge": "Get advice today", "tone": "maybe", "title": "Shallow, but ask a health care provider", "summary": "A shallow burn over a large area can still make a baby or a frail person ill. MedlinePlus tells children and older people to be seen right away.", "steps": ["Cool the skin with cool, not cold, running water and stop if the person shivers.", "Keep the rest of the body warm.", "Offer something to drink if the person is fully awake.", "Call a doctor or nurse line. Call 911 if the person is confused, faint or hard to wake."], "url": "https://medlineplus.gov/ency/article/000030.htm", "urlLabel": "MedlinePlus: burns"}, "sun1": {"badge": "Likely first degree", "tone": "yes", "title": "A sunburn without blisters is a first-degree burn", "summary": "The American Burn Association uses sunburn as its example of a superficial burn.", "steps": ["Get out of the sun.", "Cool the skin with water or a cool, damp cloth.", "Drink water.", "Get help for blisters, fever, confusion or vomiting. Those can be signs of heat illness too."], "url": "https://ameriburn.org/burnreferral", "urlLabel": "American Burn Association: burn severity"}, "secondsmall": {"badge": "Likely second degree", "tone": "maybe", "title": "Small partial-thickness burn: cool, cover, have it checked", "summary": "Blisters mean the burn has reached the second layer of skin. The Red Cross says any burn deeper than superficial needs medical care.", "steps": ["Cool it under running water for 5 to 20 minutes.", "Leave blisters closed.", "Cover it loosely with a clean, dry, non-stick dressing.", "Call your clinic. Go sooner for spreading redness, pus, fever or more pain."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns", "urlLabel": "American Red Cross: burns"}, "secondbig": {"badge": "Medical care now", "tone": "no", "title": "Second degree in a place or size that matters", "summary": "Any burn that blisters on a child, on the face, hands, feet or groin, or that is larger than the palm belongs in an emergency department. A large one, or one around a limb or the neck, is a 911 call.", "steps": ["Call 911 if it covers a large area, circles a limb, the chest or the neck, or the person looks pale and weak.", "Cool only the burned skin and watch for shivering, most of all in a child.", "Cover loosely with a clean, dry, non-stick dressing or a clean sheet.", "Take rings and watches off early. The skin will swell."], "url": "https://ameriburn.org/burnreferral", "urlLabel": "American Burn Association: referral guidelines"}, "deep2": {"badge": "Medical care now", "tone": "no", "title": "This may be a deep second-degree burn", "summary": "Pale, dry skin that hurts less is a warning sign, not a good sign. The burn has gone deep into the second layer. The American Burn Association lists deep burns of any size for a burn center's advice.", "steps": ["Cool it under running water for up to 20 minutes.", "Cover it loosely with a clean, dry, non-stick dressing.", "Go to an emergency department. Call 911 if it is large or on the face, neck, hands, feet or groin."], "url": "https://ameriburn.org/burnreferral", "urlLabel": "American Burn Association: burn severity"}, "third": {"badge": "Call 911", "tone": "no", "title": "Treat it as a third-degree burn", "summary": "Both layers of skin are destroyed, and so are the nerves in them. No pain does not mean no danger.", "steps": ["Call 911.", "If it just happened, cool only the burned part with cool running water while you wait. Stop if the person shivers.", "Leave clothing that sticks to the skin where it is.", "Do not clean it and put no cream or ointment on it.", "Cover it with a clean, dry cloth or sheet and keep the person warm.", "Watch the breathing until help arrives."], "url": "https://medlineplus.gov/ency/article/000030.htm", "urlLabel": "MedlinePlus: major burns"}, "fourth": {"badge": "Call 911", "tone": "no", "title": "Fourth degree: beyond the skin", "summary": "The burn has reached muscle, tendon or bone. First aid is the same as for a third-degree burn, only more urgent.", "steps": ["Call 911 and say that you can see below the skin.", "Do not touch or clean the deep part.", "Lay a clean, dry cloth over it.", "Keep the person warm, talk to them and be ready to start CPR."], "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10948199/", "urlLabel": "Eplasty: classification of burn depth"}, "unsure": {"badge": "Act on the worst part", "tone": "maybe", "title": "Treat it as the deeper one", "summary": "Most burns are a mix, and even hospital staff may need a day or two to be sure. MedlinePlus says to treat a burn as a major one if you are not sure.", "steps": ["Cool it under running water.", "Cover it loosely with something clean, dry and non-stick.", "Get it seen today. Call 911 if any part is white, black or leathery."], "url": "https://medlineplus.gov/ency/article/000030.htm", "urlLabel": "MedlinePlus: burns"}, "chem": {"badge": "Call 911", "tone": "no", "title": "Chemical burn: get the chemical off first", "summary": "It can go on burning while you look at it, so the degree you see now may not be the final one. The American Burn Association lists all chemical injuries for immediate consultation.", "steps": ["Put on gloves before you touch anything.", "Brush off dry powder, then take off clothing with the chemical on it.", "Flush with a lot of running water for at least 15 minutes. For an eye, keep flushing until EMS arrives.", "Give the crew the name of the product or its safety data sheet."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns", "urlLabel": "American Red Cross: chemical burns"}, "elec": {"badge": "Call 911", "tone": "no", "title": "Electrical burn: the skin shows only part of it", "summary": "The current can hurt muscle, nerves and the heart under a tiny mark. Do not judge it by its size.", "steps": ["Do not touch the person until the power is off.", "Call 911, and send someone for an AED.", "Check breathing. Start CPR if the person is not responding and not breathing normally.", "Then cool the burned skin. Everyone with an electrical burn should be seen, even if they feel fine."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns", "urlLabel": "American Red Cross: electrical burns"}, "smoke": {"badge": "Call 911", "tone": "no", "title": "Think of the airway before the skin", "summary": "Soot, singed nose hair, a hoarse voice or coughing after a fire can mean burned airways. They can swell shut later.", "steps": ["Call 911, even if the skin looks fine.", "Move the person to fresh air if it is safe.", "Let them sit up if that makes breathing easier.", "Put no pillow under the head. MedlinePlus warns that it can close a burned airway."], "url": "https://medlineplus.gov/ency/article/000030.htm", "urlLabel": "MedlinePlus: airway burns"}}, "footnote": "Study material for first aid courses, not a diagnosis. Only trained medical staff can judge the final depth of a burn."}
  caption: "Built from the American Burn Association's burn severity and referral pages, the American Red Cross burn page, and MedlinePlus (reviewed April 2026). The 2024 AHA and Red Cross guidelines were read in excerpts only."
faq:
  - q: "Is there a fifth-degree or sixth-degree burn?"
    a: "Not in US first aid classes, which stop at the third or fourth degree. A glossary of the National Institutes of Health does count to six: fourth into fat, fifth into muscle, sixth to bone. In everyday use, all burns that reach muscle or bone are called fourth degree."
  - q: "Why does a third-degree burn hurt less than a second-degree burn?"
    a: "Because the nerve endings in the skin are destroyed. A second-degree burn leaves them alive and exposed, so it is the most painful kind. The edge of a third-degree burn is often second degree, so the person may still be in severe pain. Never use pain to judge how bad a burn is."
  - q: "Should you pop a burn blister?"
    a: "No. The American Burn Association lists breaking blisters among the things not to do, because the closed blister protects the skin as it heals. Cover it loosely with a clean, dry, non-stick dressing. If it breaks by itself, keep it clean and covered and have it looked at."
  - q: "Can I put ice on a burn?"
    a: "Do not put ice on the skin. The Red Cross warns that it can damage the skin further. Use cool running water, or a cool, clean compress if there is no tap. The 2024 AHA and Red Cross guidelines leave one exception: ice wrapped in cloth for a shallow burn with unbroken skin, when no running water is available."
  - q: "Is a sunburn a first-degree or a second-degree burn?"
    a: "Usually first degree: red, dry, sore and without blisters. The American Burn Association names sunburn as its example of a superficial burn. If blisters appear, part of the skin has a second-degree burn. Blisters over a large area, fever or confusion are reasons to get medical help."
  - q: "Do I call 911 for a second-degree burn?"
    a: "Call if it covers a large area, goes around an arm, leg, the chest or the neck, or comes with trouble breathing, or if a baby or an older person is hurt. Smaller second-degree burns on the face, hands, feet, groin or a joint need an emergency department the same day."
---
## What are the four degrees of burns?

**First degree hurts only the outer skin. Second degree reaches the inner skin and blisters. Third degree destroys both layers. Fourth degree goes on into muscle, tendon or bone.** The degree describes depth, not size. A small burn can be third degree, and a sunburn over the whole back is still first degree.

Hospitals now use other words: superficial, partial thickness and full thickness. The American Burn Association (ABA) splits partial thickness once more, into superficial and deep. A course may test either set, so learn them as pairs.

| Degree | Medical name | What you see | What the person feels |
|---|---|---|---|
| First | Superficial | Red, dry, no blisters, turns pale when pressed | Sore, tender |
| Second | Superficial partial thickness | Moist, red, blisters | Very painful |
| Second, deep | Deep partial thickness | Drier, paler or patchy | Less pain, more pressure |
| Third | Full thickness | White, brown or black, dry, leathery | Little or nothing |
| Fourth | Goes beyond the skin | Tissue below the skin is involved | Nothing at that spot |

Do not argue about the degree at the scene. The full depth may not show for a day or two. When you are unsure, act on the worst spot.

## How do you tell a first-degree from a second-degree burn?

Look for blisters and moisture. A first-degree burn is red, dry and smooth. A second-degree burn is wet or blistered and hurts more. If blisters come up an hour later, change your answer, because the burn was second degree all along.

{{figure:diagram}}

The difference counts in two ways. The Red Cross says that any burn deeper than superficial needs medical care. And only second-degree and deeper burns are counted when you estimate burn size with the [rule of nines](/study-guides/first-aid-cpr/rule-of-nines).

## What is a fourth-degree burn?

A burn that has gone through the skin and the fat under it into muscle, tendon or bone. High-voltage current is one cause: it can damage muscle and nerves far below a small skin mark. There is no feeling at the deepest point, because the nerves are gone. It is always a 911 call.

You may read another definition. The numbers above three were never fully agreed on, and even one NIH glossary counts differently from most textbooks.

| How deep | Usual count (Eplasty 2024, URMC) | Six-step count (NIH glossary) |
|---|---|---|
| Outer skin | First | First |
| Inner skin | Second | Second |
| All of the skin | Third | Third |
| Fat | Third | Fourth |
| Muscle | Fourth | Fifth |
| Bone | Fourth | Sixth |

For a first aid exam, answer with the usual count.

## What is the first aid for each degree?

For a heat burn, stop the heat, take off rings and loose clothing, cool with clean running water, cover loosely. The deeper the burn, the sooner you call for help and the less you do to the wound.

| | First degree | Second degree | Third and fourth degree |
|---|---|---|---|
| Call 911 | No, unless other signs worry you | If large, around a limb or neck, or on a baby | Yes, always |
| Cool with running water | 5 to 20 minutes | 5 to 20 minutes | Only the burned area, and stop if the person shivers |
| Cover | Only if clothes rub | Loose, clean, dry, non-stick | Clean, dry cloth or sheet |
| Leave out | Ice, butter | Ice, butter, popping blisters | Creams, cleaning, pulling off stuck cloth, food and drink |

A non-stick dressing is the part most kitchens lack. A stocked kit near the stove or workbench saves you the search, and you can add extra non-adherent pads to it.

{{product:first-aid-kit}}

### How long should you cool a burn?

The 2024 guidelines of the American Heart Association and the American Red Cross say 5 to 20 minutes, preferably with clean running water. That is the course answer. Other US sources give other numbers, and 20 minutes satisfies all of them.

| Source | Cooling time for a heat burn |
|---|---|
| AHA and Red Cross guidelines, 2024 | 5 to 20 minutes |
| American Burn Association, minor burns | At least 5 minutes |
| MedlinePlus, reviewed April 2026 | 5 to 30 minutes |
| HHS, small burns (REMM) | At least 20 minutes |
| Sacramento County EMS, children, 2025 | 20 minutes |

Cooling a large burn has a risk: the person can get dangerously cold, and a child gets there fastest. Cool the burn and warm the rest.

Older advice on creams also differs. The Red Cross says no greasy product on a burn. The 2024 guidelines allow petrolatum, honey or aloe under a non-stick dressing, but only after cooling and only for a small second-degree burn that is being managed at home. For anything larger, put nothing on it.

## When does a burn need 911 or a burn center?

Call 911 for any burn that is white, black or leathery, covers a large area, or comes with breathing trouble. Also call for chemical and electrical burns and lightning. The ABA's referral guideline for clinicians asks for an immediate burn center consultation in these cases:

- Full-thickness burns, and partial-thickness burns of 10% of the body or more
- Deep burns of the face, hands, feet, groin or a joint
- Suspected smoke inhalation
- All chemical burns, high-voltage injuries of 1,000 volts or more, and lightning
- Burns together with another injury or illness, or pain that cannot be controlled

It adds that all burned children up to age 14 may benefit from a referral.

**Two burns look smaller than they are.** Electricity can do deep damage under a tiny mark. A strong chemical can keep working for hours. At work, tell the crew the product name and hand over the safety data sheet. The [corrosion pictogram on the label](/study-guides/osha-safety/ghs-pictograms) warns you about skin burns before they happen.

If you are the one who helps, [Good Samaritan laws](/study-guides/first-aid-cpr/good-samaritan-law) cover reasonable care given for free. More [first aid and CPR guides](/study-guides/first-aid-cpr) are on the subject page.

{{figure:infographic}}

## Sources

- [2024 AHA and American Red Cross Guidelines for First Aid](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001281)
- [American Red Cross, Burns: how to help](https://www.redcross.org/take-a-class/resources/learn-first-aid/burns)
- [American Burn Association, Guidelines for Burn Patient Referral and burn severity](https://ameriburn.org/burnreferral)
- [American Burn Association, Burn First Aid](https://www.ameriburn.org/patients/burn-first-aid)
- [MedlinePlus, Burns (reviewed April 9, 2026)](https://medlineplus.gov/ency/article/000030.htm)
- [Eplasty (February 2024), Classification of Burn Depth](https://pmc.ncbi.nlm.nih.gov/articles/PMC10948199/)
- [National Institute of General Medical Sciences, glossary entry on burns](https://www.nigms.nih.gov/node/42171)
- [University of Rochester Medical Center, Classification of Burns](https://www.urmc.rochester.edu/encyclopedia/content.aspx?ContentTypeID=90&ContentID=P09575)
- [American Family Physician (2020), Outpatient Burn Care](https://www.aafp.org/pubs/afp/issues/2020/0415/p463.html)
- [Merck Manual Professional, Burns](https://www.merckmanuals.com/professional/injuries-poisoning/burns/burns)
- [HHS Radiation Emergency Medical Management, burns](https://remm.hhs.gov/burns.htm)
- [Sacramento County EMS, Pediatric Burns protocol (PDF, effective November 1, 2025)](https://dhs.saccounty.gov/content/dam/dhs/public-health/emergency-medical-services/doc/policies/9000/9004.21-%20Pediatric%20Burns.pdf)

Study material, not medical advice.

Last checked: January 1, 2027.
