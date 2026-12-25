import { test } from "node:test";
import assert from "node:assert/strict";
import { filterLiveInitials, normalizeInitials } from "../src/leaderboard.js";

test("filterLiveInitials uppercases, strips junk, and caps at 3", () => {
  assert.equal(filterLiveInitials("ab"), "AB");
  assert.equal(filterLiveInitials("a!b@c#d"), "ABC");
  assert.equal(filterLiveInitials("neo-1"), "NEO");
  assert.equal(filterLiveInitials("zzz9"), "ZZZ");
});

test("filterLiveInitials keeps empty mid-edit (no pad / no default)", () => {
  assert.equal(filterLiveInitials(""), "");
  assert.equal(filterLiveInitials("!!!"), "");
  assert.equal(filterLiveInitials(null), "");
  assert.equal(filterLiveInitials(undefined), "");
});

test("normalizeInitials still pads and defaults; live filter does not", () => {
  assert.equal(normalizeInitials("A"), "AXX");
  assert.equal(normalizeInitials(""), "RUN");
  assert.equal(filterLiveInitials("A"), "A");
  assert.equal(filterLiveInitials(""), "");
});
