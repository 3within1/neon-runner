import { test } from "node:test";
import assert from "node:assert/strict";
import { formatScoreRankNote } from "../src/leaderboard.js";

test("formatScoreRankNote covers new-best, ranked, and unplaced paths", () => {
  assert.equal(
    formatScoreRankNote("Core jacked.", 1, true),
    "Core jacked. NEW BEST — RANK #1."
  );
  assert.equal(
    formatScoreRankNote("Core jacked.", 4, false),
    "Core jacked. RANK #4."
  );
  assert.equal(
    formatScoreRankNote("Core jacked.", null),
    "Core jacked. Run logged, but it did not place on TOP RUNS."
  );
  assert.equal(
    formatScoreRankNote("Core jacked.", undefined, true),
    "Core jacked. Run logged, but it did not place on TOP RUNS."
  );
});
