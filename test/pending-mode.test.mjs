import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePendingMode } from "../src/state.js";

test("normalizePendingMode coerces practice and keeps mode/sector", () => {
  assert.deepEqual(normalizePendingMode("lockdown", 3, 1), {
    mode: "lockdown",
    sector: 3,
    practice: true,
  });
  assert.deepEqual(normalizePendingMode("timeAttack", 0, false), {
    mode: "timeAttack",
    sector: 0,
    practice: false,
  });
  assert.deepEqual(normalizePendingMode("normal"), {
    mode: "normal",
    sector: 0,
    practice: false,
  });
});

test("normalizePendingMode leaves unknown mode strings untouched", () => {
  assert.deepEqual(normalizePendingMode("custom-mode", 2, "yes"), {
    mode: "custom-mode",
    sector: 2,
    practice: true,
  });
  assert.equal(normalizePendingMode("normal", 1, null).practice, false);
  assert.equal(normalizePendingMode("normal", 1, 0).practice, false);
});
