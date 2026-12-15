import { test } from "node:test";
import assert from "node:assert/strict";
import { tickBossChargeCd } from "../src/level.js";

test("tickBossChargeCd decays and clamps at zero", () => {
  assert.equal(tickBossChargeCd(1.35, 0.35), 1.0);
  assert.equal(tickBossChargeCd(0.5, 0.25), 0.25);
  assert.equal(tickBossChargeCd(0.1, 0.2), 0, "clamps at zero");
  assert.equal(tickBossChargeCd(0, 0.5), 0);
});

test("tickBossChargeCd with negative dt extends timer (do not fix without intent)", () => {
  assert.equal(tickBossChargeCd(0.5, -0.1), 0.6);
});