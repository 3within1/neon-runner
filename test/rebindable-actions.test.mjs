import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_BINDINGS,
  REBINDABLE_ACTIONS,
  isRebindableAction,
} from "../src/meta.js";

test("REBINDABLE_ACTIONS lists the five SETTINGS click-to-rebind rows in order", () => {
  assert.deepEqual([...REBINDABLE_ACTIONS], [
    "left",
    "right",
    "jump",
    "dash",
    "pause",
  ]);
});

test("REBINDABLE_ACTIONS excludes mute (dedicated hotkey / mute buttons)", () => {
  assert.equal(isRebindableAction("mute"), false);
  assert.ok("mute" in DEFAULT_BINDINGS, "mute remains in the catalog");
  assert.ok(!REBINDABLE_ACTIONS.includes("mute"));
});

test("every rebindable action is a DEFAULT_BINDINGS catalog key", () => {
  for (const action of REBINDABLE_ACTIONS) {
    assert.equal(isRebindableAction(action), true);
    assert.equal(typeof DEFAULT_BINDINGS[action], "string");
  }
  assert.equal(isRebindableAction("ghost"), false);
  assert.equal(isRebindableAction(""), false);
});
