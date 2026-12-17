import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import fs from "node:fs";
import path from "node:path";
import {updateOpenPullRequest} from "./pr-description.mjs";

const DESTINATION = "https://github.com/smarturbanity/smarturbanity-configuration.git";
const PRIVATE_PATH = /(?:^|\/)(?:\.env(?!\.example(?:$|\/))(?:\.[^/]*)?|\.local|\.tmp|\.aws|\.ssh|\.cache|\.worktrees|Datafiles|node_modules|coverage|logs?|dist|build)(?:\/|$)|(?:^|\/)(?:id_rsa|id_ed25519|credentials[^/]*)$|\.(?:pem|p12|pfx|key|jsonl|bundle|sqlite|db|log|tmp|bak)$/i;
const SECRET = /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9_]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}|\bAIza[0-9A-Za-z_-]{30,}|\bsk-(?:live|proj|ant)-[A-Za-z0-9_-]{20,}|\bxox[abpr]-[A-Za-z0-9-]{10,}|\bpk\.eyJ[A-Za-z0-9_-]{20,}|(?:password|secret|api[_-]?key|token)\s*[:=]\s*["'][^"']{8,}["']/i;

export function git(root, args, optional = false, encoding = "utf8") {
  const result = spawnSync("git", args, {cwd: root, encoding, windowsHide: true, maxBuffer: 64 * 1024 * 1024});
  if (result.error || (!optional && result.status !== 0)) throw Error(`Git failed: git ${args[0]}`);
  return result;
}
const value = (root, args) => git(root, args).stdout.trim();
const list = text => text.split("\0").filter(Boolean);

function commitFiles(root, commit) {
  const parents = value(root, ["show", "-s", "--format=%P", commit]).split(" ").filter(Boolean);
  if (parents.length > 2) throw Error("Checkpoint cannot inspect an octopus merge");
  return list(git(root, parents.length === 2 ? ["show", "--remerge-diff", "--format=", "--no-renames", "--name-only", "-z", commit]
    : ["diff-tree", "--root", "-r", "--no-commit-id", "--no-renames", "--name-only", "-z", commit]).stdout);
}

// Binary files such as images are allowed; secrets are scanned in text only.
function inspect(root, commit, file, entry) {
  if (/[\x00-\x1f\x7f\\]/.test(file)) throw Error("Checkpoint contains an unsafe filename");
  if (PRIVATE_PATH.test(file)) throw Error(`Checkpoint contains a private or generated file: ${file}`);
  const [mode, type, object, bytes] = entry;
  if (mode === "120000" || mode === "160000") throw Error(`Checkpoint cannot introduce links or submodules: ${file}`);
  if (type !== "blob" || !(Number(bytes) <= 5 * 1024 * 1024)) throw Error(`Checkpoint file exceeds 5 MiB: ${file}`);
  const content = git(root, ["cat-file", "blob", object], false, "buffer").stdout;
  if (content.includes(0)) return;
  const text = content.toString("utf8");
  if (SECRET.test(text)) throw Error(`Checkpoint contains a secret-like value (redacted): ${file}`);
  if (/\.json$/i.test(file)) try {JSON.parse(text.replace(/^﻿/, ""));} catch {throw Error(`Invalid JSON in ${commit.slice(0, 7)}: ${file}`);}
}

export function checkpoint(root, branch) {
  if (!/^[a-z0-9][a-z0-9_-]*\/[a-z0-9][a-z0-9/_-]*$/.test(branch ?? "") || /^(main|master|origin|HEAD)\//.test(branch)) throw Error("Branch must be <owner>/<purpose>, never main");
  if (value(root, ["branch", "--show-current"]) !== branch) throw Error("Current branch differs");
  if (value(root, ["status", "--porcelain=v1", "--untracked-files=all"])) throw Error("Commit all changes first");
  for (const name of ["MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-merge", "rebase-apply"]) {
    if (fs.existsSync(path.resolve(root, value(root, ["rev-parse", "--git-path", name])))) throw Error("Git operation in progress");
  }
  if (value(root, ["remote", "get-url", "--push", "--all", "origin"]) !== DESTINATION) throw Error("Unexpected push destination");
  if (git(root, ["config", "--get-regexp", "^url\\..*insteadof$"], true).stdout.trim()) throw Error("Git URL rewrites are forbidden");
  if (git(root, ["config", "--bool", "--get", "remote.origin.mirror"], true).stdout.trim() === "true") throw Error("Mirror pushes are forbidden");
  const upstream = git(root, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{upstream}"], true);
  if (upstream.status === 0 && upstream.stdout.trim() !== `origin/${branch}`) throw Error("Unexpected upstream");
  const description = `dev/pull-requests/${branch}.md`;
  if (!(Number(git(root, ["cat-file", "-s", `HEAD:${description}`], true).stdout) > 1)) throw Error(`Commit a current ${description}`);
  const head = value(root, ["rev-parse", "HEAD"]);
  if (git(root, ["merge-base", "refs/remotes/origin/main", head], true).status !== 0) throw Error("Branch does not start from origin/main");
  const known = git(root, ["rev-parse", "--verify", `refs/remotes/origin/${branch}`], true);
  if (known.status === 0 && git(root, ["merge-base", "--is-ancestor", known.stdout.trim(), head], true).status !== 0) throw Error("Remote branch diverged; no force push");
  const commits = value(root, ["rev-list", head, "--not", "--remotes=origin"]).split(/\r?\n/).filter(Boolean);
  for (const commit of commits) {
    const tree = new Map(list(git(root, ["ls-tree", "-r", "-l", "-z", commit]).stdout)
      .map(line => [line.slice(line.indexOf("\t") + 1), line.slice(0, line.indexOf("\t")).trim().split(/\s+/)]));
    for (const file of commitFiles(root, commit)) if (tree.has(file)) inspect(root, commit, file, tree.get(file));
  }
  return {head, commits: commits.length};
}

function main(args) {
  const check = args.includes("--check"), rest = args.filter(arg => arg !== "--check");
  if (rest.length !== 2 || rest[0] !== "--branch" || args.filter(arg => arg === "--check").length > 1) throw Error("Use node tools/agent-push.mjs --branch <owner>/<purpose> [--check]");
  const root = value(path.dirname(fileURLToPath(import.meta.url)), ["rev-parse", "--show-toplevel"]), branch = rest[1];
  const first = checkpoint(root, branch);
  if (check) return console.log(`READY · ${branch} · ${first.head} · ${first.commits} new commits`);
  git(root, ["fetch", "--quiet", "origin"]);
  if (checkpoint(root, branch).head !== first.head) throw Error("Branch changed before push");
  if (git(root, ["push", "origin", branch], true).status !== 0) throw Error("Push rejected; no force or repair attempted");
  console.log(`PUSHED · origin/${branch} · ${first.head}`);
  console.log(updateOpenPullRequest(root, branch, first.head, DESTINATION.replace(/^https:\/\/github\.com\/|\.git$/g, "")));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {main(process.argv.slice(2));} catch (error) {console.error(error.message); process.exitCode = 1;}
}
