import { test } from "node:test";
import assert from "node:assert/strict";
import { coerceBestClearTime } from "../src/meta.js";

test("coerceBestClearTime keeps only positive finite times", () => {
  assert.equal(coerceBestClearTime(12.5), 12.5);
  assert.equal(coerceBestClearTime("90"), 90);
  assert.equal(coerceBestClearTime(0), 0);
  assert.equal(coerceBestClearTime(-4), 0);
  assert.equal(coerceBestClearTime(NaN), 0);
  assert.equal(coerceBestClearTime("nope"), 0);
  assert.equal(coerceBestClearTime(undefined), 0);
});
