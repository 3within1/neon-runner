import { test } from "node:test";
import assert from "node:assert/strict";
import {
  emptyLeaderboardLabel,
  shouldShowClearScoresControl,
} from "../src/leaderboard.js";

test("emptyLeaderboardLabel is the TOP RUNS empty-state copy", () => {
  assert.equal(emptyLeaderboardLabel(), "NO RUNS LOGGED");
});

test("shouldShowClearScoresControl hides clear when the board is empty", () => {
  assert.equal(shouldShowClearScoresControl(0), false);
  assert.equal(shouldShowClearScoresControl(-1), false);
  assert.equal(shouldShowClearScoresControl(1), true);
  assert.equal(shouldShowClearScoresControl(10), true);
});
