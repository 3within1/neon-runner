import { test } from "node:test";
import assert from "node:assert/strict";
import { mergePhysicalActions } from "../src/input.js";

const map = {
  KeyA: "left",
  KeyD: "right",
  KeyW: "jump",
  KeyK: "dash",
};

test("mergePhysicalActions starts from touch flags alone", () => {
  assert.deepEqual(mergePhysicalActions(map, [], { left: true, jump: true }), {
    left: true,
    right: false,
    jump: true,
    dash: false,
  });
});

test("mergePhysicalActions ORs held keyboard codes onto touch", () => {
  const touch = { right: true };
  assert.deepEqual(mergePhysicalActions(map, ["KeyA", "KeyK"], touch), {
    left: true,
    right: true,
    jump: false,
    dash: true,
  });
});

test("mergePhysicalActions ignores unmapped held codes", () => {
  assert.deepEqual(mergePhysicalActions(map, ["KeyQ", "Escape"], {}), {
    left: false,
    right: false,
    jump: false,
    dash: false,
  });
});
