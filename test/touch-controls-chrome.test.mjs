import { test } from "node:test";
import assert from "node:assert/strict";
import { TOUCH_CONTROLS } from "../src/story.js";

test("TOUCH_CONTROLS pins pad glyphs and aria labels", () => {
  assert.equal(TOUCH_CONTROLS.left, "◀");
  assert.equal(TOUCH_CONTROLS.right, "▶");
  assert.equal(TOUCH_CONTROLS.dash, "DASH");
  assert.equal(TOUCH_CONTROLS.jump, "JUMP");
  assert.equal(TOUCH_CONTROLS.leftAria, "Move left");
  assert.equal(TOUCH_CONTROLS.rightAria, "Move right");
  assert.equal(TOUCH_CONTROLS.dashAria, "Dash");
  assert.equal(TOUCH_CONTROLS.jumpAria, "Jump");
});

test("TOUCH_CONTROLS move / action labels stay distinct", () => {
  assert.notEqual(TOUCH_CONTROLS.left, TOUCH_CONTROLS.right);
  assert.notEqual(TOUCH_CONTROLS.dash, TOUCH_CONTROLS.jump);
  assert.notEqual(TOUCH_CONTROLS.leftAria, TOUCH_CONTROLS.rightAria);
  assert.match(TOUCH_CONTROLS.dashAria, /dash/i);
  assert.match(TOUCH_CONTROLS.jumpAria, /jump/i);
});
