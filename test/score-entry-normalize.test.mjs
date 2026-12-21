import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeEntry } from "../src/leaderboard.js";

test("normalizeEntry rejects null, non-objects, and schema failures", () => {
  assert.equal(normalizeEntry(null), null);
  assert.equal(normalizeEntry("nope"), null);
  assert.equal(normalizeEntry({ score: -1, initials: "AAA", outcome: "won", at: "t" }), null);
  assert.equal(normalizeEntry({ score: 10, initials: 12, outcome: "won", at: "t" }), null);
  assert.equal(normalizeEntry({ score: 10, initials: "AAA", outcome: "draw", at: "t" }), null);
  assert.equal(normalizeEntry({ score: 10, initials: "AAA", outcome: "won", at: 1 }), null);
  assert.equal(normalizeEntry({ score: NaN, initials: "AAA", outcome: "won", at: "t" }), null);
});

test("normalizeEntry floors score, normalizes initials, and defaults sector", () => {
  const won = normalizeEntry({
    score: 99.9,
    initials: "ab",
    outcome: "won",
    at: "2026-01-01T00:00:00.000Z",
  });
  assert.equal(won.score, 99);
  assert.equal(won.initials, "ABX", "short initials pad to 3");
  assert.equal(won.sector, 5);
  assert.equal(won.coins, 0);
  assert.equal(won.stomps, 0);
  assert.equal(won.durationSec, 0);
  assert.equal(won.v, 3);

  const dead = normalizeEntry({
    score: 40,
    initials: "D0!",
    outcome: "dead",
    at: "2026-01-01T00:00:00.000Z",
  });
  assert.equal(dead.sector, 1);
});

test("normalizeEntry clamps sector and floors coins/stomps", () => {
  const high = normalizeEntry({
    score: 10,
    initials: "ZZZ",
    outcome: "dead",
    at: "t",
    sector: 200.7,
    coins: 3.9,
    stomps: -2,
    durationSec: -5,
  });
  assert.equal(high.sector, 99);
  assert.equal(high.coins, 3);
  assert.equal(high.stomps, 0);
  assert.equal(high.durationSec, 0);

  const low = normalizeEntry({
    score: 10,
    initials: "ZZZ",
    outcome: "won",
    at: "t",
    sector: 0.2,
    durationSec: 12.5,
  });
  assert.equal(low.sector, 1);
  assert.equal(low.durationSec, 12.5);
});
