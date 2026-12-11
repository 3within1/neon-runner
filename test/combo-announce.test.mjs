import { test } from "node:test";
import assert from "node:assert/strict";
import { comboAnnounceLine, comboBonusForStomp } from "../src/state.js";

test("comboAnnounceLine matches the in-run HUD copy", () => {
  assert.equal(comboAnnounceLine(3), "COMBO x3");
  assert.equal(comboAnnounceLine(6), "COMBO x6");
  assert.equal(comboAnnounceLine(1), "COMBO x1");
});

test("combo announce is only meaningful when a bonus stomp lands", () => {
  assert.equal(comboBonusForStomp(3), 5);
  assert.equal(comboAnnounceLine(3), "COMBO x3");
  assert.equal(comboBonusForStomp(2), 0);
});
