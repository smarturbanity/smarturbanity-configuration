# Checking the map on the spot: three short forms

Decision (Lory, 2026-12-29): the drawing of the check step and its six new questions
are approved. The three forms are new (1.0.0) and offered in the two Rome pilots.

| Form | Questions |
|---|---|
| Crossing (`connection_check`) | kind of crossing (existing question, here optional), tactile paving, sound signal, refuge island, how the green light comes, lanes to cross, height of the kerb, whether the traffic-light button vibrates, step |
| Street (`segment_check`) | which side (Side 1, Side 2), sidewalk on this side, its width at the narrowest point, separation of a walking area at road level, stairs and how many steps, problems of the surface, obstacles, cycling space with its separation and surface, kind of street, shade, what the ground is made of, handrail of the stairs, lighting, speed limit, parking on this side, step, barrier |
| Supporting element (`supporting_element_check`) | "Is this ... there?" for ramp, lift, bench, drinking fountain, toilet, bicycle parking, information board; whether a ramp is too steep; backrest and armrests of a bench; toilet to pay for; bicycles that fit; use by a person in a wheelchair |

- **Nothing is required** and every question offers "I don't know", so a skipped
  question, an unknown answer and an answer stay distinct.
- **They are ordinary questionnaires.** The app asks them one question at a time, like
  every other form: `prefill_from` proposes the value of the map, to confirm or change.
- **The forms decide what to ask**, with `show_if`: the sound signal only at traffic
  lights, the width only where there is a sidewalk, the step only when the check is
  about a step (`element.check`), one question per kind of supporting element
  (`element.supporting_element_type_id`).
- **The side of the street** (Lory, 2026-12-30) replaces "side towards North-west": people
  tap side 1 or side 2 on the map, or choose the same answer below it. The answers are
  saved as `right` and `left` along the segment (`sidewalk_side`); a sidewalk drawn as a
  line of its own has no sides, so the question is not asked.
- **Questions brought back** (Lory, 2026-12-30): fifteen questions of the earlier forms
  (`street_segment_assessment`, `street_connection_assessment` and
  `geolocated_perception_report` as of 2026-11-22, and the current `street_type`), with
  their texts, options, ids and versions unchanged and their eight-language texts.
  Here they are optional.
- **Fourteen new questions** (approved by Lory, 2026-12-30) cover attributes that never
  had one. The barrier question is asked only when the check is about a barrier the map
  has on a street (`element.check: barrier`).
- **A full review is still to come** (Lory, 2026-12-30): every question of the three forms
  will be read again from the start in a later session.
- **At most four questions in a visit** to a crossing or a street
  (`options.max_questions`): those marked `always_ask`, then those the map has no
  answer for, then those to confirm. The app varies which ones from visit to visit. Removed on 2026-12-31 (Lory): see
  [facts, then experience](2026-12-30-facts-then-experience.md).
- **A path only for people on foot** (`element.check: path`) has no sides: the form
  starts from its width, stairs, surface, obstacles and shade.
- **The width has four classes** (under 0.9 m, 0.9 to 1.5, 1.5 to 2.5, over 2.5):
  people estimate it by eye.
- **Not decided yet:** how people describe their experience of a supporting element.
  No approved question exists, so the forms do not ask it.
- **Translations are drafts** in eight languages, to be reviewed by native speakers.
