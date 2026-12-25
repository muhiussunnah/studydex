---
title: "Force Acting Over a Distance Is the Definition of What?"
slug: "force-acting-over-a-distance-is-the-definition-of"
subject: "physics"
volume: 500
answer: "Work. In physics, work is a force acting through a distance: W = Fd cos θ, where θ is the angle between the force and the displacement. Only the part of the force along the motion counts, so a force at right angles to the motion does no work. Work is measured in joules, and 1 J = 1 N·m."
updated: "2026-12-15"
metaTitle: "Force Acting Over a Distance Is the Definition of Work"
metaDescription: "Force acting over a distance is the definition of work: W = Fd cos θ, in joules. Why power, energy, impulse and momentum are wrong, with a worked example."
publishAt: "2026-08-01T18:49:21.367Z"
products: ["ti36"]
figures:
  diagram: {alt: "Diagram showing that force acting over a distance is work, W = Fd cos θ: a table of angles where 0 degrees gives W = Fd, 35 degrees gives 1,536 J for a 75.0 N push on a lawn mower over 25.0 m, 90 degrees gives zero work and 180 degrees gives negative work, plus three distractors that are not work: power P = W/t, impulse F times delta t and momentum p = mv", caption: "How the angle between force and motion changes the work done, and the three quantities most often confused with work. Source: OpenStax College Physics 2e, sections 7.1, 7.7, 8.1 and 8.2.", width: 1600, height: 900}
widget:
  type: "stat-slider"
  caption: "Slide the angle between the force and the motion to see whether the work is positive, zero or negative."
  props: {"label":"Angle between force and motion","min":0,"max":180,"step":15,"unit":" deg","default":0,"mode":"zones","zones":[{"upTo":75,"label":"Positive work","note":"cos θ is above zero, so part or all of the force acts along the motion and adds energy (W = Fd cos θ).","tone":"low"},{"upTo":90,"label":"No work at exactly 90 degrees","note":"cos 90° = 0. A force at right angles to the motion, like carrying a briefcase level at steady speed, does no work.","tone":"mid"},{"upTo":180,"label":"Negative work","note":"cos θ is below zero, so the force acts against the motion and removes energy. At 180 degrees, cos θ = −1.","tone":"high"}]}
faq:
  - q: "What is the formula for work in physics?"
    a: "W = Fd cos θ. F is the size of the force, d is the displacement, and θ is the angle between the force and the displacement. When the force points straight along the motion, θ is 0 and cos θ is 1, so the formula reduces to W = Fd, force times distance."
  - q: "What is the SI unit of work?"
    a: "The joule (J). A newton-meter is given the special name joule, so 1 J = 1 N·m = 1 kg·m²/s². Energy uses the same unit. OpenStax College Physics 2e also notes that one food calorie (1 kcal) equals 4,186 J, which helps put everyday energy use into joules."
  - q: "Is work done if an object does not move?"
    a: "No. If the displacement is zero, then d = 0 and W = 0, however hard you push or hold. OpenStax uses a person holding a briefcase still as the example: a force acts on the briefcase, but because it does not move, no work is done on it."
  - q: "Can work be negative?"
    a: "Yes. When the force points opposite to the displacement, θ = 180° and cos 180° = −1, so the work is negative. Negative work removes energy from the object. A force at any angle between 90° and 180° to the motion also does negative work, because its cosine is below zero."
  - q: "What is the difference between work and power?"
    a: "Work is how much energy a force transfers by acting over a distance, measured in joules. Power is how fast that work is done: P = W/t, measured in watts, where 1 W = 1 J/s. Two people who lift the same box the same height do the same work, but the faster one uses more power."
---
## Force acting over a distance is the definition of what?

**Work.** OpenStax College Physics 2e defines work as the component of the force in the direction of motion times the distance through which the force acts. Two conditions must both hold: a force is exerted, and there is a displacement in the direction of that force. In symbols, W = Fd cos θ.

When the force points straight along the motion, θ = 0, cos θ = 1 and the formula shrinks to W = Fd. Work is measured in joules: a newton-meter has the special name joule, so 1 J = 1 N·m = 1 kg·m²/s².

The other answer choices are real quantities, which is why they make good distractors:

