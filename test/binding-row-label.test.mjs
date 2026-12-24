import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatBindingListeningLabel,
  formatBindingRowLabel,
} from "../src/input.js";

test("formatBindingRowLabel uppercases the action and shows the code", () => {
  assert.equal(formatBindingRowLabel("jump", "Space"), "JUMP: Space");
  assert.equal(formatBindingRowLabel("dash", "ShiftLeft"), "DASH: ShiftLeft");
  assert.equal(formatBindingRowLabel("left", "ArrowLeft"), "LEFT: ArrowLeft");
});

test("formatBindingRowLabel uses an em dash for a cleared binding", () => {
  assert.equal(formatBindingRowLabel("pause", ""), "PAUSE: —");
  assert.equal(formatBindingRowLabel("pause"), "PAUSE: —");
});

test("formatBindingListeningLabel marks the waiting-for-key state", () => {
  assert.equal(formatBindingListeningLabel("jump"), "JUMP: …");
  assert.equal(formatBindingListeningLabel("dash"), "DASH: …");
});
