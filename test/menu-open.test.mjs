import { test } from "node:test";
import assert from "node:assert/strict";
import { isOverlayMenuOpen } from "../src/state.js";

const OPEN = ["title", "cleared", "dead", "won", "paused", "settings"];
const CLOSED = ["playing", "replaying"];

test("isOverlayMenuOpen is true for overlay menu states", () => {
  for (const s of OPEN) {
    assert.equal(isOverlayMenuOpen(s), true, s);
  }
});

test("isOverlayMenuOpen is false during active play", () => {
  for (const s of CLOSED) {
    assert.equal(isOverlayMenuOpen(s), false, s);
  }
});