<!-- PR_SUMMARY_START -->
The contribution forms of Rome name the spatial data server "spatial_address", the new neutral name used by PlanEasy; people see no difference.

## What you need to do

- [ ] **Merge this first.** It changes nothing for the running apps: each one keeps reading the commit written for it in `versions.json`.
- [ ] **Then tell the PlanEasy branch.** The PlanEasy pull request "lory/access-base-model-names" moves its test pin to this merge commit before it is merged.
- [ ] **Move the app rows last.** Only after the new PlanEasy code is deployed for an app, move its `versions.json` row to this commit: the code deployed today cannot find a server called "spatial_address".

## What changes

- **Server name in the forms.** The 20 places where a form says where its answers go now say "spatial_address" instead of "smarturbanity_spatial_address".
- **README follows.** The one line that shows the server name uses the new one.

## Left as is, on purpose

- **Questionnaire names.** Names such as "smarturbanity_your_profile" belong to the project and stay.
- **`versions.json`.** No row moves in this pull request.

## Checks

- **Both changed files read as valid JSON.**
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical names</summary>

- Files: `pilots/rome/contribution_forms.json`, `pilots/rome-spv/contribution_forms.json`, `README.md`.
- PlanEasy side: wave B3 of the migration plan, work item MIG-06.
</details>
<!-- PR_SUMMARY_END -->
