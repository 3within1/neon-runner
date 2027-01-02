import { test } from "node:test";
import assert from "node:assert/strict";
import { GAMEPLAY_CANVAS, OVERLAY_CONTROLS } from "../src/story.js";

test("OVERLAY_CONTROLS keeps move / jump / dash / pause / mute help", () => {
  assert.match(OVERLAY_CONTROLS.line1, /A D move/);
  assert.match(OVERLAY_CONTROLS.line1, /jump/i);
  assert.match(OVERLAY_CONTROLS.line1, /dash/i);
  assert.match(OVERLAY_CONTROLS.line1, /Esc pause/);
  assert.match(OVERLAY_CONTROLS.line1, /M mute/);
  assert.match(OVERLAY_CONTROLS.line1, /\u00A0·\u00A0/);
});

test("OVERLAY_CONTROLS second line teaches unlocks and pack / stomp scoring", () => {
  assert.match(OVERLAY_CONTROLS.line2, /Needle Path/);
  assert.match(OVERLAY_CONTROLS.line2, /Blackout/);
  assert.match(OVERLAY_CONTROLS.line2, /Packs \+10/);
  assert.match(OVERLAY_CONTROLS.line2, /Stomp \+20/);
});

test("GAMEPLAY_CANVAS aria keeps keyboard + pause guidance", () => {
  assert.match(GAMEPLAY_CANVAS.ariaLabel, /arrow keys or WASD/i);
  assert.match(GAMEPLAY_CANVAS.ariaLabel, /Shift to dash/i);
  assert.match(GAMEPLAY_CANVAS.ariaLabel, /Escape to pause/i);
});
