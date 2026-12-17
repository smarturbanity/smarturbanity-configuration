The street questionnaire no longer promises a street type "from the map": it asks people to choose the kind of street, as decided.

## What you need to do

- [ ] **Merge when you like.**
- [ ] **Then move versions.json** to this commit, so the apps read the new text.

## What changes

- **One help sentence.** "We suggest the kind of street from the map: confirm it or change it." becomes "Choose the kind of street that best matches this one."
- **All eight languages.** English, Italian, French, German, Turkish, Persian, Hungarian and Arabic.
- **Nothing else.** Same question, same answers, same form version.

## Checks

- **The form is still valid JSON.** Not yet verified in the apps; full checks on the final version.

<details><summary>Technical details</summary>

Branch `lory/street-type-help-text`. File `forms/locationReports/street_segment_assessment.json`, question `street_type` (help and its eight translations). `questionnaire_version` stays 7.1.0, so the workflows need no change. Decision `street-road-type-asked` of the SmartUrbanity Overview.
</details>
