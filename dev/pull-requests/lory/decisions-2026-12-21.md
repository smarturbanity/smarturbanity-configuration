# Remove the per-source trust files of the abandoned design

<!-- PR_SUMMARY_START -->
The two pilots no longer carry a file with a trust level per source: the decided rule of 21 December needs no configuration, and no app reads these files.

## What you need to do

- [ ] Review and merge. Nothing changes in the apps.

## What changes

- **Trust files removed.** Rome and the Rome test pilot lose their sources file and the line that listed it.
- **Why.** Each Service carries its trust tag in the spatial database; a pilot cannot switch or tune the rule (D3.2, section 6.2).

## Checks

- **Passed:** both pilot files still parse; no file in the framework or the spatial mock reads the removed setting.
- **Not run:** the full checks.

<details>
<summary>Technical names</summary>

Exact revert of commit ee03de0: `pilots/rome/sources.json`, `pilots/rome-spv/sources.json`, their entries in `rome.json` and `rome-spv.json`, and `dev/pull-requests/lory/source-trust.md`.

</details>
<!-- PR_SUMMARY_END -->
