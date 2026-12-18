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
Fixing a failing test: rerun only that test at once (for example Playwright `--grep` or `file:line`), not its whole spec or suite, and run the affected set once at the end. One passing run is enough: never repeat runs to prove stability; report a test that looks flaky instead.

`dev/pull-requests/<owner>/<purpose>.md` is the source of the pull request description; never
write the description on GitHub. It syncs between `<!-- PR_SUMMARY_START -->` markers, keeping
text outside them: after each successful `node tools/agent-push.mjs` (with `gh`, when a pull
request is open; otherwise an INFO line) and on pull request events through
`.github/workflows/pr-description-sync.yml`. Updating the branch's own open pull request
description is the only GitHub write agents make.

## Pull request descriptions

Pull request descriptions (`dev/pull-requests/<branch>.md`) are written to be read in 30 seconds, also by a reader with ADHD:

1. One top sentence on what changes for the people who use it.
2. A "What you need to do" checklist: merge order, prerequisites, decisions, or "Nothing".
3. Short headed sections of at most about five bullets, each starting with a **bold key phrase**, one idea per short sentence.
4. No paragraph over two or three lines; plain words.
5. Technical names (branches, commits, files, commands) only in a final collapsed `<details>` block.
6. Honest checks, for example "Not yet verified; full checks on the final version".

## versions.json: which configuration each app reads

Apps read only `versions.json` from `main`; every other file they read at the commit it names. Never fall back to
`main` for anything else.

1. **`installations.<app id>`**: the full commit one installation reads in Test and Prod. The app id is the one written
   into its image, such as `access-together`.
2. **`development.<app id>`**: only for images built for Dev; a commit or a branch. Without it, a Dev image reads its
   `installations` row.
3. **`repositories.smarturbanity-configuration`**: read by images up to version 1.0.14, the ones still on Prod and on
   partner hosts, and by installations without a row. It stays on a commit those images can load: today the
   configuration of 23 November (`37b19e6`). Never move it to make a new change reach the apps; move the
   `installations` rows instead.

Moving a version:

- **Compatible change** (texts, a new option the deployed code already handles): move the installation's row to the
  new commit; the app picks it up without a deploy.
- **Change the deployed code cannot read** (new structure, new form, new keys): deploy the code that reads it first,
  then move that installation's row.
- **Before moving any row**, check which app versions read it (Deploy page, `/version.json` of each address) and load
  the new commit with them. Move rows one installation at a time and say which in the pull request.
- **Never rewrite or revert the whole history** of `versions.json`: Dev apps read the `installations` rows, and
  undoing them breaks the apps that work today.
