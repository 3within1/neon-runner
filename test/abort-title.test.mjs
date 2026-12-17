import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveAbortToTitleReset } from "../src/state.js";

test("resolveAbortToTitleReset clears practice and reboots a normal title run", () => {
  const reset = resolveAbortToTitleReset();
  assert.equal(reset.practiceMode, false);
  assert.equal(reset.pendingPractice, false);
  assert.deepEqual(reset.runOpts, { mode: "normal", sector: 0, practice: false });
  assert.equal(reset.nextState, "title");
});

test("resolveAbortToTitleReset is stable across calls (no sticky practice)", () => {
  const a = resolveAbortToTitleReset();
  const b = resolveAbortToTitleReset();
  assert.deepEqual(a, b);
  assert.equal(a.runOpts.practice, false);
  assert.equal(a.runOpts.mode, "normal");
  assert.equal(a.runOpts.sector, 0);
});
