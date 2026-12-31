---
title: "How to Fold a Flag Into a Triangle: Steps, Fold Count and What the 13 Folds Mean"
slug: "how-to-fold-a-flag"
subject: "military-standards"
volume: 4400
publishAt: "2027-03-28T21:50:00.000Z"
updated: "2027-03-28"
answer: "To fold a US flag, two people hold it flat at waist height and fold it in half lengthwise twice, with the blue field on the outside. Then fold triangles from the striped end toward the blue, and tuck the last edge into the pocket. Only blue and white stars should show."
metaTitle: "How to Fold a Flag Into a Triangle, Step by Step"
metaDescription: "Fold a US flag with two people in 8 steps, finish with only blue and stars showing, and see how many folds your flag size needs. Is 13 the law? No."
products: ["index-cards", "cube-timer", "highlighters"]
figures:
  diagram: {alt: "Six drawings of a US flag being folded: held flat, striped half folded over the blue field, folded lengthwise again with the blue outside, first triangle at the striped end, point turned inward, and the finished blue triangle with white stars.", caption: "The six stages of the triangle fold, drawn from VA Form 27-2008 and Army TC 3-21.5. Not to scale.", width: 1600, height: 900}
  infographic: {alt: "Infographic on folding the US flag: number of triangular folds by flag size, finished triangle sizes, four ways red ends up showing, what the law says about the 13 folds, and three rifle volleys compared with a 21-gun salute.", caption: "Fold counts by size, the usual mistakes and two common mix-ups. Fold counts are our own calculation.", width: 1200, height: 3446}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Own geometry. The burial and Army sizes come from Executive Order 10834 and TC 3-21.5 (May 2021), the others are common store sizes. The folding method is the one on VA Form 27-2008. Checked with a simulation of every fold."
  props: {"title": "Flag fold calculator", "prompt": "Pick a flag size. The tool shows how many triangles to expect, how much cloth is left to tuck in and how big the finished triangle is.", "unitSwitch": false, "inputs": [{"id": "size", "label": "Flag size", "options": [{"label": "2 x 3 ft", "value": "s23"}, {"label": "2.5 x 4 ft", "value": "s254"}, {"label": "3 x 5 ft", "value": "s35"}, {"label": "4 x 6 ft", "value": "s46"}, {"label": "5 x 8 ft", "value": "s58"}, {"label": "5 x 9.5 ft, burial flag and Army storm flag", "value": "burial"}, {"label": "6 x 10 ft", "value": "s610"}, {"label": "8 x 12 ft", "value": "s812"}, {"label": "10 x 15 ft", "value": "s1015"}, {"label": "6 ft 8 in x 12 ft, Army field flag", "value": "field"}, {"label": "8 ft 11 3/8 in x 17 ft, Army post flag", "value": "post"}, {"label": "20 x 38 ft, Army garrison flag", "value": "garrison"}, {"label": "Another size (fill in below)", "value": "own"}], "default": "s35"}, {"id": "way", "label": "Lengthwise folds", "options": [{"label": "Two, the normal way", "value": "two"}, {"label": "Three, for a very large flag", "value": "three"}], "default": "two"}, {"id": "cuff", "label": "Cuff folded in first at the striped end, in inches", "min": 0, "max": 24, "default": 0, "help": "Leave 0 if you start with the first triangle. An Army flag detail folds a 4-inch cuff."}, {"id": "ownh", "label": "Another size: short side, in inches", "min": 12, "max": 360, "default": 36}, {"id": "ownf", "label": "Another size: long side, in inches", "min": 36, "max": 720, "default": 60}], "tables": {"dims": {"columns": ["h", "f"], "rows": ["s23 24 36", "s254 30 48", "s35 36 60", "s46 48 72", "s58 60 96", "burial 60 114", "s610 72 120", "s812 96 144", "s1015 120 180", "field 80 144", "post 107.375 204", "garrison 240 456", "own 0 0"]}}, "checks": [{"when": "size == \"own\" and ownf < ownh * 1.2", "text": "This method needs a flag that is clearly longer than it is high. Check that you entered the short side first."}], "results": [{"id": "hh", "label": "h", "formula": "if(size == \"own\", ownh, dims(size, \"h\"))", "hidden": true}, {"id": "ff", "label": "f", "formula": "if(size == \"own\", ownf, dims(size, \"f\"))", "hidden": true}, {"id": "strip", "label": "s", "formula": "hh / if(way == \"three\", 8, 4)", "hidden": true}, {"id": "whole", "label": "m", "formula": "max(1, floor((ff - cuff) / strip + 0.0001))", "hidden": true}, {"id": "tri", "label": "Triangular folds to expect", "formula": "2 * whole - 1", "decimals": 0, "bands": [{"when": "value == 11 and way == \"two\"", "badge": "13 folds in all", "tone": "yes", "text": "Two lengthwise folds plus 11 triangles. This is one way to arrive at the famous number."}, {"when": "value == 13", "badge": "13 triangles", "tone": "yes", "text": "Here the triangles alone make 13. The lengthwise folds come on top."}, {"badge": "Not a 13-fold flag", "tone": "maybe", "text": "Nothing is wrong. The count follows from the size, and no law asks for 13."}]}, {"id": "total", "label": "All folds, with the lengthwise ones", "formula": "tri + if(way == \"three\", 3, 2)", "decimals": 0}, {"id": "left", "label": "Cloth left at the blue end", "formula": "round(max(0, ff - cuff - whole * strip), 1)", "decimals": 1, "unit": "in", "bands": [{"upTo": 0.5, "badge": "Clean finish", "tone": "yes", "text": "The last triangle closes at the edge. Only the seam or heading has to go into the pocket."}, {"when": "value <= strip / 2", "badge": "Short tuck", "tone": "yes", "text": "Fold the leftover flat and slide it into the pocket."}, {"badge": "Long tuck", "tone": "maybe", "text": "Fold the loose corners in first, so that the flap becomes a small triangle. Then slide it into the pocket."}]}, {"id": "start", "label": "Starting cuff that would end clean", "formula": "round(cuff + left, 1)", "decimals": 1, "unit": "in", "showIf": "left > 0.5", "note": "Fold the striped end in by this much before the first triangle. Our own shortcut, not a rule."}, {"id": "side", "label": "Finished triangle, each short side", "formula": "strip", "decimals": 1, "unit": "in"}, {"id": "base", "label": "Finished triangle, long side", "formula": "strip * sqrt(2)", "decimals": 1, "unit": "in", "note": "Thick cloth adds to this. Measure the folded flag before you buy a display case."}, {"id": "spare", "label": "Blue beyond the middle of the flag", "formula": "hh / 26", "decimals": 1, "unit": "in", "note": "The blue field covers 7 of the 13 stripes, so it passes the middle by half a stripe. This is your margin on the first fold before red can show."}], "url": "https://www.archives.gov/federal-register/codification/executive-order/10834.html", "urlLabel": "Executive Order 10834, flag proportions and sizes", "footnote": "Calculated for flat cloth. Thickness uses up a little length at every turn, so a heavy flag can end one pair of folds earlier. StudyDex is not a government site."}
