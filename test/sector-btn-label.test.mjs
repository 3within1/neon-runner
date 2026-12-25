import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatSectorButtonAriaLabel,
  formatSectorButtonTitle,
} from "../src/meta.js";

test("formatSectorButtonTitle covers locked vs start tooltips", () => {
  assert.equal(
    formatSectorButtonTitle(2084, "GRID SPRINT", true),
    "Sector 2084: GRID SPRINT (locked)"
  );
  assert.equal(
    formatSectorButtonTitle(2084, "GRID SPRINT", false),
    "Start from sector 2084: GRID SPRINT"
  );
});

test("formatSectorButtonAriaLabel uses 1-based index for a11y", () => {
  assert.equal(
    formatSectorButtonAriaLabel(1, "GRID SPRINT", true),
    "Sector 1 locked: GRID SPRINT"
  );
  assert.equal(
    formatSectorButtonAriaLabel(3, "NEEDLE PATH", false),
    "Start sector 3: NEEDLE PATH"
  );
});
