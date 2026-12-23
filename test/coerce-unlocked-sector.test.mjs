import { test } from "node:test";
import assert from "node:assert/strict";
import { coerceUnlockedSector } from "../src/meta.js";

test("coerceUnlockedSector floors junk indexes and honors legacy hasCleared", () => {
  assert.equal(coerceUnlockedSector({ unlockedSector: -3.7 }), 0);
  assert.equal(coerceUnlockedSector({ unlockedSector: 2.9 }), 2);
  assert.equal(coerceUnlockedSector({ unlockedSector: "4" }), 4);
  assert.equal(coerceUnlockedSector({ hasCleared: true }), 99);
  assert.equal(coerceUnlockedSector({}), 0);
  assert.equal(coerceUnlockedSector({ unlockedSector: "nope", hasCleared: true }), 99);
});
