import { test } from "node:test";
import assert from "node:assert/strict";
import { SETTINGS_PANEL } from "../src/story.js";

test("SETTINGS_PANEL pins a11y toggle labels and section chrome", () => {
  assert.equal(SETTINGS_PANEL.title, "SETTINGS");
  assert.equal(SETTINGS_PANEL.colorblind, "Colorblind outlines");
  assert.equal(SETTINGS_PANEL.reduceMotion, "Reduce motion");
  assert.equal(SETTINGS_PANEL.skins, "RUNNER SKIN");
  assert.equal(SETTINGS_PANEL.controls, "CONTROLS (click to rebind)");
  assert.equal(SETTINGS_PANEL.done, "DONE");
});

test("SETTINGS_PANEL a11y labels stay distinct from DONE / skins headers", () => {
  assert.notEqual(SETTINGS_PANEL.colorblind, SETTINGS_PANEL.reduceMotion);
  assert.notEqual(SETTINGS_PANEL.done, SETTINGS_PANEL.title);
  assert.notEqual(SETTINGS_PANEL.skins, SETTINGS_PANEL.controls);
  assert.match(SETTINGS_PANEL.controls, /rebind/i);
});
