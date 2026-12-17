# Release the street questionnaire help text to every app

Every published app starts reading the configuration where the street questionnaire asks the kind of street instead of saying it suggests it from the map.

## What you need to do

- [ ] Merge this pull request. Nothing else depends on it.

## What changes

- **Street questionnaire**: the help under the kind-of-street question now reads "Choose the kind of street that best matches this one", in all 8 languages.
- **Data architecture document**: it now lives in the PlanEasy Framework documentation; nothing changes for the apps.

## Checks

- **Not yet verified**: full checks run on the final version.
- **What was checked**: every row names the same commit, and the file is valid JSON.

<details><summary>Technical details</summary>

- `versions.json`: every row moves from `4aac6b6`'s release (`ae9f912`) to `b60ecb7` (main after #69 and #70).

</details>
