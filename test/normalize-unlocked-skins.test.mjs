import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeUnlockedSkins } from "../src/meta.js";

test("normalizeUnlockedSkins always keeps default first and unique", () => {
  assert.deepEqual(normalizeUnlockedSkins(undefined), ["default"]);
  assert.deepEqual(normalizeUnlockedSkins("ember"), ["default"]);
  assert.deepEqual(normalizeUnlockedSkins(["ember", "default", "signal"]), [
    "default",
    "ember",
    "signal",
  ]);
  assert.deepEqual(normalizeUnlockedSkins(["default"]), ["default"]);
});
