import { test } from "node:test";
import assert from "node:assert/strict";
import { isOverlayConfirmKey } from "../src/input.js";

test("isOverlayConfirmKey accepts Enter and Space only", () => {
  assert.equal(isOverlayConfirmKey("Enter"), true);
  assert.equal(isOverlayConfirmKey("Space"), true);
  assert.equal(isOverlayConfirmKey("Escape"), false);
  assert.equal(isOverlayConfirmKey("KeyP"), false);
  assert.equal(isOverlayConfirmKey("NumpadEnter"), false);
});
