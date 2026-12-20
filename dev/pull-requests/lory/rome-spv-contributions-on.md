<!-- PR_SUMMARY_START -->
# Test pilot rome-spv offers every report

In the rome-spv test pilot, "Report something here" again offers every report type; Rome stays as decided on 17 December.

## What you need to do

- [ ] Merge.
- [ ] To reach the apps, move the `access-together` row in `versions.json` (and the others that show reports) to the merged commit, after checking the deployed app versions: the move also carries every change since their current commit.
- [ ] Check PlanEasy's end-to-end tests on rome-spv: they may expect Rome's shorter report list.
- [ ] Decide whether the fault package needs an office address: today every office email is empty.

## What changes in rome-spv

- **Missing stretch and missing connection.** People can report a path or a crossing that is missing.
- **Improvement idea.** People can send an improvement proposal.
- **Closed passage.** People can report a passage or stairs that are now closed.
- **Fault to repair.** The fault route is back; its office package has no recipient yet.

## What does not change

- **Rome.** The 17 December decision still holds there: these reports stay off.
- **Survey campaigns.** The "coming soon" campaigns stay closed.
- **README.** It now says rome-spv offers the reports Rome switched off.

## Checks

- **Forms.** The three questionnaires exist with the ids and versions the pilot names (4.0.0, 4.0.0, 4.0.1).
- **Survey assets check passes.** Full checks on the final version, when asked.

<details>
<summary>Technical details</summary>

- Branch `lory/rome-spv-contributions-on`, from `origin/main` `dd8e147`.
- `pilots/rome-spv/contribution_forms.json`: `enabled: true` for `missing_network_link_report`, `missing_network_connection_report`, `improvement_proposal`.
- `pilots/rome-spv/reports.json`: routes `fault`, `closed`, `missing`, `idea` restored as they were before `37d411a` (#65).
- `python tools/verify_survey_assets.py`: PASS. `versions.json` unchanged.

</details>
<!-- PR_SUMMARY_END -->
