import { test } from "node:test";
import assert from "node:assert/strict";
import { LEADERBOARD_PANEL, SCORE_ENTRY } from "../src/story.js";

test("LEADERBOARD_PANEL pins TOP RUNS title and CLEAR BOARD control", () => {
  assert.equal(LEADERBOARD_PANEL.title, "TOP RUNS");
  assert.equal(LEADERBOARD_PANEL.clear, "CLEAR BOARD");
});

test("LEADERBOARD_PANEL wipe label stays distinct from save / empty-state copy", () => {
  assert.notEqual(LEADERBOARD_PANEL.clear, SCORE_ENTRY.save);
  assert.notEqual(LEADERBOARD_PANEL.title, "NO RUNS LOGGED");
  assert.match(LEADERBOARD_PANEL.clear, /CLEAR/i);
  assert.match(LEADERBOARD_PANEL.title, /TOP RUNS/);
});
