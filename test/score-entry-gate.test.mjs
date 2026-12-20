import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldOfferScoreEntry } from "../src/leaderboard.js";

test("shouldOfferScoreEntry blocks Time Attack even when the run is a high score", () => {
  assert.equal(shouldOfferScoreEntry(true, "timeAttack"), false);
  assert.equal(shouldOfferScoreEntry(true, "normal"), true);
  assert.equal(shouldOfferScoreEntry(true, "lockdown"), true);
});

test("shouldOfferScoreEntry stays false when the board would not qualify", () => {
  assert.equal(shouldOfferScoreEntry(false, "normal"), false);
  assert.equal(shouldOfferScoreEntry(0, "lockdown"), false);
});
