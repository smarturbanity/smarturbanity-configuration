# Access Together Dev: today's configuration

<!-- PR_SUMMARY_START -->
Access Together and the spatial mock on Dev read today's configuration, so Dev shows the Rome test area and avatar names in the reader's language.

## What you need to do

- [ ] **Merge.** Nothing else: no deploy or restart. The Dev app picks it up at the next page load, the Dev mock within 15 minutes.

## What changes

- **Only Dev.** Access Together and the spatial mock on Dev get their own rows, which only Dev images read.
- **Rome test area.** The test area around San Pietro in Vincoli becomes available; the older configuration did not have it.
- **Translated avatar names.** For example "Flowi on foot" in English, "Flowi a piedi" in Italian.
- **Test and Prod unchanged.** No installation row moves; the default for older images stays as it is.

## Checks

- **Valid JSON.** The file still reads correctly.
- **Compatible.** Dev runs version 1.0.27, tested on the configuration just before this one; the only later change is the avatar names, whose translations 1.0.27 already has.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/dev-config-1219`. Only `versions.json`: adds `development.access-lab-citizen` = `498797549c3793fae8a9f19636f5c264b91ce2a1` (main, "Lory/avatar name keys (#80)"). Access Together Dev (`access-lab-citizen-dev.wemolab.eu`, image `20261219-183601-bcdd99925-dev-v1.0.27`, `APP_INSTALLATION = "access-lab-citizen"`) has no `installations` row, so it read `repositories` (`37b19e6`). PlanEasy 1.0.27 pins this repository at `25b04eb`, an ancestor of `4987975`. Also adds `development.smarturbanity-spatial-database-mock` = the same commit: the Dev mock, redeployed on 2026-12-19 at mock 902adcb with `CITYMAAS_ENVIRONMENT=dev`, downloads it at start and checks `versions.json` every 15 minutes, so no restart is needed. Not moved: `access-lab` and `access-together` Dev (1.0.18), `surveys` Dev (1.0.5), `admin-portal`.
</details>
<!-- PR_SUMMARY_END -->
