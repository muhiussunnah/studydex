---
title: "Port and Starboard on a Boat: Which Side Is Which"
slug: "port-and-starboard"
subject: "boating-license"
volume: 9900
publishAt: "2027-02-25T21:25:00.000Z"
updated: "2027-02-25"
answer: "Port is the left side of a boat and starboard is the right side when you face the bow, the front. Port has a red light and starboard has a green light. The sides never change, even when you turn around. To remember it: port and left both have four letters."
metaTitle: "Port and Starboard on a Boat: Which Side Is Which?"
metaDescription: "Port is left and red, starboard is right and green when you face the bow. Use the side finder, learn an easy memory trick and see which boat gives way."
products: ["life-jacket", "safety-whistle", "throwable-cushion"]
figures:
  diagram: {alt: "Boat seen from above with the bow at the top. Port is the left side with a red light over 112.5 degrees, starboard is the right side with a green light over 112.5 degrees, and the stern has a white light over 135 degrees. A list explains what red and green, red only, green only and white only mean at night", caption: "The three light sectors add up to a full circle. Drawn by StudyDex from the Inland Navigation Rules.", width: 1600, height: 900}
  infographic: {alt: "Port and starboard infographic: port is left with a red light, starboard is right with a green light; a table of where the sides are when you face the bow, the stern or out over a side; light arcs of 225, 135 and 112.5 degrees; head-on, crossing and overtaking rules; and red right returning for buoys", caption: "The basics on one page: sides, lights, who gives way, and the buoy rule that people mix up.", width: 1200, height: 3334}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from the Inland Navigation Rules (33 CFR part 83). 12 answers for sides, night lights and daylight meetings."
  props: {"title": "Which side is it, and who gives way?", "prompt": "Pick what you see. You get the side, the direction of the other boat and what to do.", "start": "q1", "questions": {"q1": {"question": "What do you want to know?", "options": [{"label": "Which side of the boat is this?", "next": "q_face"}, {"label": "What do the lights of another boat tell me?", "next": "q_light"}, {"label": "Who gives way in daylight?", "next": "q_day"}]}, "q_face": {"question": "Which way are you facing?", "options": [{"label": "Toward the bow (the front)", "next": "q_bow"}, {"label": "Toward the stern (the back)", "next": "q_stern"}, {"label": "Out over one side of the boat", "next": "q_out"}]}, "q_bow": {"question": "Where is the thing you want to name?", "options": [{"label": "On my left", "next": "r_port"}, {"label": "On my right", "next": "r_star"}, {"label": "In front of me", "next": "r_ahead"}, {"label": "Behind me", "next": "r_astern"}]}, "q_stern": {"question": "Where is the thing you want to name?", "help": "You look backward, so left and right are swapped. The boat has not changed.", "options": [{"label": "On my left", "next": "r_star"}, {"label": "On my right", "next": "r_port"}, {"label": "In front of me", "next": "r_astern"}, {"label": "Behind me", "next": "r_ahead"}]}, "q_out": {"question": "Where is the bow now?", "help": "You are looking out over the side you want to name.", "options": [{"label": "On my right-hand side", "next": "r_port"}, {"label": "On my left-hand side", "next": "r_star"}]}, "q_light": {"question": "Which lights do you see?", "help": "A motorboat under way shows a white light together with its colored sidelights.", "options": [{"label": "Red and green, with a white light above", "next": "r_head"}, {"label": "Red, no green", "next": "q_red"}, {"label": "Green, no red", "next": "q_green"}, {"label": "Only white", "next": "q_white"}, {"label": "Red or green or both, but no white light", "next": "r_sail"}]}, "q_red": {"question": "Where is that boat?", "help": "Red is its port side. It moves from your right to your left.", "options": [{"label": "Ahead or on my starboard (right) side", "next": "r_give"}, {"label": "On my port (left) side", "next": "r_away"}]}, "q_green": {"question": "Where is that boat?", "help": "Green is its starboard side. It moves from your left to your right.", "options": [{"label": "Ahead or on my port (left) side", "next": "r_stand"}, {"label": "On my starboard (right) side", "next": "r_away"}]}, "q_white": {"question": "Are you catching up with it?", "options": [{"label": "Yes, I am coming up from behind", "next": "r_over"}, {"label": "No, or I cannot tell", "next": "r_white"}]}, "q_day": {"question": "Two motorboats, and you may collide. Where is the other boat?", "help": "If the direction to the other boat stays the same while it gets closer, you are on a collision course.", "options": [{"label": "Straight ahead, coming at me", "next": "r_head"}, {"label": "Crossing from my starboard (right) side", "next": "r_give"}, {"label": "Crossing from my port (left) side", "next": "r_stand"}, {"label": "In front, and I am catching up", "next": "r_over"}, {"label": "Behind me, and it is catching up", "next": "r_being"}, {"label": "One of us is under sail", "next": "r_sail"}]}}, "results": {"r_port": {"badge": "Port", "tone": "no", "title": "That is the port side", "summary": "Port is the left side when you face the bow. Its light is red.", "steps": ["Turn to face the bow and check: it must now be on your left.", "Say port, not left. It means the same side for everybody on board."], "url": "https://oceanservice.noaa.gov/facts/port-starboard.html", "urlLabel": "NOAA on port and starboard"}, "r_star": {"badge": "Starboard", "tone": "yes", "title": "That is the starboard side", "summary": "Starboard is the right side when you face the bow. Its light is green.", "steps": ["Turn to face the bow and check: it must now be on your right.", "Say starboard, not right. It means the same side for everybody on board."], "url": "https://oceanservice.noaa.gov/facts/port-starboard.html", "urlLabel": "NOAA on port and starboard"}, "r_ahead": {"badge": "Ahead", "tone": "maybe", "title": "It is forward or ahead", "summary": "Forward means toward the bow, on the boat. Ahead means in front of the boat, on the water.", "steps": ["Use forward for a place on board.", "Use ahead for a buoy, a boat or land in front of you."], "url": "https://oceanservice.noaa.gov/facts/port-starboard.html", "urlLabel": "NOAA on port and starboard"}, "r_astern": {"badge": "Astern", "tone": "maybe", "title": "It is aft or astern", "summary": "Aft means toward the stern, on the boat. Astern means behind the boat, on the water.", "steps": ["Use aft for a place on board.", "Use astern for something behind the boat."], "url": "https://oceanservice.noaa.gov/facts/port-starboard.html", "urlLabel": "NOAA on port and starboard"}, "r_head": {"badge": "Both turn", "tone": "maybe", "title": "Head-on: both boats turn to starboard", "summary": "You see both sidelights, so it is coming at you or nearly so. Neither boat has the right of way.", "steps": ["Slow down and turn clearly to your right.", "Pass port side to port side.", "If you are not sure it is head-on, act as if it is.", "On some rivers a boat going downstream has the right of way."], "url": "https://www.law.cornell.edu/cfr/text/33/83.14", "urlLabel": "Read the rule (33 CFR 83.14)"}, "r_give": {"badge": "Give way", "tone": "no", "title": "You are the give-way boat", "summary": "A motorboat crossing from your starboard side goes first. At night you see its red light.", "steps": ["Slow down, stop or turn early, so the other boat can see it.", "Do not cross in front of it.", "Exception: on the Great Lakes and Western Rivers a boat crossing the river gives way to one going up or down."], "url": "https://www.law.cornell.edu/cfr/text/33/83.15", "urlLabel": "Read the rule (33 CFR 83.15)"}, "r_stand": {"badge": "Stand on", "tone": "yes", "title": "You are the stand-on boat", "summary": "A motorboat crossing from your port side must keep out of your way. At night you see its green light.", "steps": ["Keep your course and speed, and keep watching.", "If it clearly does not give way, you may act. When a crash is close, you must act.", "Avoid turning to port for a boat on your port side."], "url": "https://www.law.cornell.edu/cfr/text/33/83.17", "urlLabel": "Read the rule (33 CFR 83.17)"}, "r_over": {"badge": "Give way", "tone": "no", "title": "You are overtaking: keep clear", "summary": "The boat that catches up keeps out of the way, on either side, until it is past and clear.", "steps": ["You count as overtaking when you come up from behind, where only its white sternlight shows at night.", "Not sure? Assume you are overtaking."], "url": "https://www.law.cornell.edu/cfr/text/33/83.13", "urlLabel": "Read the rule (33 CFR 83.13)"}, "r_being": {"badge": "Stand on", "tone": "yes", "title": "You are being overtaken", "summary": "The other boat has to keep clear of you.", "steps": ["Keep your course and speed.", "Look around before any turn, because it may pass on either side."], "url": "https://www.law.cornell.edu/cfr/text/33/83.17", "urlLabel": "Read the rule (33 CFR 83.17)"}, "r_away": {"badge": "Watch it", "tone": "maybe", "title": "It should pass clear of you", "summary": "Seen on this side, that color means the boat is passing you there or going away. It should not cross in front of you while you go straight ahead.", "steps": ["Keep watching. If you both turn, the picture changes.", "If the direction to it stays the same while it gets closer, treat it as a collision risk."], "url": "https://www.law.cornell.edu/cfr/text/33/83.21", "urlLabel": "Read the rule (33 CFR 83.21)"}, "r_white": {"badge": "Slow down", "tone": "maybe", "title": "A stern, an anchored boat or a small rowing boat", "summary": "One white light can be a sternlight, an anchor light or the lantern of a boat under oars.", "steps": ["Slow down until you know which one it is.", "Give it plenty of room on either side."], "url": "https://www.law.cornell.edu/cfr/text/33/83.25", "urlLabel": "Read the rule (33 CFR 83.25)"}, "r_sail": {"badge": "Under sail", "tone": "no", "title": "Motorboats keep clear of sailing boats", "summary": "A boat under sail shows sidelights and a sternlight, but no white light at the front. A motorboat keeps out of its way.", "steps": ["A sailing boat with its engine running counts as a motorboat.", "A sailing boat that overtakes you still has to keep clear.", "If both boats sail: with the wind on different sides, the one with the wind on its port side gives way."], "url": "https://www.law.cornell.edu/cfr/text/33/83.18", "urlLabel": "Read the rule (33 CFR 83.18)"}}, "footnote": "For learning only. On the water, every skipper has to avoid a collision, whatever the finder says. Commercial, fishing, towing and tied-up boats have extra rules, and so do some rivers."}
