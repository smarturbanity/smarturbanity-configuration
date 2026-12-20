<!-- PR_SUMMARY_START -->
# Test pilot rome-spv no longer offers a fault report

In rome-spv, "Report something here" no longer offers "A fault to repair"; the fault-to-office flow will be designed later.

## What you need to do

- [ ] Merge.
- [ ] To reach the apps, move the `access-together` row in `versions.json` after checking the deployed app versions.

## What changes

- **No fault report.** The fault-to-repair entry is gone from rome-spv.
- **Other reports stay.** Missing stretch, missing connection, closed passage and improvement idea are still offered.
- **No other pilot** offers the fault report.
- **README** says so.

## Checks

- **Publish check passes.** Full checks on the final version, when asked.

<details>
<summary>Technical details</summary>

- Branch `lory/rome-spv-no-fault-report`, from `origin/main` `84b32ef` (#82).
- `pilots/rome-spv/reports.json`: route `fault` removed; `faultCategoriesByForm` and `offices` unchanged, as in Rome.
- `versions.json` unchanged.

</details>
<!-- PR_SUMMARY_END -->
