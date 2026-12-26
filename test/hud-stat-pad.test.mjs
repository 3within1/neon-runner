import { test } from "node:test";
import assert from "node:assert/strict";
import { padHudStat } from "../src/state.js";

test("padHudStat zero-pads score (4) and counter (2) widths", () => {
  assert.equal(padHudStat(42, 4), "0042");
  assert.equal(padHudStat(7, 2), "07");
  assert.equal(padHudStat(0, 2), "00");
  assert.equal(padHudStat(12345, 4), "12345");
});

test("padHudStat floors and clamps non-finite / negative values to 0", () => {
  assert.equal(padHudStat(3.9, 2), "03");
  assert.equal(padHudStat(-5, 2), "00");
  assert.equal(padHudStat(NaN, 4), "0000");
  assert.equal(padHudStat(Infinity, 2), "00");
});
