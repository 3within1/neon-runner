import { test } from "node:test";
import assert from "node:assert/strict";
import { isTurretDemoQuery } from "../src/state.js";

test("isTurretDemoQuery accepts URLSearchParams demo=turret only", () => {
  assert.equal(isTurretDemoQuery(new URLSearchParams("demo=turret")), true);
  assert.equal(isTurretDemoQuery(new URLSearchParams("demo=TURRET")), false);
  assert.equal(isTurretDemoQuery(new URLSearchParams("demo=guns")), false);
  assert.equal(isTurretDemoQuery(new URLSearchParams("")), false);
});

test("isTurretDemoQuery accepts plain objects and rejects nullish", () => {
  assert.equal(isTurretDemoQuery({ demo: "turret" }), true);
  assert.equal(isTurretDemoQuery({ demo: "other" }), false);
  assert.equal(isTurretDemoQuery({}), false);
  assert.equal(isTurretDemoQuery(null), false);
  assert.equal(isTurretDemoQuery(undefined), false);
});
