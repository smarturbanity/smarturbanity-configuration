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
- **Nobody has to answer about harassment.** Sixteen required questions in the six surveys on ways of travelling now offer "Prefer not to say". Their wording and other answers stay the same.
- **A phone number as a contact is on.** Movesion agreed. The apps read this setting from their own copy; the published copy here now says the same, and also lists the new charts of Access Lab.
- **Until when answers are kept.** Eighteen forms say "until 31 January 2030" in place of 36 months, the date agreed for every pilot.
- **The privacy notice on the website is not ready yet.** It still says 36 months and does not mention the phone number. It must, before people use the new forms.

## Not included

- **Nothing is published.** The apps keep the forms they read today.
- **Final translations.** The two new titles and the question on the sidewalk are drafts in eight languages.

## Checks

- **Every new rule tried with the app's own code:** 840 cases, with the fact or the kind of place present, absent and unknown, on foot, in a wheelchair, by bicycle and by car.
- **All texts are present in the eight languages,** and no question of the checks is asked again.
- **The sixteen questions on harassment tried with the app's own code:** each shows "Prefer not to say" and accepts it.
- **The checks of this repository pass.**
- **Not yet tried in the app in a browser.** Full checks run on the final version.

<details><summary>Technical details</summary>

- `forms/locationReports/street_segment_assessment.json` and `street_connection_assessment.json`: 7.2.0 to 8.0.0, also in `contribution_forms.json` of `rome` and `rome-spv`.
- Conditions read `element.<answer key>`; `null` in a list of values matches an unknown fact. `README.md` explains it in place of the old "Minimum and details".
- `forms/locationReports/segment_check.json`: 1.0.0 to 1.1.0, question `sidewalk_width` 1.0.0 to 2.0.0 (wording only), no `max_questions`.
- `forms/locationReports/connection_check.json`: 1.0.0 to 1.1.0, no `max_questions`. `versions.json` does not change.
- `base/defaults.json` and `base/manifest.json`: regenerated from the app; `questionnaires.consent.phone` has `enabled: true`. The new `questionnaires.responses_keep_until` is `2030-01-31T23:59:59Z`.
- `add_prefer_not_to_say` on `*_day_insecure`, `*_evening_insecure` and `*_insecurity_factors` of the car, cycling, e-scooter, motorcycle and public transport surveys, and on `walk_insecurity_factors`. Form versions: 2.0.1 to 2.1.0, public transport 3.0.1 to 3.1.0. The campaigns name these surveys without a version, so no pilot file changes.
- Records of the decisions: `docs/questionnaire-updates/2026-12-30-facts-then-experience.md` and `2027-01-02-harassment-no-answer.md` and `2027-01-02-retention-date.md`, each with its `.json`.

</details>
<!-- PR_SUMMARY_END -->
