<!-- PR_SUMMARY_START -->
The repository now carries a copy of the defaults and of the catalogue that PlanEasy owns, so the spatial data server can read them from here instead of copying them from PlanEasy.

## What you need to do

- [ ] **Merge it.** Nothing reads the new folder yet, so nothing changes for the apps or for the server.

## What changes

- **A new folder `base`.** It holds the defaults of the SmartUrbanity apps and the catalogue of the accessibility base: 14 files and a list with their checksums.
- **It is a copy.** PlanEasy stays the owner. A command there writes the folder; nobody edits it here.
- **The guide says so,** and no longer points to the old CityMaaS folder for the catalogue.

## Not changed

- **Pilots, questionnaires and `versions.json`** are untouched.
- **The apps do not read the folder.** They keep the files that ship with PlanEasy.

## Checks

- **The copy is the one of PlanEasy `main`:** compared by the PlanEasy command, no difference.
- **No app or server was run against it yet.** The server change comes in its own request.

<details>
<summary>Technical details</summary>

Branch `lory/access-base-published-copy`. `base/defaults.json`, `base/definitions/{types,mappings}/*.json`, `base/manifest.json`, written by `npm run agent -- smarturbanity:publish-base -- --configuration <checkout>` in PlanEasy (branch of the same name). `README.md` updated.
</details>
