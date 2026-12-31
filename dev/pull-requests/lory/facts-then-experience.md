<!-- PR_SUMMARY_START -->
People first check what a street or a crossing is like, then say how they find it and what they would improve, without answering the same thing twice.

## What you need to do

- [ ] **Deploy the app first.** The Access Together version that reads these forms must be deployed before these form versions reach it.
- [ ] **Then move the version each app reads,** one installation at a time. This pull request moves none.

## What changes

- **Two parts instead of four.** "How you find it here" and "What you would improve". What the place is like is the check of the map, which already exists; only its question on the width of the sidewalk and the number of questions change.
- **The width of the sidewalk is asked by who gets through.** "Who can get through at the narrowest point?", with the same four answers without metres. The saved codes and the answer proposed from the map stay the same.
- **The checks ask everything suited to the place.** Before, a visit asked at most four questions. Every question can still be skipped.
- **Three questions removed.** The kind of street, what separates people from cars, and the kind of crossing.
- **Shorter list of barriers.** An option disappears only when we know the problem is not there. With a sidewalk over 2.5 m, a person on foot no longer sees "It is narrow".
- **When nobody knows, the option stays.** The same holds when the kind of street or crossing is unknown; only the wait for the green light needs a known traffic light.
- **On a street, bicycles and scooters** keep the options they had. Only "The sidewalk or the cycle lane ends" follows what is known about the cycling space.
- **A phone number as a contact is ready, but off.** It is turned on only when Movesion agrees and the privacy notice mentions the number.

## Not included

- **Nothing is published.** The apps keep the forms they read today.
- **Final translations.** The two new titles and the question on the sidewalk are drafts in eight languages.

## Checks

- **Every new rule tried with the app's own code:** 840 cases, with the fact or the kind of place present, absent and unknown, on foot, in a wheelchair, by bicycle and by car.
- **All texts are present in the eight languages,** and no question of the checks is asked again.
- **The checks of this repository pass.**
- **Not yet tried in the app in a browser.** Full checks run on the final version.

<details><summary>Technical details</summary>

- `forms/locationReports/street_segment_assessment.json` and `street_connection_assessment.json`: 7.2.0 to 8.0.0, also in `contribution_forms.json` of `rome` and `rome-spv`.
- Conditions read `element.<answer key>`; `null` in a list of values matches an unknown fact. `README.md` explains it in place of the old "Minimum and details".
- `forms/locationReports/segment_check.json`: 1.0.0 to 1.1.0, question `sidewalk_width` 1.0.0 to 2.0.0 (wording only), no `max_questions`.
- `forms/locationReports/connection_check.json`: 1.0.0 to 1.1.0, no `max_questions`. `versions.json` does not change.
- `base/defaults.json`: `questionnaires.consent.phone`, with `enabled: false`.
- Record of the decision: `docs/questionnaire-updates/2026-12-30-facts-then-experience.md` and `.json`.

</details>
<!-- PR_SUMMARY_END -->
