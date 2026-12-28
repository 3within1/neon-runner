import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveColorblindSave } from "../src/meta.js";

test("resolveColorblindSave persists a plain boolean (unlike force-reduce-motion null)", () => {
  assert.equal(resolveColorblindSave(true), true);
  assert.equal(resolveColorblindSave(false), false);
  assert.notEqual(resolveColorblindSave(false), null);
});

test("resolveColorblindSave coerces truthy / falsy checkbox-like values", () => {
  assert.equal(resolveColorblindSave(1), true);
  assert.equal(resolveColorblindSave(0), false);
  assert.equal(resolveColorblindSave(""), false);
});
