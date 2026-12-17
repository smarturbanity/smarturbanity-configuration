<!-- PR_SUMMARY_START -->
The Swiss pilot is now called "thurgau" inside the configuration; people see no difference yet, because it is still a draft and every form is Coming soon.

## What you need to do

- [ ] **Merge this first.** Then merge the PlanEasy pull request with the same branch name.
- [ ] **Move the pins afterwards.** Point `versions.json` here, and the PlanEasy test pin, to the merge commit; until then the apps keep reading the old "zurich" files.

## What changes

- **New pilot id.** The pilot folder, its main file and every "pilot id" field now say "thurgau".
- **Campaign names follow.** The nine campaigns are renamed from "zurich_..." to "thurgau_...".
- **README lists Thurgau.** The two lines that list the draft pilots now name Thurgau.

## Left as is, on purpose

- **City name and map centre.** Still Zürich: they change once the towns are chosen.
- **"Greater Zurich Area" question tag.** Unchanged, also its internal id "zurich".
- **Time zone.** "Europe/Zurich" is the real Swiss time zone name.

## Checks

- **Configuration checks pass.** Survey image check, description tool tests, and the four pilot files read as valid JSON.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/thurgau-pilot-id`. `git mv pilots/zurich pilots/thurgau`, `zurich.json` to `thurgau.json`; `pilot_id`, `application_config`, `dataset_files` and `parts` paths updated; campaign keys `zurich_*` to `thurgau_*`. Untouched: `pilot_identity.city`, `map.json` `initial_view`, `definitions/question_review_tags.json` tag `zurich`, `pilot_period.timezone`. Companion: PlanEasy Framework `lory/thurgau-pilot-id` (`settings/pilots.json` id). Checks: `python tools/verify_survey_assets.py`, `node --test tools/pr-description.test.mjs`.
</details>
<!-- PR_SUMMARY_END -->
