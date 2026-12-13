import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveFacingFromInput } from "../src/physics.js";

test("resolveFacingFromInput follows held direction", () => {
  assert.equal(resolveFacingFromInput(true, false, 1), -1);
  assert.equal(resolveFacingFromInput(false, true, -1), 1);
});

test("resolveFacingFromInput keeps prior facing when idle", () => {
  assert.equal(resolveFacingFromInput(false, false, 1), 1);
  assert.equal(resolveFacingFromInput(false, false, -1), -1);
});

test("resolveFacingFromInput lets left win when both directions are held", () => {
  assert.equal(
    resolveFacingFromInput(true, true, 1),
    -1,
    "both-held matches run facing (left wins), unlike exclusive dash aim"
  );
});
