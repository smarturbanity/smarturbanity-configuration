# Street and crossing reports: short citizen forms

Decision (Lory, 2026-11-30): the street segment and the crossing report become short
forms an average citizen answers in about a minute. They serve two goals at once:
calibrating isochrones (who gets through, with what effort, why a route is chosen)
and showing where an intervention is needed and why. Both forms move from 6.0.0 to
7.0.0. Wording is under review and stays on its review branch until accepted.

- **One report per way of getting around.** `report_mode` (one answer), then
  `travel_companions` (stroller, children, walker or cane, white cane or guide dog,
  bags or loads) and the frequency. They replace `assessment_perspective`,
  `journey_context` and `trip_mobility_support`. The street form offers seven modes,
  the crossing form the four that cross on the crossing.
- **Street and crossing types.** `street_type` and `crossing_type` are proposed from
  the map (`prefill_from`) and confirmed by the person. The lists belong to the city;
  these are Rome's. A picture per answer stays a configuration option.
- **Mode and type only filter the answers shown** (option `show_if`); nothing is
  answered for the person. A filter on the type excludes values, so "I don't know"
  keeps every answer.
- **Getting through.** `can_pass` / `can_cross` (yes, with difficulty, no), then what
  stops or slows the person. The technical block is gone: surface is "damaged
  surface, hard going", width is "it is narrow", separators are
  `separation_from_cars`.
- **Choice.** `route_choice_reason`: by choice or no alternative.
- **Safety is one pattern on every element:** `place_feeling` → `unsafe_when` →
  `unsafe_reasons`, with concrete reasons about the place and about traffic. The
  day/evening and traffic 1–5 scales are removed; no question is a numbered scale.
- **Crossings add** `green_wait` (only with lights), `drivers_stop` (only without),
  `vehicle_visibility` and `view_blockers`.
- **Likes, dislikes, priority.** `place_likes` and `place_dislikes` on streets;
  `fix_first` on both offers only what the person ticked before, plus "Nothing" and
  "Other".
- **Privacy.** Every question requires an answer and offers "Prefer not to say". The
  health label is on the options that reveal it: wheelchair, walker or cane, white
  cane or guide dog.
- **Kept:** the frequency answers and stored values (`segment_use_frequency`,
  `connection_use_frequency`, version 4.0.0: new wording, no numbered scale) and
  `additional_comments` (now always asked).
- **Rome:** the profile questions of the reports read `report_mode` and
  `travel_companions`; cold or ice is hidden in "When?".

## Open points

- The new questions are not yet registered in the shared question pool.
- Answers collected with 6.0.0 keep their old keys; map themes that read the old
  1–5 answers need a mapping to the new ones.
- The crossing form no longer asks about stairs, lifts or ramps as separate
  connections; an underpass or footbridge is one crossing type.
- "Do you pass here in another way too?" and the confirmation of earlier reports
  ("still there / no longer there") are application features, not form questions.
- Translations other than Italian need a native review.

The companion JSON lists every question with its version and hash.

## Rome types and pictures

Lory rejected the type drawings (2026-11-30): the type is identified by its value in
the form. Every type names the same picture, `forms/locationReports/assets/types/type.svg`;
a city replaces it, or names one per type, in configuration. Rome's map proposes the
crossing type only where the map data is enough: traffic lights, traffic lights with
an island, no zebra crossing. The other crossing types and all street types are
chosen by the person until the street data (category, lanes, speed) is joined to the
element.

## Profile and mode questionnaires aligned

- **Same aid codes everywhere.** `travel_companions` in the two reports now stores
  `pushchair` and `walking_aid`, the codes of the profile question
  `mobility_support_used`; the labels are unchanged. The profile question gains
  "White cane or guide dog" (2.3.0, profile 3.1.0).
- **No help that only says how to choose.** Nine questions carried a help such as
  "Choose up to 3 main reasons." or "You can choose more than one answer.", which the
  focused view folded under "More details". The help is removed: the application
  already says that more than one answer can be chosen and counts the choices against
  `max_answers`. Questions and questionnaires take a patch version.
- The lists of unsafe situations, barriers and wanted changes in the mode
  questionnaires are not changed here.

## One travel questionnaire instead of one per mode

Decision (Lory, 2026-11-30): the citizen answers one branching questionnaire,
`smarturbanity_your_travel` 3.0.0, right after the profile. The fifteen mode
questionnaires stay in the project, listed as coming soon and not offered.

- **How often, per way.** `mode_frequency` is one table: on foot, in a wheelchair,
  with a white cane or guide dog, with a pushchair, bike, e-scooter, public transport,
  car driving, car as a passenger, motorcycle. A way is "used" from weekly up.
- **Used ways.** `mode_use_reason` and `mode_alternative`, then one `sensitivity_*`
  table per way the person uses (decision 2026-12-01): walking (also with a white
  cane or a pushchair), wheelchair, bike, e-scooter (bike rows, to validate), public
  transport, car driving, motorcycle. The indices are common, the rows are concrete
  and specific to the way: "When you walk, how much do these conditions weigh on
  you?" with rows such as walking close to moving vehicles, crossing a busy street,
  little room, damaged surface, a slope, the sidewalk interrupted, an isolated place
  by day, intense heat, traffic noise, polluted air. Car and motorcycle keep the
  essential rows: queues, unpredictable time, closed streets, parking, surface.
  Answers are not at all, a little, quite a bit, a lot, shown as numbers with a
  legend, plus "Don't know" as a separate button (`unscored: true` on the option)
  that stays out of the numbered legend. A table row carries its own `show_if`.
- **Evening.** `travel_times` moves to the first section; the evening rows (isolated
  place, isolated stop) are shown only to people who travel after 20:00.
  `evening_changes` (optional) asks what the person changes in the evening.
- **Favourable conditions.** `sensitivity_benefits`, same scale, "How much lighter do
  these make your trip?": trees and greenery, a beautiful well-kept street, shops and
  people. Walking, wheelchair, bike and e-scooter only.
- The mapping from factor to index, question and intervention is in
  `2026-12-01-coherence-matrix.md`.
- **Lory's mode questions reused as written** (text, answers, versions): seventeen for
  the ways used, six `not_*_reasons` for the ways rarely or never used. Only their
  condition changed: it now reads the frequency table.
- **Most frequent trip** keeps its questions and gains `freq_trip_distance`,
  `freq_trip_duration` and `freq_trip_perceived` (it feels shorter, about right,
  longer): the first measure of the perceived difference on a real trip.
- **Profile 4.0.0** no longer asks `vehicles_used`; the frequency table replaces it.
- **Campaigns.** The travel questionnaire is in the profile campaign of every pilot;
  Rome's walking campaign is closed.

Open: the wording and the four-point scale of the sensitivity questions must be
tested with citizens; expert ratings (WP7) are only a starting reference, the weights
come from the survey and the trips; the way used for each trip purpose is not asked yet; the new wording needs a
native review in every language but Italian; answers already given to
`vehicles_used` and to the walking questionnaire keep their old keys.
