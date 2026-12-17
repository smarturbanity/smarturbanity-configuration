// Copies dev/pull-requests/<branch>.md into the branch's open pull request between markers, keeping text outside them.
import fs from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";

export const START = "<!-- PR_SUMMARY_START -->";
export const END = "<!-- PR_SUMMARY_END -->";
const MAX_BODY = 65000;
export const descriptionPath = branch => `dev/pull-requests/${branch}.md`;
const lf = text => String(text ?? "").replace(/\r\n/g, "\n");

// Relative links would resolve from the pull request page, so they point at the pushed commit.
function absoluteLinks(text, file, blobUrl) {
  return text.replace(/\]\(([^)\s]+)\)/g, (match, link) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(link)) return match;
    const [target, anchor] = link.split("#");
    const resolved = path.posix.normalize(target.startsWith("/") ? target.slice(1) : path.posix.join(path.posix.dirname(file), target));
    return resolved.startsWith("..") ? match : `](${blobUrl}/${resolved}${anchor ? `#${anchor}` : ""})`;
  });
}

export function pullRequestBody(text, current, file, blobUrl) {
  const block = `${START}\n${absoluteLinks(lf(text), file, blobUrl).trim()}\n${END}`;
  const body = lf(current), start = body.indexOf(START), end = body.indexOf(END);
  const result = start >= 0 && end > start ? body.slice(0, start) + block + body.slice(end + END.length)
    : body.trim() ? `${block}\n\n${body.trim()}\n` : `${block}\n`;
  if (result.length > MAX_BODY) throw Error(`${file} is over GitHub's description limit; shorten it`);
  return result;
}

const handWritten = body => lf(body).trim() !== "" && !(lf(body).includes(START) && lf(body).includes(END));

// Run by .github/workflows/pr-description-sync.yml on pull request events.
export async function syncEvent(root, event, {apiUrl, serverUrl, repository, token, request = fetch}) {
  const {number, head} = event.pull_request, file = descriptionPath(head.ref);
  if (!fs.existsSync(path.join(root, file))) return `${file} does not exist; the description stays as it is`;
  const call = async (method, payload) => {
    const response = await request(`${apiUrl}/repos/${repository}/pulls/${number}`, {method, body: payload && JSON.stringify(payload),
      headers: {accept: "application/vnd.github+json", authorization: `Bearer ${token}`, "user-agent": "pr-description-sync"}});
    if (!response.ok) throw Error(`GitHub answered ${response.status} to ${method}`);
    return response.json();
  };
  const current = lf((await call("GET")).body);
  if (event.action === "edited" && handWritten(current)) return "The description was written by hand; it stays as it is";
  const body = pullRequestBody(fs.readFileSync(path.join(root, file), "utf8"), current, file, `${serverUrl}/${repository}/blob/${head.sha}`);
  if (body.trim() === current.trim()) return "The description is already current";
  await call("PATCH", {body});
  return `Updated the description from ${file}`;
}

// Called after a successful push; it never fails the push.
export function updateOpenPullRequest(root, branch, commit, repository, run = spawnSync) {
  const file = descriptionPath(branch);
  const call = (command, args, input) => {
    const result = run(command, args, {cwd: root, encoding: "utf8", windowsHide: true, timeout: 30000, input});
    if (result.error || result.status !== 0) throw Error(`${command} ${args[0]} failed`);
    return result.stdout;
  };
  try {
    try {call("gh", ["--version"]);} catch {return "INFO · GitHub CLI not available; the description syncs on GitHub when the pull request changes";}
    const open = JSON.parse(call("gh", ["pr", "list", "--repo", repository, "--head", branch, "--state", "open", "--json", "number,body,isCrossRepository"]))
      .filter(entry => !entry.isCrossRepository);
    if (open.length !== 1) return "INFO · No open pull request; its description is set when it opens";
    const body = pullRequestBody(call("git", ["show", `${commit}:${file}`]), open[0].body, file, `https://github.com/${repository}/blob/${commit}`);
    if (body.trim() === lf(open[0].body).trim()) return `INFO · Pull request #${open[0].number} description already current`;
    call("gh", ["pr", "edit", String(open[0].number), "--repo", repository, "--body-file", "-"], body);
    return `UPDATED · pull request #${open[0].number} description from ${file}`;
  } catch (error) {
    return `INFO · The pull request description was not updated: ${error.message}`;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {GITHUB_EVENT_PATH, GITHUB_API_URL, GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_TOKEN} = process.env;
  syncEvent(process.cwd(), JSON.parse(fs.readFileSync(GITHUB_EVENT_PATH, "utf8")), {apiUrl: GITHUB_API_URL, serverUrl: GITHUB_SERVER_URL, repository: GITHUB_REPOSITORY, token: GITHUB_TOKEN})
    .then(message => console.log(message), error => {console.error(error.message); process.exitCode = 1;});
}
