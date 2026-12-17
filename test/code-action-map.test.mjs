import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCodeActionMap } from "../src/input.js";
import { DEFAULT_BINDINGS } from "../src/meta.js";

test("buildCodeActionMap maps primary bindings and fills secondary defaults", () => {
  const map = buildCodeActionMap(DEFAULT_BINDINGS);
  assert.equal(map[DEFAULT_BINDINGS.left], "left");
  assert.equal(map[DEFAULT_BINDINGS.right], "right");
  assert.equal(map[DEFAULT_BINDINGS.jump], "jump");
  assert.equal(map[DEFAULT_BINDINGS.dash], "dash");
  assert.equal(map.KeyA, "left", "WASD left remains available");
  assert.equal(map.KeyD, "right");
  assert.equal(map.KeyW, "jump");
  assert.equal(map.ArrowLeft, "left");
  assert.equal(map.ArrowRight, "right");
  assert.equal(map.ArrowUp, "jump");
  assert.equal(map.KeyK, "dash");
  assert.equal(map.ShiftRight, "dash");
});

test("buildCodeActionMap skips cleared codes so secondaries still bind", () => {
  const map = buildCodeActionMap({
    ...DEFAULT_BINDINGS,
    jump: "",
    dash: "Space",
  });
  assert.equal(map.Space, "dash");
  assert.equal(map[""], undefined, "empty rebind codes are not reverse-mapped");
  assert.equal(map.KeyW, "jump", "secondary jump survives a cleared primary");
  assert.equal(map.ArrowUp, "jump");
});

test("buildCodeActionMap does not override an explicit secondary collision", () => {
  const map = buildCodeActionMap({
    ...DEFAULT_BINDINGS,
    left: "KeyA",
  });
  assert.equal(map.KeyA, "left");
  assert.equal(map.ArrowLeft, "left", "arrow secondary still fills when free");
});
