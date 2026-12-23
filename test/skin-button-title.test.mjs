import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveSkinButtonTitle } from "../src/meta.js";

test("resolveSkinButtonTitle returns the skin name when unlocked", () => {
  assert.equal(resolveSkinButtonTitle("signal", true, "SIGNAL"), "SIGNAL");
  assert.equal(resolveSkinButtonTitle("ember", true, "EMBER"), "EMBER");
});

test("resolveSkinButtonTitle maps locked skins to unlock hints", () => {
  assert.equal(
    resolveSkinButtonTitle("signal", false, "SIGNAL"),
    "Unlock at 500 DATA"
  );
  assert.equal(
    resolveSkinButtonTitle("ember", false, "EMBER"),
    "Unlock by clearing the grid"
  );
  assert.equal(
    resolveSkinButtonTitle("lockdown", false, "LOCKDOWN"),
    "Unlock by clearing LOCKDOWN"
  );
  assert.equal(resolveSkinButtonTitle("mystery", false, "???"), "Locked");
});
