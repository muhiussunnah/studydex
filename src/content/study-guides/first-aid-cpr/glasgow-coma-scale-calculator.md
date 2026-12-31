---
title: "Glasgow Coma Scale Calculator for Adults, Children and Infants"
slug: "glasgow-coma-scale-calculator"
subject: "first-aid-cpr"
volume: 3600
publishAt: "2027-03-22T22:07:00.000Z"
updated: "2027-03-22"
answer: "The Glasgow Coma Scale adds three scores: eyes (1 to 4), voice (1 to 5) and movement (1 to 6). The total runs from 3, no response at all, to 15, fully awake. There is no zero. Pick the best response in each part below. If a part cannot be tested, write NT and give no total."
metaTitle: "Glasgow Coma Scale Calculator: Adult, Child and Infant"
metaDescription: "The Glasgow Coma Scale adds eyes (4), voice (5) and movement (6) for a total of 3 to 15. Score adults, children and infants, with not testable parts."
products: ["index-cards","pulse-oximeter","stethoscope","bls-manual"]
figures:
  diagram: {"alt":"Three columns of the Glasgow Coma Scale. Eyes: 4 open on their own, 3 to sound, 2 to pressure, 1 none. Voice: 5 orientated, 4 confused, 3 words, 2 sounds, 1 none. Movement: 6 obeys commands, 5 localising, 4 normal flexion, 3 abnormal flexion, 2 extension, 1 none. Below: add the best score of each column, 3 to 15, and write NT without a total if a part cannot be tested","caption":"The three parts of the scale with the current terms. Glasgow Coma Scale: copyright University of Glasgow. Terms from glasgowcomascale.org.","width":1600,"height":900}
  infographic: {"alt":"Infographic on the Glasgow Coma Scale total: 120 combinations of eyes, voice and movement share 13 totals; a bar chart shows how many combinations give each total, from 1 for a total of 3 to 18 for a total of 9 and back to 1 for 15; two different patients with a total of 8, E2 V2 M4 and E1 V1 M6; and the rule that a part that cannot be tested is written as NT without a total","caption":"One total can hide very different patients. Combinations counted by StudyDex from the 4, 5 and 6 steps of the scale; other facts from glasgowcomascale.org.","width":1200,"height":2798}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title":"Glasgow Coma Scale calculator","prompt":"Pick the best response you saw in each part. For learning and practice, not for deciding on care.","inputs":[{"id":"who","label":"Who are you scoring?","options":[{"label":"Adult or child over 2 years","value":"A"},{"label":"Child aged 2 or younger","value":"Y"}],"default":"A"},{"id":"eye","label":"Eyes","help":"Start with looking only. Then speak, then use pressure.","options":[{"label":"4: open before you do anything","value":"E4"},{"label":"3: open when you speak or call","value":"E3"},{"label":"2: open only when pressure is used","value":"E2"},{"label":"1: stay closed","value":"E1"},{"label":"NT: cannot be tested, for example swollen shut","value":"NT"}]},{"id":"va","label":"Voice","showIf":"who == \"A\"","options":[{"label":"5: gives name, place and date correctly","value":"V5"},{"label":"4: talks in sentences but gets those wrong","value":"V4"},{"label":"3: single words you can understand","value":"V3"},{"label":"2: only moans or groans","value":"V2"},{"label":"1: no sound","value":"V1"},{"label":"NT: cannot be tested, for example a breathing tube","value":"NT"}]},{"id":"vy","label":"Voice, age 2 or younger","showIf":"who == \"Y\"","options":[{"label":"5: smiles, follows sounds and objects, interacts","value":"V5"},{"label":"4: cries but can be comforted","value":"V4"},{"label":"3: moans, can be comforted only sometimes","value":"V3"},{"label":"2: cannot be comforted, restless","value":"V2"},{"label":"1: no sound","value":"V1"},{"label":"NT: cannot be tested, for example a breathing tube","value":"NT"}]},{"id":"motor","label":"Movement, best side","help":"Score the best response you see in either arm.","options":[{"label":"6: follows a two-part request (age 2 or younger: reacts as you would expect)","value":"M6"},{"label":"5: brings a hand toward the place that is pressed","value":"M5"},{"label":"4: bends the arm quickly and pulls away","value":"M4"},{"label":"3: bends the arm slowly and stiffly","value":"M3"},{"label":"2: straightens the arm","value":"M2"},{"label":"1: no movement","value":"M1"},{"label":"NT: cannot be tested, for example paralyzed by drugs","value":"NT"}]}],"results":[{"id":"nt","label":"Parts not tested","formula":"if(eye == \"NT\", 1, 0) + if(who == \"A\", if(va == \"NT\", 1, 0), if(vy == \"NT\", 1, 0)) + if(motor == \"NT\", 1, 0)","hidden":true},{"id":"total","label":"GCS total (3 to 15)","formula":"points(eye) + if(who == \"A\", points(va), points(vy)) + points(motor)","decimals":0,"showIf":"nt == 0","bands":[{"when":"value == 15","badge":"Highest score","tone":"yes","text":"Eyes, voice and movement are all at the top. That does not rule out an injury: British guidance keeps checking patients with a head injury even at 15."},{"when":"value >= 13","badge":"13 to 15","tone":"maybe","text":"In a head injury this range is called mild. The word describes the score and not how the injury will develop."},{"when":"value >= 9","badge":"9 to 12","tone":"no","text":"In a head injury this range is called moderate."},{"badge":"3 to 8","tone":"no","text":"In a head injury this range is called severe. The lowest possible score is 3, because each part starts at 1."}]},{"id":"none","label":"GCS total","formula":"\"No total\"","showIf":"nt > 0","note":"At least one part could not be tested. Write NT for it and report the other parts. Do not put in a 1: the score would look worse than the patient is."},{"id":"ep","label":"Eyes","formula":"eye"},{"id":"voice","label":"Voice","formula":"if(who == \"A\", va, vy)"},{"id":"mp","label":"Movement","formula":"motor","bands":[{"when":"motor == \"M6\" and who == \"A\"","badge":"Follows commands","tone":"yes","text":"The movement part is at its maximum."},{"when":"motor == \"M6\"","badge":"As expected for the age","tone":"yes","text":"The movement part is at its maximum."},{"when":"motor == \"NT\"","badge":"Not testable","tone":"maybe","text":"Say why, for example paralyzed by drugs."},{"badge":"Below 6","tone":"no","text":"The national field triage guideline counts an injured person with a movement score below 6 as high risk, whatever the total is."}]},{"id":"ways","label":"Combinations that give this total","formula":"combos(total)","decimals":0,"showIf":"nt == 0","note":"Out of 120 possible mixes of eyes, voice and movement. That is why the three parts are reported next to the total."}],"tables":{"points":{"rows":["E4 4","E3 3","E2 2","E1 1","V5 5","V4 4","V3 3","V2 2","V1 1","M6 6","M5 5","M4 4","M3 3","M2 2","M1 1","NT 0"]},"combos":{"rows":["3 1","4 3","5 6","6 10","7 14","8 17","9 18","10 17","11 14","12 10","13 6","14 3","15 1"]}},"url":"https://www.glasgowcomascale.org/gcs-aid/","urlLabel":"The Glasgow Structured Approach, scoring aid","footnote":"Training aid only. It does not diagnose. In an emergency call 911."}
  caption: "Built from the scoring aid on glasgowcomascale.org (Sir Graham Teasdale, 2015). The version for age 2 and younger follows the wording of the national EMS data standard, NEMSIS 3.5."
