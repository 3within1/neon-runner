import { test } from "node:test";
import assert from "node:assert/strict";
import { formatHudDataAriaLabel } from "../src/state.js";

test("formatHudDataAriaLabel mirrors the DATA / packs / kills cluster", () => {
  assert.equal(
    formatHudDataAriaLabel(120, 3, 5),
    "DATA 120, 3 packs, 5 kills"
  );
  assert.equal(
    formatHudDataAriaLabel(0, 0, 0),
    "DATA 0, 0 packs, 0 kills"
  );
});
