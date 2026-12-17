# Rules for agents in this repository

## Branch and folder names

Every branch or worktree an agent creates, including those only for tests, is
named `<owner>/<purpose>`, for example `lory/test-mock-config-revision`, and its
folder `<owner>--<purpose>`, so it is clear who created it and why. Detached test
checkouts follow the same folder rule.

## Publication

Agents publish a task branch only with `node tools/agent-push.mjs --branch <owner>/<purpose>`
(add `--check` to inspect without pushing); never with a raw `git push`, never to `main`,
never with force. Commit first, together with `dev/pull-requests/<owner>/<purpose>.md`, kept
current with the branch's content at each publication. The script publishes a checkpoint
without running checks: it refuses private or generated files, secret-like values, invalid
JSON, files over 5 MiB, links and submodules, unsafe filenames, a branch that does not
start from `origin/main` and a remote branch that diverged. New images such as screenshots
and figures are allowed. Full checks run only on the final version before merge, when Lory
asks. Lory opens and merges the pull requests.
