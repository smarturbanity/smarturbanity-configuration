# Release the December configuration to every app

Every published app (Access Together, Access Lab, Surveys, Admin Portal, the spatial mock) starts reading today's configuration, including Rome's December settings and the single report button.

## What you need to do

- [ ] Merge this pull request.
- [ ] Then merge PlanEasy #63 and redeploy the spatial mock on dev. The old services address of the mock now answers "not found".

## What changes

- **Campaigns**: they open from the pilot's dates; pilots not yet started stay "coming soon".
- **Rome streets**: street questionnaires open from the map, as already decided.
- **Report something here**: Rome gets the choice "An obstacle or something else", which opens the point report.
- **Experiences**: Rome no longer lists the Experiences section.
- **Opportunities questionnaire**: its answers travel with the other contributions.

## Checks

- **Not yet verified**: full checks run on the final version.
- **What was checked**: every row now names the same commit, and the file is valid JSON.

<details><summary>Technical details</summary>

- `versions.json`: every row moves from `37d411a` (#65) to `ae9f912` (main after #66 and #67).
- Merges `origin/main` into the branch; no other file changes.

</details>
