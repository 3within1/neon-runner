import { test } from "node:test";
import assert from "node:assert/strict";
import { coerceSkinId } from "../src/meta.js";

test("coerceSkinId keeps known unlocked skins", () => {
  assert.equal(coerceSkinId("ember", ["default", "ember"]), "ember");
  assert.equal(coerceSkinId("signal", ["default", "signal", "lockdown"]), "signal");
  assert.equal(coerceSkinId("lockdown", ["default", "lockdown"]), "lockdown");
  assert.equal(coerceSkinId("default", ["default"]), "default");
});

test("coerceSkinId rejects unknown catalog ids", () => {
  assert.equal(coerceSkinId("hacker", ["default", "hacker"]), "default");
  assert.equal(coerceSkinId("GRID", ["default"]), "default");
  assert.equal(coerceSkinId(1, ["default"]), "default");
  assert.equal(coerceSkinId(null, ["default"]), "default");
  assert.equal(coerceSkinId(undefined, ["default"]), "default");
});

test("coerceSkinId rejects locked catalog skins", () => {
  assert.equal(coerceSkinId("ember", ["default"]), "default");
  assert.equal(coerceSkinId("signal", ["default", "ember"]), "default");
  assert.equal(coerceSkinId("lockdown", null), "default");
  assert.equal(coerceSkinId("ember", "ember"), "default", "non-array unlocks never authorize");
});

test("coerceSkinId always allows GRID even if unlock list is empty", () => {
  assert.equal(coerceSkinId("default", []), "default");
  assert.equal(coerceSkinId("default", null), "default");
});
