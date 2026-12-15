# Replace the place perception form with a point report

Source: lory/point-report. Target: main (human integration only).

Citizens no longer rate a place inside a radius. They mark a point and say whether something is missing, an obstacle is present (fixed or temporary) or something useful is there (working or not usable); who is affected and a note are optional. The form is `smarturbanity_geolocated_element_report` 1.0.0. The rules for publishing perception maps are removed from every pilot because no form collects ratings now.

The Rome pilot sets how many days a temporary obstacle reported on a point stays on the map: `data_model.point_reports.temporary_obstacle_visible_days`, 30.

The Rome calendar gains the campaign `rome_point_report`: the point report opens to everyone in the study area on 1 February 2027, with no end date.

This branch also contains the whole of `lory/location-report-redesign` (short street and crossing forms, Rome type drawings, one travel questionnaire), so it is the only configuration branch to merge.

Requires the companion PlanEasy Framework branch `lory/hub-element-report`; merge the two together.

Validation: every tracked JSON parses; the framework's Access Hub tests run against this branch.

The street, crossing and improvement forms open at the versions the redesign published
(7.0.0, 7.0.0 and 4.0.1): `pilots/rome/contribution_forms.json` still named the old ones,
so the application refused them.
