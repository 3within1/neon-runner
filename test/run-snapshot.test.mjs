import { test } from "node:test";
import assert from "node:assert/strict";
import { buildRunSnapshot } from "../src/leaderboard.js";

test("buildRunSnapshot maps 0-based sector index to 1-based board sector", () => {
  const snap = buildRunSnapshot({
    score: 420,
    coins: 3,
    stomps: 5,
    sectorIndex: 2,
    durationSec: 41.5,
    outcome: "won",
    deaths: 1,
    maxCombo: 4,
    mode: "normal",
  });
  assert.deepEqual(snap, {
    score: 420,
    coins: 3,
    stomps: 5,
    sector: 3,
    durationSec: 41.5,
    outcome: "won",
    deaths: 1,
    maxCombo: 4,
    mode: "normal",
  });
});
