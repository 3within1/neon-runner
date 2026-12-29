import { test } from "node:test";
import assert from "node:assert/strict";
import {
  coerceColorblind,
  coerceForceReduceMotion,
  normalizeBestTimes,
} from "../src/meta.js";

test("coerceColorblind accepts only strict true (junk stays off)", () => {
  assert.equal(coerceColorblind(true), true);
  assert.equal(coerceColorblind(false), false);
  assert.equal(coerceColorblind("true"), false);
  assert.equal(coerceColorblind(1), false);
  assert.equal(coerceColorblind(null), false);
  assert.equal(coerceColorblind(undefined), false);
});

test("coerceForceReduceMotion keeps true/false and maps junk to null", () => {
  assert.equal(coerceForceReduceMotion(true), true);
  assert.equal(coerceForceReduceMotion(false), false);
  assert.equal(coerceForceReduceMotion(null), null);
  assert.equal(coerceForceReduceMotion(undefined), null);
  assert.equal(coerceForceReduceMotion("true"), null);
  assert.equal(coerceForceReduceMotion(0), null);
  assert.equal(coerceForceReduceMotion(1), null);
});

test("normalizeBestTimes drops non-arrays and clamps junk entries to 0", () => {
  assert.deepEqual(normalizeBestTimes(null), []);
  assert.deepEqual(normalizeBestTimes("nope"), []);
  assert.deepEqual(normalizeBestTimes([12.5, -1, "3", NaN, "x", 0]), [
    12.5,
    0,
    3,
    0,
    0,
    0,
  ]);
});
