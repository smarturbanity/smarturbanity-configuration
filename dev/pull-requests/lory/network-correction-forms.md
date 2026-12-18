After "No, correct it" on a street or a crossing in Rome, people now say what is wrong and answer a few quick questions, as they already do for a service.

## What you need to do

- [ ] **Merge when you like.** The app already opens the right form for a street and for a crossing.
- [ ] **Know one app gap.** Access Together still makes every crossing question required, so there the last question is not optional yet. A small app change fixes it.
- [ ] **Then move versions.json** to this commit for Rome.

## What changes for citizens

- **A reason first.** "What is wrong with this street?" / "What is wrong with this crossing?", with five answers: not there, closed or blocked for now, wrong place, wrong information, hard to get through or to cross.
- **Then only the questions of that reason**, under "A few quick details". They reuse the service correction and the street and crossing assessments word for word.
- **No "I feel unsafe" reason** (decision 2A).
- **The last free-text question is optional** (decision 3A).
- **All eight languages.** New texts translated; reused texts copied from their forms, with "she/he" fixed for street and crossing in French, German and Italian.

## Data

- **Same answer codes** as the service correction and the assessments, so reports can be read with the same lists.
- **Old reports stay valid.** They hold only the free text and mean "it is not there"; the old form stays for them.

## Checks

- **Forms are valid and fully translated**; Rome workflows point to forms that exist with the right version. Not yet verified in the apps; full checks on the final version.

<details><summary>Technical details</summary>

Branch `lory/network-correction-forms`. New forms `forms/locationReports/segment_correction_report.json` (`smarturbanity_segment_correction_report` 1.0.0) and `forms/locationReports/connection_correction_report.json` (`smarturbanity_connection_correction_report` 1.0.0), listed in both `index.json` catalogues. `pilots/rome/contribution_forms.json`: workflows `network_link_nonexistent_report` and `network_connection_nonexistent_report` now use them. `correction_reason` values: `not_there`, `temporarily_closed`, `wrong_location`, `wrong_information`, `not_accessible`; question ids `street_correction_reason` / `crossing_correction_reason` 1.0.0. Follow-ups: `closed_source`, `closed_until`, `location_distance`, `real_location`, `street_type` / `crossing_type`, `correct_information`, `passing_barriers` / `crossing_barriers` (option filters on `report_mode` and `crossing_type` removed), `observation_details` (optional). README "Missing elements" updated. Proposal QNR-04 in PlanEasy `code/docs/smarturbanity-questionnaire-revision.md`, approved by Lory on 2026-12-18 with 1A 2A 3A. `python tools/verify_survey_assets.py` passed.
</details>
