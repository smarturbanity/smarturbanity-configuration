# Rome study area: the six zones of phase 1

<!-- PR_SUMMARY_START -->
Rome's study area becomes six zones: Monteverde Nuovo, Monteverde Vecchio, Casaletto - Colli Portuensi, Porta Portese, Ospedali San Camillo Spallanzani and Villa Pamphili. A 1 km grey band widens them on the map, as before. There is no radius and no hand-written shape any more: Access Together and Access Lab use the same area.

## What you need to do

- [ ] **First merge the PlanEasy branch `lory/study-area-grey-band` and put it online**: earlier code cannot use a grey band without a radius.
- [ ] **Rebuild the Rome model** with the districts of 2026 in the Admin project: both apps take the area from the published model.
- [ ] **Move Rome's row in `versions.json` only then**, together with the new model. This pull request does not touch `versions.json`.

## What changes

- **Access Together.** The study area is the six zones instead of the 2.5 km circle around Largo Ravizza; the 1 km grey band stays.
- **Access Lab.** The study area is selected by district name; the data box is the six zones plus 1 km; the light grey shade around the area is 1 km.
- **Name.** Citizens read "Monteverde – Villa Pamphili" as the name of the area.
- **README.** Says that both apps use one area and when a pilot needs a radius.

## Checks

- The band without a radius was tried at phone size with the Largo San Pio V test pilot: map, band and refused places are right.
- The data box leaves 1 km around the six zones on every side.
- **Not tried:** either app with Rome's own configuration, because the Rome model must be rebuilt first.

<details><summary>Technical details</summary>

- `pilots/rome/app_look.json`: `studyArea` holds only `greyBandM` 1000; `label`, `latitude`, `longitude` and `radiusM` removed.
- `pilots/rome/data_model.json`: `study_area.selector` `denominazi` = `MONTEVERDE NUOVO`, `MONTEVERDE VECCHIO`, `CASALETTO - COLLI PORTUENSI`, `PORTA PORTESE`, `OSPEDALI SAN CAMILLO SPALLANZANI`, `VILLA PAMPHILI`; `mask_buffer_m` 1000; `data_bbox` [12.416767, 41.843072, 12.487317, 41.90041].
- Source of the zones and of the data box: Roma Capitale, "I Quartieri di Roma", layer `GABSIN:vst_nuove_localita`, the six names above, downloaded 24 December 2026.
- `pilots/rome-spv` is unchanged. `forms/surveys/smarturbanity_your_profile.json` still asks about Municipio XII.

</details>
<!-- PR_SUMMARY_END -->
