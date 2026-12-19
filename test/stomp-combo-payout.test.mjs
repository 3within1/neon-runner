import { test } from "node:test";
import assert from "node:assert/strict";
import { COMBO_BONUS_DATA, COMBO_BONUS_EVERY } from "../src/constants.js";
import { resolveStompComboPayout } from "../src/state.js";

test("resolveStompComboPayout starts a fresh chain when the window is cold", () => {
  const cold = resolveStompComboPayout(0, 0);
  assert.equal(cold.nextCombo, 1);
  assert.equal(cold.bonus, 0);
  assert.equal(cold.shouldAnnounce, false);
  assert.equal(cold.announceText, null);

  const stale = resolveStompComboPayout(4, 0);
  assert.equal(stale.nextCombo, 1);
  assert.equal(stale.shouldAnnounce, false);
});

test("resolveStompComboPayout announces only on milestone stomps", () => {
  const mid = resolveStompComboPayout(1, 1);
  assert.equal(mid.nextCombo, 2);
  assert.equal(mid.bonus, 0);
  assert.equal(mid.shouldAnnounce, false);

  const milestone = resolveStompComboPayout(COMBO_BONUS_EVERY - 1, 1);
  assert.equal(milestone.nextCombo, COMBO_BONUS_EVERY);
  assert.equal(milestone.bonus, COMBO_BONUS_DATA);
  assert.equal(milestone.shouldAnnounce, true);
  assert.equal(milestone.announceText, `COMBO x${COMBO_BONUS_EVERY}`);
});
