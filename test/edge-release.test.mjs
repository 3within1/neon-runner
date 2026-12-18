import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveEdgeRelease } from "../src/input.js";

test("resolveEdgeRelease fires only when the last source lets go", () => {
  assert.equal(resolveEdgeRelease(true, false), true);
  assert.equal(resolveEdgeRelease(true, true), false, "still held via another source");
  assert.equal(resolveEdgeRelease(false, false), false);
  assert.equal(resolveEdgeRelease(false, true), false);
});

test("resolveEdgeRelease coerces truthy holds without inventing a release", () => {
  assert.equal(resolveEdgeRelease(1, 0), true);
  assert.equal(resolveEdgeRelease(0, 0), false);
});
