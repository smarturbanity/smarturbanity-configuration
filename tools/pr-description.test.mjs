import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {test} from "node:test";
import {END, START, pullRequestBody, syncEvent, updateOpenPullRequest} from "./pr-description.mjs";

const file = "dev/pull-requests/lory/task.md";
const blob = "https://github.com/o/r/blob/abc";

test("the description goes between markers and keeps text written outside them", () => {
  assert.equal(pullRequestBody("Hello\r\n", "", file, blob), `${START}\nHello\n${END}\n`);
  assert.equal(pullRequestBody("New", `Top\n${START}\nOld\n${END}\nBottom`, file, blob), `Top\n${START}\nNew\n${END}\nBottom`);
  assert.equal(pullRequestBody("New", "Hand text", file, blob), `${START}\nNew\n${END}\n\nHand text\n`);
  assert.match(pullRequestBody("[a](../../../README.md) [b](https://x.test) [c](#top)", "", file, blob), /\]\(https:\/\/github.com\/o\/r\/blob\/abc\/README.md\) \[b\]\(https:\/\/x.test\) \[c\]\(#top\)/);
  assert.throws(() => pullRequestBody("x".repeat(70000), "", file, blob), /limit/);
});

function fixture(text) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "pr-description-"));
  if (text !== undefined) {fs.mkdirSync(path.join(root, "dev/pull-requests/lory"), {recursive: true}); fs.writeFileSync(path.join(root, file), text);}
  return root;
}
function github(body) {
  const calls = [];
  const request = async (url, options) => {calls.push(options); return {ok: true, json: async () => options.method === "GET" ? {body} : {}};};
  return {calls, context: {apiUrl: "https://api", serverUrl: "https://github.com", repository: "o/r", token: "t", request}};
}
const event = action => ({action, pull_request: {number: 7, head: {ref: "lory/task", sha: "abc"}}});

test("the workflow sets the body, and leaves it alone without a file or after a hand edit", async () => {
  const set = github("");
  assert.match(await syncEvent(fixture("Summary"), event("opened"), set.context), /Updated/);
  assert.equal(JSON.parse(set.calls[1].body).body, `${START}\nSummary\n${END}\n`);
  const none = github("");
  assert.match(await syncEvent(fixture(), event("opened"), none.context), /does not exist/);
  assert.equal(none.calls.length, 0);
  const hand = github("Written by hand");
  assert.match(await syncEvent(fixture("Summary"), event("edited"), hand.context), /by hand/);
  assert.equal(hand.calls.length, 1);
  const current = github(`${START}\nSummary\n${END}\n`);
  assert.match(await syncEvent(fixture("Summary"), event("synchronize"), current.context), /already current/);
});

test("after a push the open pull request gets the committed description, and problems are only reported", () => {
  const calls = [];
  const run = (command, args, options) => {
    calls.push([command, ...args, options.input]);
    if (args[0] === "pr" && args[1] === "list") return {status: 0, stdout: JSON.stringify([{number: 9, body: "", isCrossRepository: false}])};
    if (command === "git") return {status: 0, stdout: "Summary\n"};
    return {status: 0, stdout: ""};
  };
  assert.match(updateOpenPullRequest("/repo", "lory/task", "abc", "o/r", run), /#9/);
  assert.deepEqual(calls.at(-1), ["gh", "pr", "edit", "9", "--repo", "o/r", "--body-file", "-", `${START}\nSummary\n${END}\n`]);
  assert.match(updateOpenPullRequest("/repo", "lory/task", "abc", "o/r", () => ({error: Error("missing")})), /^INFO · GitHub CLI not available/);
  assert.match(updateOpenPullRequest("/repo", "lory/task", "abc", "o/r", (command, args) => ({status: 0, stdout: args[1] === "list" ? "[]" : ""})), /^INFO · No open pull request/);
  assert.match(updateOpenPullRequest("/repo", "lory/task", "abc", "o/r", (command, args) => args[1] === "list" ? {status: 1} : {status: 0, stdout: ""}), /^INFO · The pull request description was not updated/);
});