faq:
  - q: "Can one person fold a flag alone?"
    a: "Yes. The official drawings assume two people, but nothing forbids doing it alone. Lay the flag on a clean table that is longer than the flag, make both lengthwise folds, then work from the striped end toward the blue. A table also keeps the cloth off the floor, which is what the Flag Code asks for. Pull each triangle snug before you turn the next one."
  - q: "What size is a burial flag, and what case fits it?"
    a: "A burial flag from the VA measures 5 by 9 and a half feet and is made of cotton. Folded, the bare geometry gives about 15 inches on each short side and 21 inches on the long side, plus some room for thickness. A case for a 3 by 5 foot flag is far too small. Measure your folded flag before you order."
  - q: "What happens if the flag touches the ground?"
    a: "Pick it up, and clean it if it needs it. The Flag Code says the flag should never touch anything beneath it, such as the ground, the floor or water. It does not say that such a flag must be destroyed, and the American Legion confirms you may keep flying it as long as it is fit for display. The code sets no penalty either."
  - q: "Why is the flag folded into a triangle?"
    a: "By custom. Army and VA instructions describe the finished shape as a cocked hat, the three-cornered hat of the Revolutionary War era. The shape also has practical sides: it is compact, it does not fall open, and it leaves only the blue field in view. No federal law requires the triangle."
  - q: "How do you hand a folded flag to a family member?"
    a: "A Defense Department brochure describes it like this. Stand facing the person, hold the folded flag waist high with the straight edge toward them, lean forward and present it. At a funeral this usually happens after Taps. A funeral director or friend may use his or her own words of thanks."
  - q: "Do you have to fold the flag every night?"
    a: "No law says so. The Flag Code describes the custom of flying the flag from sunrise to sunset, and allows it around the clock if it is lit in the dark. If you do take the flag down, the code only asks that it is stored so that it does not get torn, soiled or damaged. The triangle is a good way to do that, but it is your choice."
  - q: "What do you do with a flag that is too worn to fold?"
    a: "The Flag Code says a flag that is no longer a fitting emblem should be destroyed in a dignified way, preferably by burning. Do not burn nylon or polyester at home, because it can release harmful gases. Many American Legion posts hold a ceremony for worn flags around Flag Day, June 14, so ask one near you what it accepts."
