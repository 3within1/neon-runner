import { test } from "node:test";
import assert from "node:assert/strict";
import { formatHudComboText, HUD_LABELS, TITLE_STORY } from "../src/story.js";

test("HUD_LABELS pins brand and in-run stat prefixes", () => {
  assert.equal(HUD_LABELS.brand, "NEON RUNNER");
  assert.equal(HUD_LABELS.stage, "STAGE");
  assert.equal(HUD_LABELS.time, "TIME");
  assert.equal(HUD_LABELS.data, "DATA");
  assert.equal(HUD_LABELS.packs, "PACKS");
  assert.equal(HUD_LABELS.kills, "KILLS");
  assert.equal(HUD_LABELS.lives, "LIVES");
  assert.equal(HUD_LABELS.combo, "COMBO");
});

test("HUD_LABELS brand stays aligned with TITLE_STORY", () => {
  assert.equal(HUD_LABELS.brand, TITLE_STORY.title);
});

test("formatHudComboText prefixes the streak multiplier", () => {
  assert.equal(formatHudComboText(2), "x2");
  assert.equal(formatHudComboText(9), "x9");
  assert.equal(formatHudComboText(1), "x1");
});
