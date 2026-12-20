import { test } from "node:test";
import assert from "node:assert/strict";
import {
  leaderboardOutcomeGlyph,
  leaderboardOutcomeTitle,
} from "../src/leaderboard.js";

test("leaderboardOutcomeGlyph marks clears and crashes", () => {
  assert.equal(leaderboardOutcomeGlyph("won"), "W");
  assert.equal(leaderboardOutcomeGlyph("dead"), "X");
  assert.equal(leaderboardOutcomeGlyph("other"), "X");
});

test("leaderboardOutcomeTitle includes optional sector bit", () => {
  assert.equal(leaderboardOutcomeTitle("won", 7), "Full clear · S7");
  assert.equal(leaderboardOutcomeTitle("dead", 2), "System crash · S2");
  assert.equal(leaderboardOutcomeTitle("won", 0), "Full clear");
  assert.equal(leaderboardOutcomeTitle("dead"), "System crash");
});
