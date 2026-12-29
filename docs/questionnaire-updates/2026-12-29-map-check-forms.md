# Checking the map on the spot: three short forms

Decision (Lory, 2026-12-29): the drawing of the check step and its six new questions
are approved. The three forms are new (1.0.0) and offered in the two Rome pilots.

| Form | Questions |
|---|---|
| Crossing (`connection_check`) | kind of crossing (existing question, here optional), tactile paving, sound signal, step |
| Street (`segment_check`) | sidewalk on this side, its width at the narrowest point, step |
| Supporting element (`supporting_element_check`) | "Is this ... there?" for ramp, lift, bench, drinking fountain, toilet, bicycle parking |

- **Nothing is required** and every question offers "I don't know", so a skipped
  question, an unknown answer and an answer stay distinct.
- **The app decides what to show.** It asks about the sound signal only at traffic
  lights, about the width only where there is a sidewalk, about the step only where
  the map has one, and one question per supporting element. The forms carry no
  `show_if`: the parent value may come from the map, which the form cannot see.
- **The width has four classes** (under 0.9 m, 0.9 to 1.5, 1.5 to 2.5, over 2.5):
  people estimate it by eye.
- **Not decided yet:** how people describe their experience of a supporting element.
  No approved question exists, so the forms do not ask it.
- **Translations are drafts** in eight languages, to be reviewed by native speakers.