faq:
  - q: "Is port left or right?"
    a: "Port is left when you stand on the boat and face the bow. If you turn around and look at the stern, the port side is on your right hand, because the name belongs to the boat and not to you. Starboard is always the opposite side."
  - q: "Why do boats use port and starboard instead of left and right?"
    a: "Because left and right depend on the person. Two crew members who face each other would point to different sides. Port and starboard are fixed parts of the boat, so an order such as turn to starboard means the same thing to everybody."
  - q: "Which side of a boat has the red light?"
    a: "The port side, which is the left. The starboard side has the green light. On a small boat both colors may sit in one lamp at the bow. The lights have to be on from sunset to sunrise, and also in fog or other poor visibility."
  - q: "Do kayaks and rowboats have a port and starboard side?"
    a: "Yes. Every boat with a bow has both sides, and the names work in the same way. The lights differ. A boat under oars may show red and green sidelights, but a white light kept ready to show in time to prevent a collision is enough under the Inland Rules."
  - q: "Does starboard always have the right of way?"
    a: "No. In a crossing of two motorboats, the boat on the other one's starboard side goes first. That rule does not cover the rest. An overtaking boat keeps clear on either side, both boats turn when they meet head-on, and a motorboat usually keeps clear of a boat under sail."
  - q: "Do ships and airplanes use the same colors as boats?"
    a: "Yes. The rule for red on port and green on starboard covers a rowboat with sidelights and a cargo ship in the same way. Large airplanes follow the same pattern: the FAA design rule puts a red light on the left and a green light on the right, seen toward the nose."
