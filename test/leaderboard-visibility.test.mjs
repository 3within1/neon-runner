import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldShowRunLeaderboard } from "../src/state.js";

test("shouldShowRunLeaderboard shows TOP RUNS on title and end screens only", () => {
  assert.equal(shouldShowRunLeaderboard("title", false), true);
  assert.equal(shouldShowRunLeaderboard("dead", false), true);
  assert.equal(shouldShowRunLeaderboard("won", false), true);
  assert.equal(shouldShowRunLeaderboard("paused", false), false);
  assert.equal(shouldShowRunLeaderboard("settings", false), false);
  assert.equal(shouldShowRunLeaderboard("playing", false), false);
  assert.equal(shouldShowRunLeaderboard("cleared", false), false);
});

test("shouldShowRunLeaderboard hides the board during practice", () => {
  assert.equal(shouldShowRunLeaderboard("title", true), false);
  assert.equal(shouldShowRunLeaderboard("dead", true), false);
  assert.equal(shouldShowRunLeaderboard("won", true), false);
});
