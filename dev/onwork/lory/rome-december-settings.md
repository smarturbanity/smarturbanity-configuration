# Apply the 17 December 2026 decisions to the Rome configuration

Owner: Lory. Scope: the Rome pilot files only. The primary checkout stays on main.
Branch `lory/rome-december-settings` from main 1100418.

Streets open in Access Together; the point-report campaign opens on 17 December
2026; fault reports, the missing connection and path reports (with the closed
passage route that uses the same form) and the improvement proposal are off; Rome
sets the "What can I reach" time bands to 5, 15, 30 and 60 minutes in
`accessibility_thresholds.reach_minutes`. The street and crossing workflows name
version 7.1.0, matching their forms since the improvement-priority question.

Completed. Checked: the PlanEasy configuration tests read this folder
(SMARTURBANITY_CONFIGURATION) and pass, except the one that lists Rome's report
routes, which expects the old list until PlanEasy moves its pin. The repository
tools expect the old CityMaaS application layout and were not run. Open: the
PlanEasy release that reads `reach_minutes` and opens Streets
(`lory/december-decisions-alignment`); `versions.json` moves only after it.

Cleanup on the same branch: campaigns without `enabled` or default keys (states
checked identical with PlanEasy's campaign functions for every pilot, before and
after the pilot start); merged branches' dev notes, CityMaaS-only checks, the
questionnaire list page and finished notes removed; `AGENTS.md` added. Checked:
`tools/verify_survey_assets.py`, the spatial mock's configuration store for all
five pilots, and five PlanEasy configuration and campaign tests.
