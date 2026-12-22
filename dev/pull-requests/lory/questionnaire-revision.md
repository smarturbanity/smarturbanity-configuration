People reporting a street or a crossing in Rome can now say whether they cannot get through or avoid it, and the travel survey is thirteen rows shorter. After a trip, two new questions ask about other routes and heat. Reports about a point say whether an obstacle blocks the way, and a form about transit stops is ready but not offered yet.

## What you need to do

- [ ] **Merge when you like.** Nothing changes in the apps yet.
- [ ] **Have the new translations checked** by native speakers: the new questions and answers, the whole stop form and the new survey on trips by purpose, in German, Farsi, French, Hungarian, Turkish and Arabic.
- [ ] **Then move versions.json** to this commit, when citizens should see the new forms.

## What changes for citizens

- **"No" becomes two answers.** "No, I cannot" and "I could, but I avoid it", for streets and crossings (decision 3A). Both ask what stops the person.
- **Badly laid tactile path.** "Tactile path there, but badly laid" is a new answer next to "No tactile path" (decision 1A), in the reports and in "No, correct it".
- **"None of these"** for what stops people and for why a place feels unsafe.
- **One new question after the trip.** "Could you have taken another route?" tells a chosen route from a forced one. The model needs it to learn what people prefer.
- **Heat after the trip.** "Did you feel hot on this trip?"
- **Obstacles say more.** Whether they block the way and, if temporary, how long they may last and when they were seen. "A steep slope" is a new kind. Something useful can be "broken" or "blocked".
- **Transit stop form (not offered yet).** Shelter, getting on, and how much people can count on a line there.
- **New survey on trips by purpose (coming soon).** People tick the trips they usually make, then say how they make each one. It stays closed and separate, so "How you get around" does not grow.
- **The last comment is optional.** "Anything else you want to add?" can be left empty for streets and crossings (decision 4A).
- **Shorter travel survey.** Rows on noise, polluted air, interrupted sidewalks or cycle paths and public transport delays are gone.
- **Usual trip.** One question on other ways to make it replaces a table. The question on why people use each mode is gone. People without a usual trip skip the questions about it.
- **"I use it when I need it"** is a new answer for people who use a mode only now and then.
- **"Prefer not to say"** in every travel survey question that is not a table.

## Data

- **Collected answers are not changed.** An old "No" stays "No": it does not say whether the person could not or avoided the place, so it is never moved into one of the new answers.
- **Changed questions have a new version**, so old and new answers can be told apart.

## Still open

- **The stop form needs an entry in the app**, from the stop card, with the lines of that stop to choose from. Until then the line would be typed.
- **The app must learn "broken" and "blocked"** in reports about a point, together with the move of versions.json.
- **Tables have no "Prefer not to say".** The app hides that row in tables shown as a scale; it needs an app change first.

## Checks

- **Every text exists in all eight languages**, and the Rome workflows point to the right versions. Not yet tried in the apps.

<details><summary>Technical details</summary>

Branch `lory/questionnaire-revision`. `street_segment_assessment` and `street_connection_assessment` 7.1.0 to 7.2.0; `smarturbanity_segment_correction_report` and `smarturbanity_connection_correction_report` 1.0.0 to 1.1.0; `smarturbanity_your_travel` 3.0.0 to 3.1.0; `smarturbanity_post_trip` 5.0.0 to 5.1.0 with the new questions `route_alternatives` and `trip_heat`; `smarturbanity_geolocated_element_report` 1.0.0 to 1.1.0; new form `smarturbanity_transit_stop_experience` 1.0.0; new survey `smarturbanity_trips_by_purpose` 1.0.0 in the `rome_future` campaign, state `coming-soon`. Version pins updated in `pilots/rome` and `pilots/rome-spv`. New values: `cannot` and `avoid` replace `no` in `can_pass` / `can_cross`; `tactile_path_badly_laid` in `passing_barriers`, `crossing_barriers` and `fix_first`. `mode_use_reason` and `mode_alternative` are removed from the travel survey. Changed, new and removed questions are listed with hashes in `docs/questionnaire-updates/2026-12-22-citizen-form-revision.json`; reading rules in the Markdown file next to it. Five display conditions that name `bus` or `motorcycle`, which the report no longer offers, were already there and are unchanged. `additional_comments` is `required: false` in both reports, with its question version unchanged because the text and answers are the same. `perceived_time_here` is not added (decision 2A). `python tools/verify_survey_assets.py` passed.
</details>
