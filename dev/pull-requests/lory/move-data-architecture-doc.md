The PlanEasy data architecture document leaves the SmartUrbanity configuration: it describes PlanEasy, not SmartUrbanity, and now lives in PlanEasy.

## What you need to do

- [ ] **Merge together with the PlanEasy branch** that adds the document there.
- [ ] **No versions.json change.** The apps do not read this document.

## What changes

- **One document removed.** How answers, reports and trips are stored, with its diagram.
- **Now in PlanEasy.** Same text and diagram, in the PlanEasy technical documentation.
- **No broken links.** Nothing else in this repository pointed to it.

## Checks

- **Links searched.** No other file names the document or its diagram.
- **Not yet verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Removed `docs/DATA_ARCHITECTURE.md` and `docs/img/planeasy_crowdsourcing_framework.png`. New location: PlanEasy Framework `code/docs/crowdsourcing-data-architecture.md` and `code/docs/img/planeasy_crowdsourcing_framework.png`, branch `lory/planeasy-process-decisions` (OPS-154). Decision: Lory, 17 December 2026 (7A).

</details>