---
To fold a US flag into a triangle, two people hold it flat, fold it in half lengthwise twice and then turn the striped end into one triangle after another until they reach the blue. The last edge goes into the pocket, and only the blue field with its white stars stays visible.

The method below combines the instructions on VA Form 27-2008, a Defense Department brochure for funeral honors and the Army drill manual, TC 3-21.5. They agree on every step.

## How do you fold a flag step by step?

**You need two people and enough space to stretch the flag out.** One person takes the blue end, the other the striped end.

1. **Hold the flag flat.** Stand at the two short ends and hold it waist high, parallel to the ground.
2. **Fold it in half lengthwise.** Bring the lower, striped half up over the blue field.
3. **Fold it in half lengthwise again.** This time the blue field must end up on the outside. You now have a long strip with a folded edge and an open edge.
4. **Start at the striped end.** Bring the corner of the folded edge across to the open edge. That is the first triangle.
5. **Turn the point inward.** Fold the outer point in, parallel with the open edge. That is the second triangle.
6. **Repeat steps 4 and 5.** Work toward the blue, and keep every edge straight and snug. The person at the blue end holds the strip tight and level.
7. **Tuck in the rest.** Push the remaining cloth and the white heading into the pocket that the folds have formed.
8. **Check it.** The result looks like a three-cornered hat. You should see blue and stars, and no red or white stripe.

A very large flag may need a third lengthwise fold first, as the American Legion notes. Otherwise the triangle gets too big to carry.

## How do you finish with only blue and stars showing?

**Get the two lengthwise folds right. The triangles cannot repair them later.** The blue field covers seven of the 13 stripes, so it reaches only half a stripe past the middle of the flag. On a 3 x 5 ft flag that is less than an inch and a half.

{{figure:diagram}}

If red still shows at the end, one of these is usually the reason:

- **The first fold is off center.** The Army tells its flag detail to overlap one edge by about an inch on the lengthwise fold, so that no red shows later.
- **The blue ended up inside on the second fold.** Open it once and fold it the other way.
- **You started at the blue end.** The stripes then wrap around the outside.
- **The triangles drift.** If one edge creeps past the other, open the last two folds and square them up.

An Army detail also turns in a 4-inch cuff at the striped end before the first triangle. Our calculator above has a box for it, because a cuff changes how much cloth is left at the end.

## How many folds does it take to fold a flag?

**A 3 x 5 ft or 4 x 6 ft flag takes 13 folds: two lengthwise and 11 triangles. A burial flag takes 13 triangles, so 15 folds in all.** The count depends on the shape of the flag, not on a rule.

The logic is simple. After two lengthwise folds the strip is a quarter of the flag's height. Every pair of triangular folds uses up one strip width of length. So a longer flag needs more triangles. We calculated the common sizes and checked them with a simulation of every fold.

| Flag | Strip after two folds | Triangles | All folds | Left to tuck in | Finished triangle |
|---|---|---|---|---|---|
| 2 x 3 ft | 6 in | 11 | 13 | Nothing | 6 x 6 x 8.5 in |
| 3 x 5 ft | 9 in | 11 | 13 | 6 in | 9 x 9 x 12.7 in |
| 4 x 6 ft | 12 in | 11 | 13 | Nothing | 12 x 12 x 17 in |
| 5 x 8 ft | 15 in | 11 | 13 | 6 in | 15 x 15 x 21.2 in |
| 5 x 9.5 ft, burial flag | 15 in | 13 | 15 | 9 in | 15 x 15 x 21.2 in |
| 20 x 38 ft, Army garrison flag | 60 in | 13 | 15 | 36 in | 60 x 60 x 84.9 in |

This explains why people count differently and still say 13. Flags sold for homes often have a 2:3 or 3:5 shape, and there the lengthwise folds are part of the 13. The official proportion in Executive Order 10834 is 1 to 1.9, and there the triangles alone make 13. Cloth thickness can cost you a pair of folds on a heavy flag.

## What do the 13 folds of the flag mean?

**Officially, nothing. The meanings are a custom, not law.** The Flag Code, 4 U.S.C. chapter 1, describes how to display and respect the flag. It contains no folding method, no number of folds and no list of meanings.

