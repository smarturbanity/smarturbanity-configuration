# Test pilot rome-spv: 700 m data band

<!-- PR_SUMMARY_START -->
The test pilot rome-spv keeps its 500 m study area but its data band grows to 700 m, so a 15-minute walk from the centre stays inside the data.

## What you need to do

- [ ] **Merge together** with the PlanEasy branch that rebuilds the rome-spv model to 1.2 km (lory/pr145-leftover-tests); the model is not rebuilt yet.

## What changes

- **Wider grey band.** Access Together and Access Lab show 700 m of band around the 500 m area.
- **Data box to 1.2 km.** The model's data box covers 1.2 km around Via Eudossiana 18.

## Checks

- Not yet verified; the PlanEasy model rebuild and its tests come first.

<details><summary>Technical details</summary>

- `pilots/rome-spv/app_look.json`: `greyBandM` 700.
- `pilots/rome-spv/data_model.json`: `data_bbox` 12.4782, 41.8828, 12.5072, 41.9044 (1.2 km box).

</details>
<!-- PR_SUMMARY_END -->
