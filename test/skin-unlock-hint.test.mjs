import { test } from "node:test";
import assert from "node:assert/strict";
import { formatSkinUnlockHint } from "../src/meta.js";

test("formatSkinUnlockHint maps each unlockable skin to its gate copy", () => {
  assert.equal(formatSkinUnlockHint("signal"), "Unlock at 500 DATA");
  assert.equal(formatSkinUnlockHint("ember"), "Unlock by clearing the grid");
  assert.equal(formatSkinUnlockHint("lockdown"), "Unlock by clearing LOCKDOWN");
});

test("formatSkinUnlockHint falls back to Locked for unknown / default skins", () => {
  assert.equal(formatSkinUnlockHint("default"), "Locked");
  assert.equal(formatSkinUnlockHint("mystery"), "Locked");
  assert.equal(formatSkinUnlockHint(""), "Locked");
});
