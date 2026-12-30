import { test } from "node:test";
import assert from "node:assert/strict";
import { coerceHasCleared, coerceLockdownCleared } from "../src/meta.js";

test("coerceHasCleared accepts only strict true (junk stays locked)", () => {
  assert.equal(coerceHasCleared(true), true);
  assert.equal(coerceHasCleared(false), false);
  assert.equal(coerceHasCleared("true"), false);
  assert.equal(coerceHasCleared(1), false);
  assert.equal(coerceHasCleared("1"), false);
  assert.equal(coerceHasCleared(null), false);
  assert.equal(coerceHasCleared(undefined), false);
  assert.equal(coerceHasCleared({}), false);
});

test("coerceLockdownCleared accepts only strict true (junk stays locked)", () => {
  assert.equal(coerceLockdownCleared(true), true);
  assert.equal(coerceLockdownCleared(false), false);
  assert.equal(coerceLockdownCleared("true"), false);
  assert.equal(coerceLockdownCleared(1), false);
  assert.equal(coerceLockdownCleared(null), false);
  assert.equal(coerceLockdownCleared(undefined), false);
});
