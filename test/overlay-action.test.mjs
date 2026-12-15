import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveOverlayActionKind } from "../src/state.js";

test("resolveOverlayActionKind truth table", () => {
  assert.equal(resolveOverlayActionKind("cleared"), "continue");
  assert.equal(resolveOverlayActionKind("paused"), "resume");
  assert.equal(resolveOverlayActionKind("title"), "start-campaign");
  assert.equal(resolveOverlayActionKind("dead"), "restart");
  assert.equal(resolveOverlayActionKind("won"), "restart");
  assert.equal(resolveOverlayActionKind("settings"), "restart");
  assert.equal(resolveOverlayActionKind("playing"), null);
  assert.equal(resolveOverlayActionKind("replaying"), null);
});