| What people say | What the sources say |
|---|---|
| Each fold has an official meaning | An Air Force news article from 2005 said that neither Congress nor federal flag law gives the folds a special meaning |
| The script comes from the military | The American Legion prints a version and says its source and date are unknown |
| The script is part of military funeral honors | The VA lists a silent folding. A family may ask for a script and has to supply it |
| The law requires the triangle | Federal law requires that the flag is folded and presented at funeral honors. It does not say how, and the American Legion confirms that the Flag Code requires no specific method |

The well-known recitation gives each fold a theme, such as life, veterans, mothers and faith. Many families find comfort in it, and volunteer honor guards at VA national cemeteries may read it or any other text, religious or not. Just do not present it as a rule. The same care applies to other texts that people learn by heart, where an official wording does exist, such as the [NCO Creed](/study-guides/military-standards/nco-creed) or the [Oath of Enlistment](/study-guides/military-standards/oath-of-enlistment).

## Is it a 21-gun salute when rifles are fired at a funeral?

**No. Rifles at the graveside fire three volleys. A 21-gun salute is fired by cannon.** The mix-up is easy to explain: seven rifles times three volleys makes 21 shots.

| | Three rifle volleys | 21-gun salute |
|---|---|---|
| Fired by | A rifle party, often seven people, with blank cartridges | Cannon, one round at a time |
| Count | 3 volleys, all rifles together | 21 single rounds |
| Meant for | A service member or veteran at the funeral | The nation, a president or a visiting head of state |
| Link to the flag | Fired before Taps and the folding | None |
| Background | A sign that the dead were cared for and the fight could go on | The United States formally adopted the 21-gun salute on August 18, 1875 |

Neither one is part of the legal minimum for a veteran's funeral. Under 10 U.S.C. 1491 that is a detail with at least two members of the armed forces, the folding and presentation of the flag, and Taps.

## How can a color guard or JROTC unit practice?

**Split it into roles and commands, and practice slowly before you practice fast.** In the Army manual one leader gives the commands, and the handlers move only on the command. For each lengthwise fold these are "Ready, STEP", "Ready, TWO" and "Ready, THREE".

Write each command on one side of a card and what the handlers do on the other. Then a team can rehearse without a flag, on a bus or in a hallway.

{{product:index-cards}}

Next, fold a real flag three times in a row and check each triangle for red. Use a timer only to keep the rounds even. A clean fold matters more than a quick one, and no rule sets a time limit.

{{product:cube-timer}}

Units also use the flag as a way into other knowledge. New cadets can read [what JROTC is](/study-guides/military-standards/what-is-jrotc), and anyone who likes the language of flags will enjoy the [nautical signal flags](/study-guides/military-standards/nautical-flags). All related pages are in our [military standards hub](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [VA Form 27-2008, Use of the Flag and correct method of folding](https://www.vba.va.gov/pubs/forms/vba-27-2008-are.pdf) (May 2024)
- [TC 3-21.5, Drill and Ceremonies](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN32297-TC_3-21.5-000-WEB-1.pdf), chapter 14 and Appendix I (May 3, 2021)
- [Flag Presentation Protocol brochure](https://download.militaryonesource.mil/12038/MOS/Brochures/MFH-FlagPresentationProtocol-Brochure.pdf), Military OneSource
- [4 U.S.C. chapter 1, The Flag](https://www.law.cornell.edu/uscode/text/4/chapter-1), and [section 8 on respect for the flag](https://www.law.cornell.edu/uscode/text/4/8)
- [Executive Order 10834](https://www.archives.gov/federal-register/codification/executive-order/10834.html), sizes and proportions of the flag
- [10 U.S.C. 1491, funeral honors at funerals for veterans](https://www.law.cornell.edu/uscode/text/10/1491)
- [VA policy on flag-folding recitations](https://news.va.gov/press-room/va-clarifies-policy-on-flag-folding-recitations/), VA news release
- [VA burial flag size and standards](https://news.va.gov/14446/old-glory-gets-special-attention-at-va/), VA News
- [Celebrating America's Freedoms](https://www.va.gov/opa/publications/celebrate/celebrate-america.pdf), VA booklet with the history of gun salutes
- [Flag-folding procedures](https://www.legion.org/advocacy/flag-advocacy/flag-folding-procedures), The American Legion
- [Flag questions and answers](https://www.legion.org/advocacy/flag-advocacy/frequently-asked-questions), The American Legion
- [Fact check of the 13 folds](https://www.snopes.com/fact-check/grand-fold-flag/), Snopes, which reprints the 2005 Air Force article

Last checked: January 1, 2027.