| Quantity | What it is | Formula | SI unit | Why it is not the answer |
|---|---|---|---|---|
| **Work** | Force times distance along the force | W = Fd cos θ | joule (J = N·m) | **Correct** |
| Power | Rate at which work is done | P = W/t | watt (1 W = 1 J/s) | Adds time: work per second |
| Energy | What work transfers; net work changes kinetic energy | KE = ½mv² | joule | Shares the unit, but it is not defined as force times distance |
| Impulse | Net force times the time it acts | F·Δt = Δp | same as momentum | Force over a **time**, not a distance |
| Momentum | Mass times velocity | p = mv | kg·m/s | No force or distance in the definition |

Impulse is the trap to watch. "Force over a time" and "force over a distance" sound alike, but only the distance version is work.

## How do you calculate work with W = Fd cos θ?

Multiply the force by the distance moved, then by the cosine of the angle between them. The cosine keeps only the part of the force that points along the motion. OpenStax College Physics 2e, Example 7.1, shows it with a lawn mower pushed 25.0 m across level ground by a 75.0 N force directed 35° below the horizontal.

{{figure:diagram}}

Worked through: W = (75.0 N)(25.0 m)(cos 35.0°) = 1,875 N·m × 0.819 = 1,536 J, or about 1.54 × 10³ J. OpenStax converts that to 0.367 kcal, a tiny share of a typical daily food intake. Notice that the downward part of the push does nothing to move the mower forward, so it does not count as work.

Your calculator must be in degree mode when θ is given in degrees, or cos 35 will come out as a radian value and the answer will be wrong.

{{product:ti36}}

| Angle θ | cos θ | Work done | Example from OpenStax 7.1 |
|---|---|---|---|
| 0° | 1 | W = Fd, the most work for that force | Force pointing along the motion |
| 35° | 0.819 | 1,536 J for 75.0 N over 25.0 m | Pushing a lawn mower at an angle |
| 90° | 0 | Zero | Carrying a briefcase level at constant speed |
| 180° | −1 | Negative: energy is removed | Force pointing opposite to the motion |

## When is no work done even though a force acts?

No work is done when nothing moves or when the force is at right angles to the motion. OpenStax gives both cases. A person holding a briefcase still does no work on it, because d = 0. A person carrying it horizontally at constant speed also does no work on it, because the upward force is perpendicular to the motion and cos 90° = 0.

That is why the everyday meaning of "work" and the physics meaning differ. Holding a heavy bag still can be tiring, but in physics the work done on the bag is zero. The definition only counts force that moves something along the direction of the force.

| Situation | Force? | Displacement along the force? | Work |
|---|---|---|---|
| Holding a briefcase still | Yes | No (d = 0) | Zero |
| Carrying it level at steady speed | Yes (upward) | No (motion is sideways) | Zero |
| Lifting it straight up | Yes (upward) | Yes (upward) | Positive |
| Force points against the motion | Yes | Opposite direction | Negative |

## How does work connect to energy and power?

Work is the way energy is transferred by a force, and power tells you how fast it happens. The work-energy theorem in College Physics 2e (section 7.2) states that the net work done on a system equals its change in kinetic energy, W(net) = ½mv² − ½mv₀². Positive net work speeds an object up; negative net work slows it down.

Power adds time to the picture. Section 7.7 defines power as the rate at which work is done, P = W/t, with 1 W = 1 J/s and 1 horsepower = 746 W. A kilowatt-hour is power in kilowatts multiplied by time in hours, so it measures energy, not power.

Levers are another place where force and distance meet. See whether [swinging a tennis racket is an example of a third-class lever](/study-guides/physics/is-swinging-a-tennis-racket-against-a-ball-an-example-of-a-third). For more mechanics questions, open the [physics study guides](/study-guides/physics).

## Sources

- [OpenStax College Physics 2e, 7.1 Work: The Scientific Definition](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)
- [OpenStax College Physics 2e, 7.2 Kinetic Energy and the Work-Energy Theorem](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem)
- [OpenStax College Physics 2e, 7.7 Power](https://openstax.org/books/college-physics-2e/pages/7-7-power)
- [OpenStax College Physics 2e, 8.1 Linear Momentum and Force](https://openstax.org/books/college-physics-2e/pages/8-1-linear-momentum-and-force)
- [OpenStax College Physics 2e, 8.2 Impulse](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)

Last checked: December 15, 2026.
