<!-- PR_SUMMARY_START -->
The coming-soon survey on trips by purpose shows its full title in every language.

## What you need to do

- [ ] **Merge when you like.** No prerequisites.
- [ ] **Then the PlanEasy tests can read this version.** Their pinned commit moves to it and the one red test of PlanEasy request 345 turns green.

## What was wrong

- **The full title had no translation.** The survey is named "SmartUrbanity - Your Trips, Purpose by Purpose", but its eight languages translated only the short title.
- **A PlanEasy test found it.** It checks that every text of every questionnaire has its translation.

## What changes

- **Eight lines, one per language.** Each is "SmartUrbanity - " followed by the short title already translated in that language.
- **No question or answer changes.**

## Checks

- **The file still parses** and has the new line in all eight languages.
- **Not run from PlanEasy.** Its tests read only a pinned version of this repository, so they see the fix after the merge.

<details>
<summary>Technical details</summary>

Branch `lory/trips-by-purpose-english-title`. `forms/surveys/future/smarturbanity_trips_by_purpose.json`: key `#SmartUrbanity - Your Trips, Purpose by Purpose` added to `languages.en`, `it`, `fr`, `de`, `tr`, `fa`, `hu`, `ar`. PlanEasy test: `AccessQuestionnaireOwnLanguages.test.js`.
</details>
