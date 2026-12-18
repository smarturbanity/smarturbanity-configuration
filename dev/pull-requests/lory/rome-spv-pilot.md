# Test pilot rome-spv: 1 km around Via Eudossiana 18

<!-- PR_SUMMARY_START -->
A new test pilot, rome-spv, lets the PlanEasy end-to-end tests run on a small Rome area: the 1 km circle around Via Eudossiana 18.

## What you need to do

- [ ] **Merge this first.** Then the PlanEasy branch that uses it repoints its pinned configuration from this branch to main.
- [ ] **Nothing in versions.json.** No installation reads this pilot.

## What changes

- **New pilot rome-spv.** A copy of Rome with its own identity, map centre and study area.
- **Study area.** The 1 km circle around Via Eudossiana 18; areas are ISTAT census sections, shown as "Sezioni di censimento".
- **Access Together place.** Suggested place and study point at Via Eudossiana 18, radius 1 km.
- **Same as Rome.** Forms, campaigns, reports, modes, time budgets, service subtypes and avatars (read from Rome's folder).

## Checks

- Not yet verified; full checks on the final version.

<details><summary>Technical details</summary>

- `pilots/rome-spv/`: `rome-spv.json`, `application.json`, `survey_campaigns.json` (pilot_id `rome-spv`), `map.json`, `app_look.json`, `data_model.json` (study_area selector `name`, data_bbox of the circle, model id `smarturbanity_rome_spv`).
- The PlanEasy pilot list (`settings/pilots.json`) lists it as a draft.
- PlanEasy branch: `lory/rome-municipio-1-suite`.

</details>
<!-- PR_SUMMARY_END -->
