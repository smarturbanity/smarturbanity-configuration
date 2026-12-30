<!-- PR_SUMMARY_START -->
The SmartUrbanity test server reads today's configuration, the first one its cleaned version can start with.

## What you need to do

- [ ] **Merge this before installing the cleaned test server.** Without it the new server refuses to start.
- [ ] **Nothing else.** No installation or restart: the server on Dev picks the configuration up within 15 minutes.

## What changes

- **Only the test server's two rows move,** the one for Dev and the one for Test and Production, to the configuration that has the folder `base`.
- **The server learns today's questionnaires,** 44 instead of 39 on Dev.

## Not changed

- **The apps.** Access Together, Access Lab, Surveys and the Admin Portal keep the configuration they read today.
- **The servers CTLup runs.** Their release of 13 November was made before the server read these rows, so nothing changes there until a new version is installed.

## Checks

- **The server versions before the cleaning still load it:** tried with those of 17, 22 and 29 December, on both Rome areas.
- **The cleaned server loads it** and refuses the two configurations used until now, as expected.
- **The image of the cleaned server** starts on this computer with this configuration and the Rome test model; with the one enabled today it refuses.
- **Not tried on Dev.** No remote server was touched.

<details>
<summary>Technical details</summary>

Branch `lory/test-server-configuration`. Only `versions.json`: `installations` and `development` of `smarturbanity-spatial-database-mock` from `b60ecb7` and `4987975` to `e7567e2daf8092890f74b2a6ce3aab828e87be40` (main, #94). Server versions tried: `8b413b0`, `1281b0e`, `0511ce5`, and `8948a84` (request 47 of the server).
</details>
<!-- PR_SUMMARY_END -->
