Agents can now publish work on this repository in one safe way, and pull request texts become quick to read.

## What you need to do

- [ ] **Merge when you like.** No order with other branches, no prerequisites.

## Publishing

- **One command.** Agents publish only with the new publication script.
- **Never main, never force.** The script refuses both.
- **Safety checks each time.** No private files, secrets, broken JSON, files over 5 MB, links or submodules.
- **Images are fine.** New screenshots and figures go out without extra checks.
- **Full checks at the end.** Only on the final version, when you ask.

## Pull request texts

- **Readable in 30 seconds.** One top sentence, a to-do list, short bold bullets.
- **Technical names at the bottom.** Hidden in a closed block.

## Checks

- **Script tried on a test copy.** It refused main, force, a secret, broken JSON and a private file.
- **Not yet fully verified.** Full checks on the final version.

<details>
<summary>Technical details</summary>

Branch `lory/checkpoint-publication`. New `tools/agent-push.mjs` (no dependencies, no package.json): `node tools/agent-push.mjs --branch <owner>/<purpose> [--check]`, plain `git push origin <branch>`. Rules in `AGENTS.md` (Publication, Pull request descriptions). This branch was itself published with the script.
</details>
