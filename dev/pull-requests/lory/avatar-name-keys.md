# Rome avatars: names in every language

<!-- PR_SUMMARY_START -->
The 14 Flowi avatars of Rome get a translatable name, so apps show it in the reader's language instead of always in Italian.

## What you need to do

- [ ] **Merge after the PlanEasy change.** The PlanEasy pull request "Access Together: clearer names for buttons and avatars" must be merged and deployed first: it holds the 14 translations.
- [ ] **Then move the apps' rows.** Move each installation that shows avatars to this commit in `versions.json`. Before that, an older app would show the raw tag, such as "#Flowi on foot".

## What changes

- **14 avatar names.** Each Italian name becomes a translation tag, for example "Flowi a piedi" becomes "#Flowi on foot".
- **Rome and the Rome test area.** Both read the same avatar list, so both change.
- **Nothing else.** Images, order and the default avatar stay the same.

| Before | After |
| --- | --- |
| Flowi in bicicletta | #Flowi by bike |
| Flowi in autobus | #Flowi by bus |
| Flowi in cargo bike | #Flowi by cargo bike |
| Flowi in carrozzina | #Flowi in a wheelchair |
| Flowi in automobile | #Flowi by car |
| Flowi in metropolitana | #Flowi by metro |
| Flowi in monopattino | #Flowi on a kick scooter |
| Flowi in moto | #Flowi by motorbike |
| Flowi con passeggino | #Flowi with a pushchair |
| Flowi a piedi | #Flowi on foot |
| Flowi sullo skateboard | #Flowi on a skateboard |
| Flowi in taxi | #Flowi by taxi |
| Flowi in tram | #Flowi by tram |
| Flowi in treno | #Flowi by train |

## Checks

- **Valid JSON.** The avatar list still reads correctly.
- **Translations checked in PlanEasy.** Its tests show "Flowi on foot" in English and "Flowi a piedi" in Italian.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/avatar-name-keys`. Only `pilots/rome/assets/avatars/index.json` (`alt` of 14 entries); `pilots/rome-spv/app_look.json` points to the same file. Translation keys live in PlanEasy `code/framework/web/Modules/PlacesAndServices/dictionaries/*.json` (branch `lory/access-together-copy-fixes`). `versions.json` rows are not moved here.
</details>
<!-- PR_SUMMARY_END -->
