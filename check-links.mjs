import { execFileSync } from "node:child_process";
import { readFile, access } from "node:fs/promises";
import assert from "node:assert/strict";

const readme = await readFile(new URL("./README.md", import.meta.url), "utf8");
const expected = new Set([
  "freesender",
  "mailsandbox",
  "deploycheck",
  "agentaudit",
  "envguard",
  "openfeedback",
  "cascade-rehearsal",
  "worker-clockplan",
  "dsn-fixtures",
  "optout-diff",
  "oneclick-drift",
  "TT",
]);
const found = new Set();
for (const [, href] of readme.matchAll(/\]\(([^)]+)\)/g)) {
  if (href.startsWith("./")) {
    await access(new URL(href, import.meta.url));
    continue;
  }
  const url = new URL(href);
  if (url.hostname !== "github.com") continue;
  const [, owner, project] = url.pathname.split("/");
  assert.equal(owner, "rhfardin", "Unexpected repository owner");
  assert(expected.has(project), "Unknown project " + project);
  found.add(project);
}
assert.deepEqual(found, expected);
// Read only the public inventory. Fetch up to 100 projects per request.
const projects = new Map();
for (let page = 1; projects.size < found.size; page++) {
  const path = "/users/rhfardin/repos?type=owner&per_page=100&page=" + page;
  let repos;
  if (process.argv.includes("--gh")) {
    repos = JSON.parse(execFileSync("gh", ["api", path], {
      encoding: "utf8",
      timeout: 20000,
      maxBuffer: 4 * 1024 * 1024,
    }));
  } else {
    const response = await fetch("https://api.github.com" + path, {
      signal: AbortSignal.timeout(15000),
      redirect: "error",
      headers: { "User-Agent": "rhfardin-directory" },
    });
    assert(response.ok, "GitHub returned HTTP " + response.status +
      ". If rate limited, try node check-links.mjs --gh with GitHub CLI.");
    repos = await response.json();
  }
  for (const repo of repos) {
    if (found.has(repo.name)) projects.set(repo.name, repo);
  }
  if (repos.length < 100) break;
}
for (const name of found) {
  const repo = projects.get(name);
  assert(repo, "Missing public project " + name);
  assert.equal(repo.full_name, "rhfardin/" + name);
  assert.equal(repo.private, false);
  console.log("Verified", repo.full_name);
}
