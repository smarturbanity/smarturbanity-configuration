<!-- PR_SUMMARY_START -->
Three short forms let people check on the spot what the map says about a crossing, a street, or a ramp, bench or lift.

## What you need to do

- [ ] **Merge together with** the PlanEasy pull request "Access Together: check what the map says on the spot". The app needs both; each one alone changes nothing people see.
- [ ] **Read the new questions** once in Italian and English; fifteen others come back from earlier forms, word for word.

## What changes

- **Crossing.** Kind of crossing (the question that already exists), tactile paving, sound signal, refuge island, how the green light comes, lanes to cross.
- **Street.** First which side, tapped on the map or chosen below it; then sidewalk on this side and how wide it is at its narrowest point, in four classes. Then stairs, surface, obstacles, shade, kind of street and space for cycling.
- **At most four questions in a visit.** First those the map cannot answer; the next visit asks other ones.
- **Step.** "Is there a step here?", only where the map has one.
- **Supporting elements.** "Is this ramp there?" with works, out of order, blocked or not there; the same for lift, bench, drinking fountain, toilet and bicycle parking.
- **Ordinary questionnaires.** One question at a time, with the answer of the map proposed: people confirm it or change it.
- **Always free to skip.** Nothing is required and every question offers "I don't know".
- **Only the two Rome pilots** offer the forms.
- **The test pilot San Pietro in Vincoli** now keeps the same point barriers and street details as Rome, so its test model has real barriers and explicit "no sidewalk" values.

## Not included

- **Attributes that never had a question**, such as lighting or handrails. Their texts are a proposal in the PlanEasy documentation.
- **How people experience a ramp or a bench.** There is no approved question yet.
- **Final translations.** The eight languages are drafts for native speakers to review.

## Checks

- **Tried in Access Together on a computer**, at phone size, with sample map values: all three forms answered and saved before the older questions came back. With them, the street and crossing forms were answered again up to the review, four questions each.
- **Simulated on the San Pietro in Vincoli model:** one visit to each of its 15,072 crossings, streets and elements that offer a check never asked more than four questions.
- **The asset check** of this repository passes.

<details><summary>Technical details</summary>

- Forms 1.0.0: `forms/locationReports/connection_check.json`, `segment_check.json`, `supporting_element_check.json`, listed in both indexes and in `contribution_forms.json` of `rome` and `rome-spv`.
- `pilots/rome-spv/data_model.json`: `point_barriers`, `point_projection` and the segment and connection properties of `rome`, without `street_context`.
- Record of the decision: `docs/questionnaire-updates/2026-12-29-map-check-forms.md`.

</details>
<!-- PR_SUMMARY_END -->
