# Checking the map on the spot: three short forms

Decision (Lory, 2026-12-29): the drawing of the check step and its six new questions
are approved. The three forms are new (1.0.0) and offered in the two Rome pilots.

| Form | Questions |
|---|---|
| Crossing (`connection_check`) | kind of crossing (existing question, here optional), tactile paving, sound signal, step |
| Street (`segment_check`) | which side (Side 1, Side 2), sidewalk on this side, its width at the narrowest point, step |
| Supporting element (`supporting_element_check`) | "Is this ... there?" for ramp, lift, bench, drinking fountain, toilet, bicycle parking |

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
- **The width has four classes** (under 0.9 m, 0.9 to 1.5, 1.5 to 2.5, over 2.5):
  people estimate it by eye.
- **Not decided yet:** how people describe their experience of a supporting element.
  No approved question exists, so the forms do not ask it.
- **Translations are drafts** in eight languages, to be reviewed by native speakers.
