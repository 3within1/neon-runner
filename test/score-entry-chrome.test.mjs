import { test } from "node:test";
import assert from "node:assert/strict";
import { LEADERBOARD_PANEL, SCORE_ENTRY } from "../src/story.js";

test("SCORE_ENTRY pins tag / save / initials aria chrome", () => {
  assert.equal(SCORE_ENTRY.tag, "TAG");
  assert.equal(SCORE_ENTRY.save, "SAVE RUN");
  assert.equal(
    SCORE_ENTRY.initialsAria,
    "Enter three-character initials for the leaderboard"
  );
  assert.match(SCORE_ENTRY.initialsAria, /three-character/i);
});

test("SCORE_ENTRY stays distinct from TOP RUNS board chrome", () => {
  assert.notEqual(SCORE_ENTRY.tag, LEADERBOARD_PANEL.title);
  assert.notEqual(SCORE_ENTRY.save, LEADERBOARD_PANEL.clear);
  assert.notEqual(SCORE_ENTRY.save, SCORE_ENTRY.tag);
});
