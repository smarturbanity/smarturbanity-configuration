<!-- PR_SUMMARY_START -->
The apps still on Prod read again the configuration they were built for, so they stop breaking on the December changes.

## What you need to do

- [ ] **Merge.** The apps pick it up on their next load, without a deploy.

## What changes

- **Old apps back on their configuration.** Access Together on Prod (version 1.0.14) and Access Lab on Prod read the old entry of versions.json. On 16 and 17 December it moved to the December configuration; it goes back to the one of 23 November, which they can load.
- **New apps unchanged.** The rows of each installation, read by the Dev apps, stay on the December configuration.
- **Rules written down.** AGENTS.md explains which entry each app reads, how to move a version and what never to do.

## Good to know

- **The partner's mock is a separate problem.** Its configuration is built into its package, so this does not fix its readiness error.

## Checks

- **History read.** The entry was on 37b19e6 from 23 November to 16 December.
- **Not yet verified online.** After the merge, Access Together on Prod is opened again.

<details><summary>Technical details</summary>

- `versions.json`: `repositories.smarturbanity-configuration` from `b60ecb7` back to `37b19e6`.
- `AGENTS.md`: new section on `versions.json`.

</details>
<!-- PR_SUMMARY_END -->
