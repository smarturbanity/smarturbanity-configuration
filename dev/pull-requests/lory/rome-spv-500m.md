# Test pilot rome-spv: 500 m study area plus a 500 m band

<!-- PR_SUMMARY_START -->
The test pilot rome-spv now studies the 500 m circle around Via Eudossiana 18, with a 500 m band of data around it, in Access Lab and Access Together.

## What you need to do

- [ ] **Merge this first.** Then the PlanEasy branch with the rebuilt rome-spv model repoints its pinned configuration to main.
- [ ] **Nothing in versions.json.** No installation reads this pilot.

## What changes

- **Access Together.** The study area is 500 m around Via Eudossiana 18, with a 500 m grey band around it.
- **Access Lab.** The study area is the 500 m circle; the data still covers the 1 km box, so the band is 500 m.
- **Rome stays as it is.** The real Rome pilot keeps Municipio XII.

## Checks

- Not yet verified; full checks on the final version.

<details><summary>Technical details</summary>

- `pilots/rome-spv/app_look.json`: `studyArea.radiusM` 500, `greyBandM` 500.
- `pilots/rome-spv/data_model.json`: study area "San Pietro in Vincoli 500 m" with `radius_meters` 500; `data_bbox` unchanged (1 km box).
- PlanEasy branch: `lory/access-lab-indicators`.

</details>
<!-- PR_SUMMARY_END -->
