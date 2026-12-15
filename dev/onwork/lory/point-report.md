# Point report questionnaire

Owner: Lory, decisions 1A 2A 3A (December 2026) and "Togliere regola percezioni".

The Access Hub no longer asks for place perceptions. `forms/locationReports/geolocated_element_report.json` (`smarturbanity_geolocated_element_report` 1.0.0) replaces `geolocated_perception_report`: the citizen marks a point without radius and says whether something is missing, an obstacle is present (fixed or temporary) or something useful is there (working or not usable). Who is affected and a note are optional; no photo, no health question. The list is the ten supporting element types plus ramp and lift or stairlift.

`definitions/perception_publication.json` is removed from every pilot: no form collects ratings, so there is nothing to publish.

Companion: PlanEasy Framework `lory/hub-element-report`, which pins this branch's commit in its tests.

Checks: every tracked JSON parses; the framework's Access Hub unit, fixture and browser tests read this branch. `tools/verify_pilot_configuration.mjs` still expects the archived CityMaaS layout and fails before and after this change.

Lory chose on 2026-12-15 that a temporary obstacle stays on the map 30 days and that the pilot sets the days: `data_model.point_reports.temporary_obstacle_visible_days` in `pilots/rome/data_model.json`.
