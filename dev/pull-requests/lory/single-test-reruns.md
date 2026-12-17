# Rerun only the failing test, and one passing run is enough

Agents fixing tests stop wasting time: a failing test is rerun on its own, and one passing run is enough to publish.

## What you need to do

- [ ] Merge this pull request.

## What changes

- **Failing test**: the agent reruns only that test right away, not its whole group.
- **One passing run is enough**: no repeated runs to prove stability; a test that looks unstable is reported instead.

## Checks

- **Not yet verified**: text-only change to the agent instructions; full checks run on the final version.

<details><summary>Technical details</summary>

- `AGENTS.md`: one rule added next to the existing test guidance.

</details>
