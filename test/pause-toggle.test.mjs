import { test } from "node:test";
import assert from "node:assert/strict";
import { resolvePauseToggleKind } from "../src/state.js";

test("resolvePauseToggleKind routes Esc between pause and resume only", () => {
  assert.equal(resolvePauseToggleKind("playing"), "pause");
  assert.equal(resolvePauseToggleKind("paused"), "resume");
  assert.equal(resolvePauseToggleKind("title"), null);
  assert.equal(resolvePauseToggleKind("cleared"), null);
  assert.equal(resolvePauseToggleKind("dead"), null);
  assert.equal(resolvePauseToggleKind("won"), null);
  assert.equal(resolvePauseToggleKind("settings"), null);
  assert.equal(resolvePauseToggleKind("replaying"), null);
});
