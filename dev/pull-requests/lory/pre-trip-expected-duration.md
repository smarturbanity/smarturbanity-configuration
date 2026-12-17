<!-- PR_SUMMARY_START -->
Before each recorded trip, people now say how long they expect the trip to take, choosing a duration band; after the trip, "Compared to what you expected" can then be read against that duration.

## What you need to do

- [ ] **Ask Movesion to read the new question.** The form version moves from 6.0.0 to 6.1.0, so the app must accept it and store the new answer with the trip.
- [ ] **Merge when the app is ready.** Move versions.json only after the app that reads 6.1.0 is deployed.

## What changes

- **One new question, second in the form.** "How long do you expect this trip to take?", with a short help: from when you start recording until you arrive; a rough guess is fine.
- **Seven duration bands.** Less than 10 minutes, 10–15, 15–20, 20–30, 30–45, 45 minutes–1 hour, more than 1 hour, plus "Prefer not to say".
- **Narrow bands between 10 minutes and an hour.** The post-trip answer separates "as expected" from "a little longer" at about 10%, so wide bands such as 15–30 would hide that difference. Under 10 minutes the difference is hardly noticeable, and trips over an hour are few, so each end has one band.
- **Welcome text.** "Five quick questions" becomes "Six quick questions"; the Turkish text, which said four, now says six.
- **All eight languages.** English, Italian, French, German, Turkish, Persian, Hungarian and Arabic.

## Checks

- **The form is valid JSON and every language has the new texts.** Not yet verified in the app; full checks on the final version.

<details><summary>Technical details</summary>

Branch `lory/pre-trip-expected-duration`. File `forms/tripSurveys/smarturbanity_pre_trip.json`: new question `trip_expected_duration` (1.0.0, `single_option`, required, `heightened_personal`), values `lt_10`, `10_15`, `15_20`, `20_30`, `30_45`, `45_60`, `gt_60`; `questionnaire_version` 6.0.0 → 6.1.0. Owner decision of 17 December 2026: the post-trip answer is compared with the expected duration from this question, not with the tracking window chosen at Start.
</details>
<!-- PR_SUMMARY_END -->
