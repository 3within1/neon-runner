import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveRunModeLabel } from "../src/state.js";

test("resolveRunModeLabel maps known modes and defaults to Run", () => {
  assert.equal(resolveRunModeLabel("lockdown"), "Lockdown");
  assert.equal(resolveRunModeLabel("timeAttack"), "Time trial");
  assert.equal(resolveRunModeLabel("normal"), "Run");
  assert.equal(resolveRunModeLabel("anything"), "Run");
  assert.equal(resolveRunModeLabel(""), "Run");
});
