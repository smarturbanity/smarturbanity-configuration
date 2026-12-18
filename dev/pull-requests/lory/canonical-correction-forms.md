<!-- PR_SUMMARY_START -->
Nothing changes for people using the apps: the two new correction forms are rewritten in the standard file format, with the same content.

## What you need to do

- [ ] **Merge this first.** Then the PlanEasy pull request "Access Together: no pause in the report after No" moves its tests to this version.

## What changes

- **Same questions.** "Fix this street" and "Fix this crossing" keep every question, answer and translation.
- **Standard format.** They were saved with wider indentation; the PlanEasy check requires the exact bytes the form editor exports.
- **Why now.** PlanEasy main fails that check since it reads these forms.

## Checks

- **Content identical.** Parsed before and after, the two files are equal; the diff is whitespace only.
- **The PlanEasy runtime JSON test** passes on this version.

<details><summary>Technical details</summary>

- Files: `forms/locationReports/segment_correction_report.json`, `forms/locationReports/connection_correction_report.json`.
- Written with `questionnaireRuntimeJson` of PlanEasy `QuestionnaireRevision.js`.
- Checked by PlanEasy `SmartUrbanityQuestionnaireRuntimeJson.test.js`.

</details>
<!-- PR_SUMMARY_END -->