faq:
  - q: "Can a Glasgow Coma Scale score be 0?"
    a: "No. Each part starts at 1, so three parts without any response still add up to 3. If you see a 0 on a form, someone probably skipped a part. A part that cannot be tested gets NT, not 0 and not 1, and then no total is reported."
  - q: "What does GCS 15 mean?"
    a: "It is the highest score: eyes open without prompting, correct name, place and date, and following commands. It does not prove that the head is fine. British guidance keeps watching head injury patients at 15, first every half hour, because the score can still drop later."
  - q: "What does GCS stand for in medical abbreviations?"
    a: "GCS stands for Glasgow Coma Scale, or Glasgow Coma Score when only the total is meant. E, V and M are the parts: eye opening, verbal response and motor response. NT means not testable. GCS-P is a later version that also subtracts points for pupils that do not react to light."
  - q: "How do you score someone with a breathing tube?"
    a: "Score the eyes and the movement and write NT for the voice, for example \"E3 VNT M5\". The team behind the scale advises against reporting a total when one part is missing, because it would be too low and could mislead the next team. Write down the reason as well, such as the tube or a sedating drug."
  - q: "Why does the scale say \"to pressure\" and no longer \"to pain\"?"
    a: "The wording was updated in 2014. Pressure describes what the examiner really does, usually on a fingertip, and nobody can know whether an unconscious person feels pain. The numbers did not change. Many US forms and the national EMS data standard still print the older words."
  - q: "Is the infant scale different in every hospital?"
    a: "The numbers 3 to 15 are the same in the US versions, but the wording of the voice part differs. One version looks at whether the child can be comforted, the other at cooing and the kind of crying. Use the version on your own form and write down what the child did."
