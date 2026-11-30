# Short street and crossing reports

The street segment and the crossing report are rewritten as short citizen forms
(7.0.0, 15 and 16 questions, eight languages): one report per way of getting
around, a street or crossing type proposed from the map and confirmed by the person,
whether the person gets through and what stops them, how they feel, when and why,
and what to fix first. Mode and type only filter the answers shown. The decisions
are in [the questionnaire note](../../../docs/questionnaire-updates/2026-11-30-location-report-redesign.md).

Rome's report profile reads `report_mode` and `travel_companions`, and hides "cold
or ice". This configuration requires the application candidate that filters single
answers by `show_if` and draws a picture on an answer button.

Done: forms, translations, note, Rome settings; `verify_location_context.mjs`
passes against the application candidate.

Still open: the map proposes only three crossing types and no street type yet; the
registration of the new questions in the shared pool; a native review of the six
translated languages; the browser check `verify_response_choices.cjs` was adapted
but not run; `verify_pilot_configuration.mjs` and `verify_questionnaire_languages.mjs`
expect an application layout this candidate does not have and were not run. No push.

Profile and mode questionnaires aligned: the reports and the profile store the same
aid codes (`pushchair`, `walking_aid`, `white_cane_or_guide_dog`), the profile offers
"White cane or guide dog", and nine questions lose a help that only said how to
choose, so the focused view no longer folds it under "More details".

One travel questionnaire: `smarturbanity_your_travel` 3.0.0 replaces the fifteen mode
questionnaires for citizens (they stay, coming soon). A frequency table per way of
getting around, then one sensitivity table per way used (common indices, rows
specific to the way; car and motorcycle keep the essential rows), a short table of
favourable conditions and an optional question on the evening. The tables show
numbered answers with their legend (`answer_scale: likert`) and "Don't know" as a
separate button (`unscored`, needs the framework branch of the same name). The
frequent trip also asks its duration and whether it feels shorter or longer.
`docs/questionnaire-updates/2026-12-01-coherence-matrix.md` maps factor, index,
questions and intervention. Profile 4.0.0 drops `vehicles_used`. Checked in the
preview on the walking table, desktop and phone width; the other tables and the
"rarely used" branch were not walked. `verify_survey_bundles.mjs`
(271 !== 270) and the technical-file part of `verify_pilot_configuration.mjs` fail
and were not addressed; `verify:pr` not run at Lory's request. No push.