---
## What is port and starboard on a boat?

**Port is the left side and starboard is the right side, seen by a person who faces the bow.** The bow is the front of the boat. The words name fixed parts of the boat, so they do not flip when you turn around.

That is the reason to use them. "Look left" is useless on a boat where one person faces forward and another faces back. "Look to port" points everybody to the same side.

| You are facing | Port side is | Starboard side is |
|---|---|---|
| The bow (front) | On your left | On your right |
| The stern (back) | On your right | On your left |
| Out over the port side | In front of you | Behind you |
| Out over the starboard side | Behind you | In front of you |

## Which side is port and starboard at night?

**Red is port and green is starboard. The federal rule puts a red light on the port side and a green light on the starboard side of every motorboat and sailboat that carries sidelights.**

{{figure:diagram}}

Each colored light shines from straight ahead to a little behind the middle of the boat, 112.5 degrees on its own side. The white sternlight covers the other 135 degrees. Because of this, the color you see tells you which side of the other boat faces you, and which way it is going.

| Lights you see | What faces you | Where it is heading |
|---|---|---|
| Red and green, white above | The bow | Toward you |
| Red and white | Its port side | From your right to your left |
| Green and white | Its starboard side | From your left to your right |
| White only | The stern, or a boat at anchor | Away from you, or nowhere |
| Red or green, no white | A boat under sail or oars | The color tells the side, as above |

