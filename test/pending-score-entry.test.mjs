import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildScoreSubmitPayload,
  formatLeaderboardOutcomeTooltip,
} from "../src/leaderboard.js";

test("buildScoreSubmitPayload returns null when nothing is pending", () => {
  assert.equal(buildScoreSubmitPayload(null, "AAA"), null);
});

test("buildScoreSubmitPayload copies pending fields with supplied initials", () => {
  const payload = buildScoreSubmitPayload(
    {
      score: 420,
      outcome: "won",
      sector: 7,
      coins: 12,
      stomps: 8,
      durationSec: 91.2,
    },
    "HX"
  );
  assert.deepEqual(payload, {
    score: 420,
    initials: "HX",
    outcome: "won",
    sector: 7,
    coins: 12,
    stomps: 8,
    durationSec: 91.2,
  });
});

test("formatLeaderboardOutcomeTooltip distinguishes clear vs crash and optional sector", () => {
  assert.equal(formatLeaderboardOutcomeTooltip("won", 3), "Full clear · S3");
  assert.equal(formatLeaderboardOutcomeTooltip("dead", 1), "System crash · S1");
  assert.equal(formatLeaderboardOutcomeTooltip("won", 0), "Full clear");
  assert.equal(formatLeaderboardOutcomeTooltip("dead", null), "System crash");
});
