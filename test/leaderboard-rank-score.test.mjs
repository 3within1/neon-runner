import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatLeaderboardRank,
  formatLeaderboardScore,
} from "../src/leaderboard.js";

test("formatLeaderboardRank pads 1-based ranks to two digits", () => {
  assert.equal(formatLeaderboardRank(0), "01");
  assert.equal(formatLeaderboardRank(8), "09");
  assert.equal(formatLeaderboardRank(9), "10");
});

test("formatLeaderboardScore pads DATA to four digits", () => {
  assert.equal(formatLeaderboardScore(0), "0000");
  assert.equal(formatLeaderboardScore(42), "0042");
  assert.equal(formatLeaderboardScore(1234), "1234");
  assert.equal(formatLeaderboardScore(10000), "10000");
});
