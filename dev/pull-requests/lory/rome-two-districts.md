# Rome study area: the six zones of phase 1

<!-- PR_SUMMARY_START -->
Rome's study area becomes Monteverde Nuovo, Monteverde Vecchio, Casaletto - Colli Portuensi, Porta Portese, Ospedali San Camillo Spallanzani and Villa Pamphili, with the borders approved on 1 October 2026 and 1 km of data around them, in Access Together and Access Lab.

## What you need to do

- [ ] **Put the new PlanEasy code online** (merged on 24 December, pull request 236): earlier code cannot read a border as study area. Merging this pull request before that changes nothing in the apps.
- [ ] **Rebuild the Rome model** with the districts of 2026 in the Admin project: Access Lab takes its study area from the published model.
- [ ] **Move Rome's row in `versions.json` only then**, together with the new model. This pull request does not touch `versions.json`.

## What changes

- **Access Together.** The study area is the border of the six zones instead of the 2.5 km circle around Largo Ravizza; the 1 km grey band stays.
- **Access Lab.** The Study Area is named after phase 1 of the pilot and selected by district name; the data box is the six zones plus 1 km; the light grey shade around the area is 1 km.
- **README.** Describes the two ways an area is declared and that both files change together.

## Checks

- Tried in Access Together at phone size with this border: the first page names the area, the map shows it with the 1 km band, San Camillo and Villa Pamphili are inside, Bravetta and Corviale outside.
- The data box leaves 1 km around the border on every side.
- **Not tried:** Access Lab with this configuration, because the Rome model must be rebuilt first; full checks on the final version.

<details><summary>Technical details</summary>

- `pilots/rome/app_look.json`: `studyArea.geometry` (one Polygon, 1146 vertices, 8.66 km²), `greyBandM` 1000; `latitude`, `longitude` and `radiusM` removed.
- `pilots/rome/data_model.json`: `study_area.selector` `denominazi` = `MONTEVERDE NUOVO`, `MONTEVERDE VECCHIO`, `CASALETTO - COLLI PORTUENSI`, `PORTA PORTESE`, `OSPEDALI SAN CAMILLO SPALLANZANI`, `VILLA PAMPHILI`; `mask_buffer_m` 1000; `data_bbox` [12.416767, 41.843072, 12.487317, 41.90041].
- Border source: Roma Capitale, "I Quartieri di Roma", layer `GABSIN:vst_nuove_localita`, the six names above, downloaded 24 December 2026.
- `pilots/rome-spv` is unchanged. `forms/surveys/smarturbanity_your_profile.json` still asks about Municipio XII.

</details>
<!-- PR_SUMMARY_END -->
