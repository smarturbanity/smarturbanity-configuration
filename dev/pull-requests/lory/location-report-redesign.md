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
