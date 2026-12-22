People reporting a street or a crossing in Rome can now say whether they cannot get through or avoid it, and the travel survey is thirteen rows shorter. After a trip, one new question asks whether they could have taken another route.

## What you need to do

- [ ] **Merge when you like.** Nothing changes in the apps yet.
- [ ] **Have the new translations checked** by native speakers: three short texts and one new question in German, Farsi, French, Hungarian, Turkish and Arabic.
- [ ] **Then move versions.json** to this commit, when citizens should see the new forms.

## What changes for citizens

- **"No" becomes two answers.** "No, I cannot" and "I could, but I avoid it", for streets and crossings (decision 3A). Both ask what stops the person.
- **Badly laid tactile path.** "Tactile path there, but badly laid" is a new answer next to "No tactile path" (decision 1A), in the reports and in "No, correct it".
- **"None of these"** for what stops people and for why a place feels unsafe.
- **One new question after the trip.** "Could you have taken another route?" tells a chosen route from a forced one. The model needs it to learn what people prefer.
- **The last comment is optional.** "Anything else you want to add?" can be left empty for streets and crossings (decision 4A).
- **Shorter travel survey.** Rows on noise, polluted air, interrupted sidewalks or cycle paths and public transport delays are gone.
- **"Prefer not to say"** in every travel survey question that is not a table.

## Data

- **Collected answers are not changed.** An old "No" stays "No": it does not say whether the person could not or avoided the place, so it is never moved into one of the new answers.
- **Changed questions have a new version**, so old and new answers can be told apart.

## Still open

- **Tables have no "Prefer not to say".** The app hides that row in tables shown as a scale; it needs an app change first.

## Checks

- **Every text exists in all eight languages**, and the Rome workflows point to the right versions. Not yet tried in the apps.

<details><summary>Technical details</summary>

Branch `lory/questionnaire-revision`. `street_segment_assessment` and `street_connection_assessment` 7.1.0 to 7.2.0; `smarturbanity_segment_correction_report` and `smarturbanity_connection_correction_report` 1.0.0 to 1.1.0; `smarturbanity_your_travel` 3.0.0 to 3.1.0; `smarturbanity_post_trip` 5.0.0 to 5.1.0 with the new question `route_alternatives`. Version pins updated in `pilots/rome` and `pilots/rome-spv`. New values: `cannot` and `avoid` replace `no` in `can_pass` / `can_cross`; `tactile_path_badly_laid` in `passing_barriers`, `crossing_barriers` and `fix_first`. 36 question occurrences have a new major version and one is new, listed with hashes in `docs/questionnaire-updates/2026-12-22-citizen-form-revision.json`; reading rules in the Markdown file next to it. Five display conditions that name `bus` or `motorcycle`, which the report no longer offers, were already there and are unchanged. `additional_comments` is `required: false` in both reports, with its question version unchanged because the text and answers are the same. `perceived_time_here` is not added (decision 2A). `python tools/verify_survey_assets.py` passed.
</details>