---
## What is the Glasgow Coma Scale?

**The Glasgow Coma Scale is a standard way to describe how awake a person is, by scoring three things: eyes, voice and movement.** Graham Teasdale and Bryan Jennett published it in Glasgow in 1974 for people with brain injuries. Hospitals and ambulance crews now use it worldwide.

You watch what the person does without help, then what happens when you speak, then what happens under firm pressure. In each part, the best response counts. The three numbers can be added to a total, but the three numbers themselves say more.

For a quicker check with only four levels, see our guide to [AVPU and the alert and oriented questions](/study-guides/first-aid-cpr/avpu).

## How do you score the Glasgow Coma Scale?

Take one part at a time, start at the top and stop at the first line that fits. The scoring team teaches it in four words: check, observe, stimulate, rate. First check what could get in the way, such as a hearing problem, a language barrier or a swollen eye.

{{figure:diagram}}

| Score | Eyes | Voice | Movement |
|---|---|---|---|
| 6 | | | Does a two-part request, such as "squeeze my hand and let go" |
| 5 | | Knows name, place and date | Hand comes up toward pressure on the head or neck |
| 4 | Open already | Talks in sentences, but gets those wrong | Bends the arm fast and pulls away |
| 3 | Open when you speak | Single words | Bends the arm slowly and stiffly |
| 2 | Open to pressure | Only moans | Straightens the arm |
| 1 | Stay closed | No sound | No movement |

If the two arms react differently, score the better one. Pressure goes on a fingertip first, then on the muscle at the base of the neck or the notch above the eye. The scoring team strongly discourages rubbing the breastbone.

Only trained people should use pressure. If you are giving first aid, you do not need this score. Call 911 and check the breathing.

## What do 15, 13 to 14, 9 to 12 and 3 to 8 mean?

Higher is better. For head injuries the totals are grouped into three ranges.

| Total | Name used for head injuries | How it can look |
|---|---|---|
| 15 | Mild | Awake, clear and following commands |
| 13 to 14 | Mild | Awake but confused, for example E4 V4 M6 = 14 |
| 9 to 12 | Moderate | Drowsy, single words, for example E3 V3 M5 = 11 |
| 3 to 8 | Severe | No clear speech, for example E1 V2 M4 = 7 |

These names describe the first score and are no promise about recovery. The change matters more than one number: a person who goes from 15 to 13 needs attention at once.

## What if one part cannot be tested?

Write NT for that part and do not give a total. A person with a breathing tube cannot speak, and a swollen eye cannot open. That says nothing about the brain.

The common mistake is to write a 1 instead. A person who opens the eyes to sound and points to the pressure would become E3 V1 M5 = 9, although the voice was never tested. The correct entry is E3 VNT M5. The calculator above does the same: choose NT and the total disappears.

## How do you score infants and small children?

The adult version works without changes in children over 5, says the Glasgow team. Younger children often cannot tell you the date or follow a request. US forms therefore change the voice part, and for the youngest the top line of the movement part. There are several versions, and that is where people get confused.

