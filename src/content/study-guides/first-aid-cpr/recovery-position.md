---
title: "Recovery Position: When to Use It, How to Do It and When to Start CPR"
slug: "recovery-position"
subject: "first-aid-cpr"
volume: 18100
publishAt: "2027-02-27T17:51:00.000Z"
updated: "2027-02-27"
answer: "The recovery position means lying on one side with the head tilted back a little, the mouth pointing down and the upper knee bent forward. Use it for a person who is unresponsive or not fully awake but breathing normally, with no sign of a neck, back, hip or pelvic injury. If breathing stops or turns into gasping, roll the person onto the back and start CPR."
metaTitle: "Recovery Position: When to Use It, Steps and CPR Rule"
metaDescription: "Use the recovery position when someone is unresponsive but breathing normally. Seven steps, the injury rule, babies and pregnancy, plus a decision tool."
products: ["cpr-face-shield", "first-aid-kit", "bls-manual"]
figures:
  diagram: {alt: "Simple figure of a person in the recovery position seen from above, with five labels: lower arm out of the way with the elbow bent, hand at the cheek, upper knee bent forward, head tilted back a little with the mouth pointing down, and chest free so every breath can be seen. Side notes: check breathing before you roll, leave a person with a possible spinal injury as found, use the left side in later pregnancy, and roll back for CPR if breathing stops", caption: "Five parts of the finished position. Sources: TCCC skill card (2021), Cleveland Clinic (2026), MedlinePlus, 2024 AHA and Red Cross guidelines.", width: 1600, height: 900}
  infographic: {alt: "Recovery position infographic: which of three actions fits, recovery position, CPR or leave as found; seven steps from checking the breathing to watching it; how the position changes for a baby, in later pregnancy, during a seizure and with a suspected spinal injury; and a warning that breathing trouble is easier to miss when a person lies on the side", caption: "Three outcomes, seven steps and four special cases. Sources: 2024 AHA and Red Cross guidelines, ILCOR 2025, American Red Cross, Cleveland Clinic.", width: 1200, height: 3402}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Recovery position, CPR or leave them as found?", "prompt": "Answer for the person in front of you, or for the case in your course question.", "start": "state", "questions": {"state": {"question": "What do you see?", "options": [{"label": "No response, or drowsy and confused", "next": "breath"}, {"label": "A seizure, still shaking", "next": "seizure"}, {"label": "Awake and alert, but short of breath", "next": "comfort"}, {"label": "Fainted, came round within a moment", "next": "faint"}]}, "breath": {"question": "Look at the chest for up to 10 seconds. Is the breathing normal?", "help": "Single gasps with long gaps are not normal breathing.", "options": [{"label": "Yes, regular and quiet", "next": "injury"}, {"label": "No breathing, or only gasps", "next": "cpr"}, {"label": "Very slow or shallow, and drugs may be involved", "next": "opioid"}, {"label": "I cannot tell", "next": "cprdoubt"}]}, "injury": {"question": "Could the neck, back, hip or pelvis be injured?", "help": "Think of a fall, a crash, a dive into shallow water or a blow to the head.", "options": [{"label": "No sign of it", "next": "who"}, {"label": "Yes, or I am not sure", "next": "spine"}]}, "spine": {"question": "Does something force you to move the person?", "options": [{"label": "No, the place is safe and the mouth is clear", "next": "leave"}, {"label": "Yes, there is vomit or blood in the mouth", "next": "logroll"}, {"label": "Yes, the place is dangerous", "next": "drag"}]}, "who": {"question": "Who is it?", "options": [{"label": "An adult, or a child over 1 year", "next": "side"}, {"label": "Someone in the later months of pregnancy", "next": "left"}, {"label": "A baby under 1 year", "next": "baby"}]}}, "results": {"side": {"badge": "Recovery position", "tone": "yes", "title": "Roll the person onto the side", "summary": "The 2024 AHA and Red Cross guidelines call this reasonable for a person with decreased alertness, no injury and normal breathing.", "steps": ["Call 911 or send someone to call.", "Near arm out, far hand to the cheek, far knee up, then roll toward you.", "Tilt the head back a little and point the mouth down.", "Stay and watch every breath."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person", "urlLabel": "American Red Cross: unresponsive and breathing"}, "left": {"badge": "Recovery position, left side", "tone": "yes", "title": "Choose the left side", "summary": "Lying on the left improves the blood flow in the later stages of pregnancy, according to the 2024 guidelines.", "steps": ["Call 911 and say that the person is pregnant.", "Kneel on the person's left side, so that the roll toward you ends on the left.", "Bend the upper knee well forward so the body does not roll back.", "Watch the breathing. If it stops, start CPR on the back."], "url": "https://my.clevelandclinic.org/health/treatments/recovery-position", "urlLabel": "Cleveland Clinic: recovery position"}, "baby": {"badge": "Hold the baby", "tone": "yes", "title": "A baby is held, not laid down", "summary": "Cleveland Clinic describes the infant version: on the side in your arms, face turned down, head a little lower than the stomach.", "steps": ["Call 911 on speaker.", "Support the head and the neck the whole time.", "Keep nose and mouth free.", "Feel each breath with the back of your hand."], "url": "https://my.clevelandclinic.org/health/treatments/recovery-position", "urlLabel": "Cleveland Clinic: infant position"}, "leave": {"badge": "Leave as found", "tone": "maybe", "title": "Do not move the person", "summary": "With normal breathing and a possible spinal, hip or pelvic injury, the safest position is the one you found.", "steps": ["Call 911.", "Tell the person to keep still, and steady the head with your hands if you were trained to.", "Keep the person warm.", "Check the breathing until help takes over."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person", "urlLabel": "American Red Cross: unresponsive and breathing"}, "logroll": {"badge": "Roll in one piece", "tone": "maybe", "title": "A blocked airway comes before the spine", "summary": "MedlinePlus says to roll the whole body at one time if a person with a possible spinal injury vomits.", "steps": ["Get a second person to help if you can.", "Support the neck and back and keep the head in line with the body.", "Roll everything together onto the side and let the mouth drain.", "Hold that line until EMS arrives."], "url": "https://medlineplus.gov/ency/article/000022.htm", "urlLabel": "MedlinePlus: unconsciousness"}, "drag": {"badge": "Move, then reassess", "tone": "maybe", "title": "Get out of danger first", "summary": "An unsafe place is one of the few reasons to move a person with a possible spinal injury.", "steps": ["Only go in if it is safe for you.", "Move the person in a straight line, as short a way as possible.", "Check the breathing again when you stop.", "Then leave the person still and wait for EMS."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person", "urlLabel": "American Red Cross: unresponsive and breathing"}, "cpr": {"badge": "CPR now", "tone": "no", "title": "On the back, and start CPR", "summary": "No response and no normal breathing means cardiac arrest until proven otherwise. The recovery position would cost time.", "steps": ["Call 911 on speaker and send someone for an AED.", "Push hard and fast in the center of the chest, 100 to 120 a minute.", "Use the AED as soon as it arrives.", "Go on until the person clearly wakes up or EMS takes over."], "url": "/study-guides/first-aid-cpr/when-a-patient-is-unconscious-and-non-responsive-should-cpr", "urlLabel": "StudyDex: when to start CPR"}, "cprdoubt": {"badge": "Treat as arrest", "tone": "no", "title": "When in doubt, start CPR", "summary": "The Red Cross says that compressions on someone who is still breathing do not cause life-threatening injuries. Waiting can.", "steps": ["Call 911 on speaker. The dispatcher helps you judge the breathing.", "Turn the person onto the back.", "Start compressions.", "Stop if the person moves, speaks or breathes normally."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-cardiac-arrest", "urlLabel": "American Red Cross: adult cardiac arrest"}, "opioid": {"badge": "Call 911, naloxone", "tone": "no", "title": "Think of an opioid overdose", "summary": "Slow or irregular breathing is not normal breathing. The Red Cross names it as a sign of overdose together with bluish skin and no response.", "steps": ["Call 911.", "Give naloxone if you have it.", "If the breathing stops or turns to gasps, start CPR.", "If normal breathing returns but the person is not awake, use the recovery position and stay. Naloxone can wear off."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/opioid-overdose", "urlLabel": "American Red Cross: opioid overdose"}, "seizure": {"badge": "On the side if you can", "tone": "yes", "title": "Turn the person on the side without force", "summary": "During a seizure the person cannot protect the airway. Holding them down is wrong.", "steps": ["Move furniture and hard objects away.", "Turn the person on the side if nobody gets hurt by it.", "Put nothing in the mouth, and time the seizure.", "Call 911 for a first seizure, one over 5 minutes, one that repeats, or if the person is pregnant, injured or in water."], "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/seizures", "urlLabel": "American Red Cross: seizures"}, "comfort": {"badge": "Let them sit", "tone": "maybe", "title": "An alert person chooses the position", "summary": "Most people who are short of breath want to sit up. Do not lay them down.", "steps": ["Call 911 for severe trouble breathing.", "Help the person sit up and lean forward if that feels better.", "Ask about their inhaler or other medicine.", "If they become drowsy, start again at the first question."], "url": "/study-guides/first-aid-cpr/a-person-who-responds-but-is-not-fully-awake-should-be-placed", "urlLabel": "StudyDex: which position for which person"}, "faint": {"badge": "Flat, legs raised", "tone": "maybe", "title": "After a simple faint, lie flat for a while", "summary": "MedlinePlus advises lying flat with the feet raised about 12 inches. The recovery position is for people who do not come round.", "steps": ["Lay the person flat and raise the feet.", "Give something sweet to eat or drink only when they are fully awake, and only if low blood sugar is likely.", "Call 911 for chest pain, an injury, pregnancy, or if they do not wake within a minute."], "url": "https://medlineplus.gov/ency/article/000022.htm", "urlLabel": "MedlinePlus: unconsciousness and fainting"}}, "footnote": "Study material for first aid courses, not medical advice. In a real emergency call 911 first and follow the dispatcher."}
  caption: "Built from American Red Cross pages, the 2025 ILCOR first aid review, MedlinePlus and Cleveland Clinic (updated March 2026). The 2024 AHA and Red Cross guidelines were read in excerpts only."
faq:
  - q: "Which side is best for the recovery position?"
    a: "Either side works for most people, so use the one you can reach. A member of the Red Cross science council describes the left side as ideal. In the later months of pregnancy the left side is the right answer, because the weight of the baby can press on a large vein when the person lies on the back or the right side."
  - q: "Do you put someone in the recovery position after CPR?"
    a: "Yes, if normal breathing comes back and the person is still not awake, and nothing suggests a spinal injury. Stop compressions only for a clear sign of life. Then roll the person onto the side and keep watching, because the heart can stop again. Roll back and restart CPR if breathing stops."
  - q: "Is the recovery position the same as the rescue position?"
    a: "Yes. Cleveland Clinic uses both names for it. You may also read side-lying or lateral recumbent position in guidelines. US course books say recovery position. It has nothing to do with rescue breathing, which is done with the person on the back."
  - q: "What is the HAINES position?"
    a: "The letters stand for High Arm IN Endangered Spine. It is a version for a possible neck injury, with the lower arm stretched up past the head as support. Cleveland Clinic says not to try it without training. For untrained helpers the US rule is simpler: leave the person as found."
  - q: "Can one person roll a heavy adult?"
    a: "Usually. The bent far knee is the lever. When you pull it toward you, the hip turns and the body follows, so you need little strength. The military skill card notes that the casualty's body weight should help the roll. Keep your other hand under the cheek to guide the head."
  - q: "How long can someone stay in the recovery position?"
    a: "Until EMS takes over or the person is fully awake. The US guidance used for this page sets no time limit. What counts is that you stay and keep checking the breathing. If you cannot see from this angle whether the person breathes, turn them on the back and check again."
---
## What is the recovery position?

**It is a stable position on the side that keeps the airway open.** The head is tilted back a little, the mouth points down and the upper knee is bent forward so the body cannot roll. If the person vomits, the fluid runs out of the mouth and not into the lungs. An unconscious person has no cough to protect them, and the tongue can fall back when they lie face up.

It is meant for one group: people who do not respond, or are not fully awake, but breathe normally. It does not treat the cause. It buys time until EMS arrives.

## When do you use it, and when not?

Use it when three things are true: reduced alertness, normal breathing, no sign of an injury to the neck, back, hip or pelvis. If one is missing, do something else.

{{figure:diagram}}

- **Breathing is missing or only gasps:** CPR on the back.
- **An injury is possible:** leave the person as found. The exceptions are danger, CPR, bleeding you cannot reach, and a mouth full of vomit or blood.
- **The person is awake and alert:** let them choose. Most will sit up.

Typical cases are the sleepy phase after a seizure, low blood sugar, and an overdose once normal breathing is back. The course question behind this topic, with every position compared, is covered in [where to place a person who responds but is not fully awake](/study-guides/first-aid-cpr/a-person-who-responds-but-is-not-fully-awake-should-be-placed).

## How do you put someone in the recovery position?

1. **Check.** Shout, tap, and look for normal breathing for no more than 10 seconds. Call 911.
2. **Kneel** beside the person, who lies on the back. You will roll them toward you, so leave yourself room.
3. **Near arm out.** Place it at a right angle to the body, elbow bent, palm up.
4. **Far hand to the near cheek.** Hold it there, back of the hand against the face.
5. **Far knee up.** With your other hand, pull the far knee up until the foot is flat on the floor.
6. **Roll toward you** by pulling the knee. Guide the head with your hand.
7. **Adjust and watch.** Hip and knee at right angles, head tilted back a little, mouth down. Keep the person warm and watch each breath.

The sources agree on the idea and differ in detail. Any of these is right in a class that teaches it.

| Detail | Red Cross | MedlinePlus | Cleveland Clinic | Military (TCCC) |
|---|---|---|---|---|
| Lower arm | Up, the head rests on it | Not described | L-shape, hand level with the head | Right angle, elbow bent, hand up |
| Upper hand | Against the face | Not described | Flat against the cheek | Back of the hand on the cheek |
| Knees | One or both bent | Upper hip and knee at right angles | Upper knee bent, lower leg straight | Upper knee bent, resting on the floor |
| Head | Facing out, with room to drain | Tilted back gently | Neck slightly extended, face down | Chin raised, head tilted back |
| Side | Left is ideal | Toward you | Left in pregnancy | Toward you |

## Recovery position or CPR: what decides?

The breathing. A person who does not respond and does not breathe normally needs CPR, and every second on the side is lost. Gasping fools many helpers: slow, noisy, single breaths with long gaps are a sign of cardiac arrest. More on that is in [the signs that indicate cardiac arrest](/study-guides/first-aid-cpr/which-of-the-following-would-indicate-cardiac-arrest-select-2).

The recovery position has a known weak point here. The 2024 guidelines warn that people notice later that breathing has stopped when the person lies on the side, and so they start compressions later. The international review behind the advice rates the evidence as very low certainty and tells you to turn the person onto the back if you cannot judge the breathing.

So the roll is not the end of the job. Keep one hand near the mouth, look at the chest, and be ready to roll back. If you may have to give rescue breaths later, a face shield on your key ring is easier to find than one in a cabinet.

{{product:cpr-face-shield}}

## What changes for a baby, in pregnancy or after an injury?

| Person | What to do | Source |
|---|---|---|
| Baby under 1 year | Hold on the side in your arms, face down, head a little lower than the stomach | Cleveland Clinic, 2026 |
| Child over 1 year | Same as an adult | Cleveland Clinic, 2026 |
| Later pregnancy | Left side | 2024 AHA and Red Cross guidelines |
| Seizure still going on | On the side if nobody gets hurt, nothing in the mouth | American Red Cross |
| Possible spinal injury, mouth clear | Leave as found | 2024 guidelines; Red Cross |
| Possible spinal injury, vomiting | Roll the whole body at one time, head in line | MedlinePlus |
| Found face down | Onto the back to check the breathing, unless a spinal injury is possible | American Red Cross |

## Can you pick the right action?

Cover the right column and answer first.

| Case | Answer |
|---|---|
| Coworker on the floor, no response, breathes quietly, no fall seen | Recovery position, call 911 |
| Runner collapses, no response, gasps every few seconds | CPR and AED |
| Painter fell from a ladder, groans, breathes normally | Leave as found, call 911 |
| Diabetic visitor, confused and sleepy, breathing normally | Recovery position, call 911 |
| Woman with asthma, alert, sits and struggles for air | Let her sit, call 911 |
| Man on his side after a seizure, chest no longer moves | Onto the back, start CPR |

For the order of a whole response, see [when an unresponsive person needs CPR](/study-guides/first-aid-cpr/when-a-patient-is-unconscious-and-non-responsive-should-cpr), or browse the [first aid and CPR guides](/study-guides/first-aid-cpr).

{{figure:infographic}}

## Sources

- [2024 AHA and American Red Cross Guidelines for First Aid](https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines)
- [AHA 2025 Guidelines, Part 7: Adult Basic Life Support](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001369)
- [ILCOR, 2025 International Consensus on First Aid Science (PDF)](https://ilcor.org/uploads/FA-2025-COSTR-Full-Chapter.pdf)
- [American Red Cross, Unresponsive and Breathing Person](https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person)
- [American Red Cross, Adult Cardiac Arrest](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-cardiac-arrest)
- [American Red Cross, Seizures](https://www.redcross.org/take-a-class/resources/learn-first-aid/seizures)
- [American Red Cross, Opioid Overdose](https://www.redcross.org/take-a-class/resources/learn-first-aid/opioid-overdose)
- [MedlinePlus, Unconsciousness: first aid](https://medlineplus.gov/ency/article/000022.htm)
- [Cleveland Clinic, Recovery Position (updated March 6, 2026)](https://my.clevelandclinic.org/health/treatments/recovery-position)
- [Tactical Combat Casualty Care skill card TCCC-CMC-SC-31, Recovery Position, April 22, 2021 (PDF, copy hosted by tccc.org.ua)](https://tccc.org.ua/files/downloads/skill-card-recovery-position-en.pdf)

Study material, not medical advice.

Last checked: January 1, 2027.
