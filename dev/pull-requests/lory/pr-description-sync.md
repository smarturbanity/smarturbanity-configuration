Pull request descriptions now fill themselves from the text the agents write, instead of staying empty.

## What you need to do

- [ ] **Nothing to set up.** Merge when you like; it works from the next pull request you open.

## What changes

- **Filled when you open it.** Opening or reopening a pull request copies the branch's description into it.
- **Kept current.** Every new push, and every agent publication, refreshes it.
- **Your words stay.** Text you add outside the copied block is never removed.
- **Hand-written stays.** If you replace the whole description by hand, it is left alone.
- **No file, no change.** A branch without a description file keeps its description; nothing fails.

## Checks

- **New unit tests pass.** Copying, keeping hand text, missing file, no open pull request, no GitHub tool.
- **Workflow file parses.** It runs on GitHub's own machines; first real run on this pull request.

<details>
<summary>Technical details</summary>

Branch `lory/pr-description-sync`. New `.github/workflows/pr-description-sync.yml` (pull_request opened, reopened, synchronize, edited; ubuntu-latest; `pull-requests: write`, `contents: read`) and `tools/pr-description.mjs` with `tools/pr-description.test.mjs` (`node --test tools/`). `tools/agent-push.mjs` calls `updateOpenPullRequest` after a successful push (`gh pr edit --body-file -`). Markers `<!-- PR_SUMMARY_START -->` / `<!-- PR_SUMMARY_END -->`, as in PlanEasy Framework. Rule in `AGENTS.md` (Publication). Merged pull requests #67 and #68 keep their empty descriptions.
</details>
