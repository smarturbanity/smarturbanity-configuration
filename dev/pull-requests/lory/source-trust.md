<!-- PR_SUMMARY_START -->
Rome and Rome San Pietro in Vincoli now list where their Services come from, each source with a trust level, and say what each level shows and counts in the apps.

## What you need to do

- [ ] **Choose the trust of each source.** Every model source (schools, sport centres, green areas…) is "unverified" for now; mark "verified" the ones that are official lists.
- [ ] **Merge after the PlanEasy pull request with the same branch name.** Older apps ignore the new file, so nothing breaks before.
- [ ] **Move the pins afterwards.** Point `versions.json` here once the PlanEasy change is deployed.

## What changes

- **One sources file per pilot.** It lists each source with an id, a name and a trust level.
- **Verified sources.** Shown and counted.
- **Unverified sources.** Shown as "to confirm", counted once votes confirm them.
- **No source.** Hidden.

## Checks

- **Configuration checks pass.** Survey image check and the pilot files read as valid JSON.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/source-trust`. New `pilots/rome/sources.json` and `pilots/rome-spv/sources.json` with `source_trust.sources` (`id`, `label`, `trust`) and `source_trust.levels` (`show`, `count`: true, false or "votes"), added to each pilot's `parts`. Read by PlanEasy `applySmartUrbanityQuestionnaireConfiguration` into `access_lab.services.source_trust` (PlanEasy branch `lory/source-trust`). Area sources are listed as verified for completeness; the rule applies to Services and places. Check: `python tools/verify_survey_assets.py`.
</details>
<!-- PR_SUMMARY_END -->