A motorboat shorter than 12 meters (39.4 feet) may use one white light that shines all around in place of the two separate white lights. The colored lights stay the same.

## How do you remember port and starboard?

**Count letters. Port has four letters and so does left.** The colors fit the same idea, because all the short words belong together:

- **Short:** port (4), left (4), red (3).
- **Long:** starboard (9), right (5), green (5).

If you prefer a sentence, use this one: the ship has *left port*. It puts both words next to each other. One trick is enough. Say it while you point at the side, first facing the bow and then facing the stern. The second time is the real test, because your hands swap and the boat does not.

## Why does it matter who is on the starboard side?

**In a crossing, the motorboat that has the other one on its starboard side has to give way.** This is Rule 15. The colors help you at night: a boat that crosses from your right shows you its red light, so you slow down or turn. A boat that crosses from your left shows you green, so you keep your course and speed.

| Situation, two motorboats | Who gives way | Rule |
|---|---|---|
| Head-on | Both turn to starboard and pass port to port | 14 |
| Other boat crosses from your starboard side | You do | 15 |
| Other boat crosses from your port side | The other boat does. You keep course and speed | 15 and 17 |
| You catch up from behind | You do, on either side | 13 |

Green is not a promise. Rule 17 lets you act as soon as it is clear that the other boat is not giving way, and it orders you to act when a crash can no longer be avoided by the other boat alone.

Rivers have two exceptions. On the Great Lakes, the Western Rivers and other waters the Coast Guard names, a motorboat that crosses the river keeps clear of one that runs up or down it. When two motorboats meet there, the one going downstream with the current has the right of way.

These are the Inland Rules for US rivers, lakes and harbors. The international rules use the same sides and almost the same words for these situations. One real difference is the horn. Inland, one short blast tells the other boat that you intend to leave it on your port side. At sea, one short blast says that you are turning to starboard. Boats under 12 meters do not need the full whistle from the rule, but they must carry some other way to make an efficient sound signal.

{{product:safety-whistle}}

## Bow, stern, fore and aft: what are the other directions?

**The bow is the front and the stern is the back. Forward and aft are the directions toward them.** Boating courses teach these words together with port and starboard:

| Word | Meaning |
|---|---|
| Bow | Front part of the boat |
| Stern | Back part of the boat |
| Forward | Toward the bow, on board |
| Aft | Toward the stern, on board |
| Ahead | In front of the boat, on the water |
| Astern | Behind the boat, or moving backward |
| Abeam | Straight out from either side, at a right angle to the keel |
| Abaft | Farther toward the stern than something else |

"Fore and aft" means along the length of the boat, from front to back. The words matter in an emergency too. A shout of "person overboard, port side" tells the driver where to look, and a throwable cushion near the helm can go out on that side at once.

