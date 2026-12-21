import { test } from "node:test";
import assert from "node:assert/strict";
import { isRexPracticeUnlocked } from "../src/meta.js";

test("isRexPracticeUnlocked requires finale sector reach or a full clear", () => {
  const levels = 7;
  assert.equal(isRexPracticeUnlocked(0, levels, false), false);
  assert.equal(isRexPracticeUnlocked(5, levels, false), false);
  assert.equal(isRexPracticeUnlocked(6, levels, false), true);
  assert.equal(isRexPracticeUnlocked(0, levels, true), true);
  assert.equal(isRexPracticeUnlocked(99, levels, false), true);
});

test("isRexPracticeUnlocked coerces hasCleared truthiness", () => {
  assert.equal(isRexPracticeUnlocked(0, 7, 0), false);
  assert.equal(isRexPracticeUnlocked(0, 7, 1), true);
});