| Voice score | EMS records, age 2 or younger (NEMSIS) | Hospital table for infants (CHOP, Merck Manual) | Adelaide scale (Glasgow team's page) |
|---|---|---|---|
| 5 | Smiles, follows sounds and objects | Coos and babbles | Talks normally |
| 4 | Cries but can be comforted | Irritable crying | Words |
| 3 | Moans, comforted only sometimes | Cries in response to pain | Vocal sounds |
| 2 | Cannot be comforted | Moans in response to pain | Cries |
| 1 | None | None | None |

Look at the last column. On the Adelaide scale a healthy newborn is expected to reach only 9, because crying counts 2 and there is less to expect from the movement. On the two US versions a healthy baby gets 15. So a number for a baby means nothing until you know which table was used.

The calculator uses the EMS version for children aged 2 or younger. If your class uses the cooing and babbling table, score the voice from that column. In every version, ask the parent whether this is how the child normally acts.

## Why is the total not enough?

Because one total can stand for very different people. There are 120 ways to combine the three parts and only 13 totals. We counted them: 18 different combinations add up to 9, and 17 each to 8 and 10. Only 3 and 15 have a single meaning.

The Glasgow team's own example is a total of 8. It can be E2 V2 M4, a person who reacts a little in all three parts. It can also be E1 V1 M6, a person who follows commands but does not open the eyes or speak. Report "E2 V2 M4, total 8" and the next person sees the difference.

The movement part can even stand alone. The national guideline for field triage used to ask for a total of 13 or less. Its 2021 version asks only whether an injured person can follow commands, because studies found the movement score about as good and easier to use. A movement score below 6 means high risk. On the same red list is an oxygen reading below 90 percent on room air, which takes a pulse oximeter to see.

{{product:pulse-oximeter}}

## Can you score these five patients?

Cover the right-hand column and try it. The cases are invented.

| What you see | Answer |
|---|---|
| Eyes open. Says his name and the city, but thinks it is 2009. Squeezes your hand and lets go when asked | E4 V4 M6 = 14 |
| Opens her eyes when you call. Says "water" and "no". Pushes your hand away when you press above her eye | E3 V3 M5 = 11 |
| Eyes stay closed. Groans under pressure and pulls the arm away quickly | E1 V2 M4 = 7 |
| Breathing tube. Opens the eyes to your voice, lifts two fingers and lowers them when asked | E3 VNT M6, no total |
| Baby, 10 months. Watches your keys, cries when touched and calms down with the mother | E4 V4 M6 = 14 on the EMS version |

The steps are easiest to learn in three small stacks, one card color for each part. Shuffle a stack and put it back in order.

{{product:index-cards}}

EMTs learn this scale in class. If you are on that path, see [how to become an EMT](/study-guides/first-aid-cpr/how-to-become-an-emt). For what to do before the ambulance arrives, start with our [first aid and CPR guides](/study-guides/first-aid-cpr) or the [recovery position](/study-guides/first-aid-cpr/recovery-position).

{{figure:infographic}}

## Sources

The Glasgow Coma Scale is copyright of the University of Glasgow, the scoring aid of Sir Graham Teasdale. We describe the steps in our own words and link to the originals.

- [Glasgow Coma Scale, the Glasgow Structured Approach](https://www.glasgowcomascale.org/): [what it is](https://www.glasgowcomascale.org/what-is-gcs/), [scoring aid](https://www.glasgowcomascale.org/gcs-aid/), [recording the score, with the example of a total of 8](https://www.glasgowcomascale.org/recording-gcs/), [questions about NT, children and scale versus score](https://www.glasgowcomascale.org/faq/)
- NEMSIS data dictionary, version 3.5: [eye](https://nemsis.org/media/nemsis_v3/release-3.5.0/DataDictionary/PDFHTML/EMSDEMSTATE/sections/elements/eVitals.19.xml), [verbal](https://nemsis.org/media/nemsis_v3/release-3.5.0/DataDictionary/PDFHTML/EMSDEMSTATE/sections/elements/eVitals.20.xml) and [motor](https://nemsis.org/media/nemsis_v3/release-3.5.0/DataDictionary/PDFHTML/EMSDEMSTATE/sections/elements/eVitals.21.xml) scores with the wording for age 2 and younger
- [National Guideline for the Field Triage of Injured Patients, recommendations of the 2021 expert panel](https://pmc.ncbi.nlm.nih.gov/articles/PMC9323557/)
- [NICE guideline NG232, Head injury: observations for people with a score of 15](https://www.nice.org.uk/guidance/ng232/chapter/Recommendations)
- [Children's Hospital of Philadelphia, modified scale for infants and children](https://www.chop.edu/clinical-pathway/acute-head-trauma-modified-glasgow-coma-scale-infants-and-children)
- [Merck Manual, modified scale for infants and children](https://www.merckmanuals.com/professional/multimedia/table/modified-glasgow-coma-scale-for-infants-and-children) and [traumatic brain injury](https://www.merckmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi)

Study material, not medical advice.

Last checked: January 1, 2027.
