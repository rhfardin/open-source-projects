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
for (const name of found) {
  const response = await fetch(
    "https://api.github.com/repos/rhfardin/" + name,
    {
      signal: AbortSignal.timeout(15000),
      redirect: "error",
      headers: { "User-Agent": "rhfardin-directory" },
    },
  );
  assert(response.ok, name + " returned HTTP " + response.status);
  const repo = await response.json();
  assert.equal(repo.full_name, "rhfardin/" + name);
  assert.equal(repo.private, false);
  console.log("Verified", repo.full_name);
}
