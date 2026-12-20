<!-- PR_SUMMARY_START -->
The pre-trip form now names the app's button exactly as the app shows it: "Change Transport Mode" instead of "Change mode", so people find it when they change how they travel.

## What you need to do

- [ ] **Merge when convenient.** Only a text changes; the form version moves from 6.1.0 to 6.1.1. If the app checks the version number, confirm with Movesion that it accepts 6.1.1 before moving versions.json.

## What changes

- **Same button name as the app.** The "Before you go" hint says: tap "Change Transport Mode" in the app.
- **All eight languages.** The app button is in English, so each translation quotes "Change Transport Mode" and adds its meaning in the language in brackets (Italian, French, German, Turkish, Persian, Hungarian, Arabic).
- **No question or answer changes.** Stored answers stay the same.

## Checks

- **The form is valid JSON and no text still says "Change mode".** Not yet verified in the app; full checks on the final version.

<details><summary>Technical details</summary>

Branch `lory/pre-trip-change-transport-mode`. File `forms/tripSurveys/smarturbanity_pre_trip.json`: section "Before you go" description and its eight translation entries; `questionnaire_version` 6.1.0 → 6.1.1. Source: native-app mock-up review of 20 December 2026 (the app button reads "Change Transport Mode").
</details>
<!-- PR_SUMMARY_END -->
