# Checkpoint publication for agents

Source: `lory/checkpoint-publication`. Target: `main`.

1. **One way to publish.** Agents publish task branches only with `node tools/agent-push.mjs --branch <owner>/<purpose>`, a short script without dependencies. It never pushes `main` and never forces.
2. **Checks at each publication.** Every commit not yet on GitHub is inspected: no private or generated files, no secret-like values, no invalid JSON, no files over 5 MiB, no links or submodules, no unsafe filenames. New images such as screenshots and figures are allowed.
3. **Full checks at the end.** Full checks run only on the final version before merge, when Lory asks. AGENTS.md records the rule and asks to keep this PR description current at each publication.
