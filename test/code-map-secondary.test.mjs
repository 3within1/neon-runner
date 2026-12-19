import { test } from "node:test";
import assert from "node:assert/strict";
import { applySecondaryBindingDefaults } from "../src/input.js";

test("applySecondaryBindingDefaults fills WASD / arrows / secondary dash when free", () => {
  const map = applySecondaryBindingDefaults({});
  assert.equal(map.KeyA, "left");
  assert.equal(map.KeyD, "right");
  assert.equal(map.KeyW, "jump");
  assert.equal(map.ArrowUp, "jump");
  assert.equal(map.ArrowLeft, "left");
  assert.equal(map.ArrowRight, "right");
  assert.equal(map.ShiftRight, "dash");
  assert.equal(map.KeyK, "dash");
});

test("applySecondaryBindingDefaults does not overwrite remapped codes", () => {
  const map = applySecondaryBindingDefaults({
    KeyA: "dash",
    ArrowLeft: "jump",
    KeyK: "left",
  });
  assert.equal(map.KeyA, "dash");
  assert.equal(map.ArrowLeft, "jump");
  assert.equal(map.KeyK, "left");
  assert.equal(map.KeyD, "right");
  assert.equal(map.ShiftRight, "dash");
});