{{product:throwable-cushion}}

You anchor from the bow and not from the stern. The reason is in our guide on [what to do when anchoring](/study-guides/boating-license/which-of-the-following-should-you-do-when-anchoring).

## Where do the words port and starboard come from?

**Starboard means the steering side. Port is the side that was tied to the dock.** Old ships had a steering oar on the right side of the stern. The Old English words for "steer" and "side of a boat" became starboard, as NOAA explains.

The oar would get damaged against a dock, so the ship was loaded from its left side. That side was called larboard. Larboard and starboard sound too much alike for shouted orders. In 1844 the British Admiralty ordered its ships to say port, and larboard later fell out of use.

## Why are red buoys on the starboard side?

**Buoys mark the channel, not your boat, so their colors do not follow the light colors.** In the United States you keep red markers on your starboard side when you come back from the sea. People learn it as "red, right, returning". Going out, the red markers are on your port side.

This is the most common mix-up. Keep two rules apart: a red light on a boat means its port side, and a red buoy means the right edge of the channel on the way in. Large parts of the world use the opposite buoy colors, so check the local rule before you rent a boat abroad.

The Coast Guard publishes these rules. Our guide to [Coast Guard basic training](/study-guides/military-standards/coast-guard-basic-training) shows how its recruits start, and the [military alphabet](/study-guides/military-standards/military-alphabet) helps you spell a boat name over the radio. For more boating questions, see the [boating license study guides](/study-guides/boating-license). Our finder and tables are practice material, not the official test of your state.

{{figure:infographic}}

## Sources

- [33 CFR 83.21, Definitions of lights (Rule 21)](https://www.law.cornell.edu/cfr/text/33/83.21), and [Rule 23 on motorboats](https://www.law.cornell.edu/cfr/text/33/83.23)
- 33 CFR part 83: [Rule 12, two sailboats](https://www.law.cornell.edu/cfr/text/33/83.12), [Rule 13, overtaking](https://www.law.cornell.edu/cfr/text/33/83.13), [Rule 14, head-on](https://www.law.cornell.edu/cfr/text/33/83.14), [Rule 15, crossing](https://www.law.cornell.edu/cfr/text/33/83.15), [Rule 17, stand-on vessel](https://www.law.cornell.edu/cfr/text/33/83.17), [Rule 18, sail and power](https://www.law.cornell.edu/cfr/text/33/83.18), [Rule 25, sails and oars](https://www.law.cornell.edu/cfr/text/33/83.25), [Rule 33, sound equipment](https://www.law.cornell.edu/cfr/text/33/83.33), [Rule 34, signals](https://www.law.cornell.edu/cfr/text/33/83.34)
- [14 CFR 25.1385, Position lights on airplanes](https://www.law.cornell.edu/cfr/text/14/25.1385)
- [33 CFR 62.25, Lateral marks](https://www.law.cornell.edu/cfr/text/33/62.25)
- [U.S. Coast Guard Navigation Rules, International and Inland (copy at Woods Hole Oceanographic Institution)](https://www.whoi.edu/wp-content/uploads/2020/04/USCG-Navigation-Rules_International-Inland.pdf)
- [U.S. Coast Guard, A Boater's Guide to the Federal Requirements for Recreational Boats (November 2023)](https://www.uscgboating.org/assets/1/AssetManager/Boaters-Guide-to-Federal-Requirements-for-Receational-Boats-20231108.pdf)
- [NOAA National Ocean Service, Why do ships use port and starboard](https://oceanservice.noaa.gov/facts/port-starboard.html)
- [Royal Museums Greenwich, Port and starboard](https://www.rmg.co.uk/stories/maritime-history/port-starboard), and [Naval Historical Society of Australia, The origin of port side](https://navyhistory.au/the-origin-of-port-side-to/), for the 1844 order
- [New York State Parks, Public Vessel Operator's Study Guide (2026)](https://parks.ny.gov/sites/default/files/2026-04/Public%20Vessel%20Operators%20Study%20Guide%202026(1)_0.pdf), directional terms and lights

Last checked: January 1, 2027.
