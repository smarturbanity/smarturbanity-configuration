# Access Together Dev: today's configuration

<!-- PR_SUMMARY_START -->
Access Together on Dev reads today's configuration, so it shows the Rome test area and avatar names in the reader's language.

## What you need to do

- [ ] **Merge.** Nothing else: no deploy or restart. Dev picks it up at the next page load.

## What changes

- **Only Access Together on Dev.** Its Dev address gets its own row, which only Dev images read.
- **Rome test area.** The test area around San Pietro in Vincoli becomes available; the older configuration did not have it.
- **Translated avatar names.** For example "Flowi on foot" in English, "Flowi a piedi" in Italian.
- **Test and Prod unchanged.** No installation row moves; the default for older images stays as it is.

## Checks

- **Valid JSON.** The file still reads correctly.
- **Compatible.** Dev runs version 1.0.27, tested on the configuration just before this one; the only later change is the avatar names, whose translations 1.0.27 already has.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/dev-config-1219`. Only `versions.json`: adds `development.access-lab-citizen` = `498797549c3793fae8a9f19636f5c264b91ce2a1` (main, "Lory/avatar name keys (#80)"). Access Together Dev (`access-lab-citizen-dev.wemolab.eu`, image `20261219-183601-bcdd99925-dev-v1.0.27`, `APP_INSTALLATION = "access-lab-citizen"`) has no `installations` row, so it read `repositories` (`37b19e6`). PlanEasy 1.0.27 pins this repository at `25b04eb`, an ancestor of `4987975`. Not moved: `access-lab` and `access-together` Dev (1.0.18), `surveys` Dev (1.0.5), `admin-portal`, and the Dev mock, whose 13 November image does not read `versions.json`.
</details>
<!-- PR_SUMMARY_END -->
