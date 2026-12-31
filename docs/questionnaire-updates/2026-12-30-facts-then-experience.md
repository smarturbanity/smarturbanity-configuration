# Facts first, then experience: street and crossing

Decision (Lory, 2026-12-30): a street or a crossing is assessed in three parts. What the
place is like comes first and is the existing check of the map; the two assessment forms
keep only the experience and what to improve.

| Form | Version | Sections |
|---|---|---|
| Street (`street_segment_assessment`) | 7.2.0 to 8.0.0 | "How you find it here" (11 questions), "What you would improve" (3) |
| Crossing (`street_connection_assessment`) | 7.2.0 to 8.0.0 | "How you find it here" (13 questions), "What you would improve" (3) |
| Check of a street (`segment_check`) | 1.0.0 to 1.1.0 | One question reworded, no limit of four questions, 2 minutes |
| Check of a crossing (`connection_check`) | 1.0.0 to 1.1.0 | No limit of four questions |

- **Questions removed:** the kind of street and what separates people from cars; the kind
  of crossing. The checks (`segment_check`, `connection_check`) ask the
  kind of street and of crossing, and what separates a walking or cycling space.
- **Conditions on the facts** read `element.<answer key>`. The app fills them with the
  answers of the check or, without one, with the map.
- **An option of the barrier question is hidden only when its fact is known and absent.**
  When nobody knows, the option stays. In the condition, `null` in a list of values
  matches an unknown fact.

## Who can get through on the sidewalk

Decision (Lory, 2026-12-30): what matters is who gets through, not the measure.
`sidewalk_width` 2.0.0 asks "Who can get through at the narrowest point?" and its four
answers no longer show metres. The codes stay (`under_0_9`, `0_9_to_1_5`, `1_5_to_2_5`,
`over_2_5`), so earlier answers stay comparable and the width on the map still proposes
an answer.

## When an option is hidden

Street (`passing_barriers`, 3.0.0). For the facts of the sidewalk only people on foot or
in a wheelchair are filtered; the others see the options they saw before.

| Option | Hidden when |
|---|---|
| Steps | no stairs, no step known and no change of level among the surface problems |
| No kerb ramp | surface problems known, missing kerb ramp not among them |
| No sidewalk | there is a sidewalk; never in an alley without a sidewalk |
| The sidewalk or the cycle lane ends | not on foot or in a wheelchair: cycling space known and not interrupted |
| It is narrow | sidewalk 1.5 m wide or more |
| It is taken up | obstacles known, none that takes up the space |
| Damaged surface | surface problems known, none of damage, slope or slipperiness |
| Water when it rains | surface problems known without water, and no flooding among the obstacles |
| Roadworks | obstacles known, roadworks not among them |

Crossing (`crossing_barriers`, 3.0.0).

| Option | Hidden when |
|---|---|
| Kerb ramp missing, blocked or broken | kerb level or lowered |
| Steps or stairs | no step, and the crossing is known not to be an underpass or footbridge |
| No tactile path | there is tactile paving |
| Tactile path there, but badly laid | there is no tactile paving |
| Traffic lights without sound | the traffic lights have a sound |

- **The earlier conditions of an option stay** and are added to these: the way of moving,
  the kind of street, the kind of crossing.
- **The checks ask every question suited to the place** (Lory, 2026-12-31). The limit of
  four (`options.max_questions`) is removed. The conditions stay, and every question can be skipped.
- **An unknown kind of street or crossing keeps things visible** (decided 2026-12-30). An
  option that is not for some kinds is hidden only when the kind is known and is one of
  them. This also holds for the seven traffic reasons of `unsafe_reasons` and for the
  questions `drivers_stop` and `vehicle_visibility`, with `view_blockers` after it.
- **One exception:** `green_wait` stays hidden when the kind of crossing is unknown,
  because it only makes sense with a known traffic light.
- **Other version changes:** `unsafe_reasons` 2.0.0 to 2.1.0, `drivers_stop` and
  `vehicle_visibility` 1.0.0 to 1.1.0. Only their conditions change, not their wording.
  `green_wait` keeps 1.0.0: it reads the same kind of crossing, now from the facts.
- **Order of release:** the app that fills the facts must be deployed before these form
  versions are published.
- **Translations are drafts** in eight languages, to be reviewed by native speakers. Only
  the two section titles are new.
