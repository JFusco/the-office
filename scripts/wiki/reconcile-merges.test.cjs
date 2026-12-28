"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { parseArgs, reconcilePulls } = require("./reconcile-merges.cjs");

test("manual backfills retain their default and explicit dates", () => {
  const now = new Date("2026-12-28T10:00:00Z");
  assert.equal(parseArgs([], now).since, "2026-09-29");
  assert.equal(parseArgs(["--since", "2026-12-14"], now).since, "2026-12-14");
});

for (const [message, expected] of [
  ["gh: API rate limit exceeded (HTTP 403)", 1],
  ["gh: You have exceeded a secondary rate limit", 1],
  ["gh: Too many requests (HTTP 429)", 1],
  ["gh: Not Found (HTTP 404)", 2],
]) {
  test("batch request count for " + message, () => {
    const calls = [];
    function request(endpoint) {
      if (endpoint.includes("state=closed")) {
        return [1, 2].map(number => ({ number, merged_at: "2026-12-28T01:02:03Z" }));
      }
      calls.push(endpoint);
      throw new Error(message);
    }
    assert.throws(
      () => reconcilePulls({ repository: "example/project", request, since: "2026-12-14", base: "main" }),
      error => error.summary?.errors === expected && error.summary.processed === expected,
    );
    assert.equal(calls.length, expected);
  });
}
