import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveReduceMotion } from "../src/state.js";

test("resolveReduceMotion: force true/false overrides OS preference", () => {
  assert.equal(resolveReduceMotion(true, false), true);
  assert.equal(resolveReduceMotion(true, true), true);
  assert.equal(resolveReduceMotion(false, true), false);
  assert.equal(resolveReduceMotion(false, false), false);
});

test("resolveReduceMotion: null/undefined follow prefers-reduced-motion", () => {
  assert.equal(resolveReduceMotion(null, true), true);
  assert.equal(resolveReduceMotion(null, false), false);
  assert.equal(resolveReduceMotion(undefined, true), true);
  assert.equal(resolveReduceMotion(undefined, false), false);
});
