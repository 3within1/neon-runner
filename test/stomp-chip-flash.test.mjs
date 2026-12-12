import { test } from "node:test";
import assert from "node:assert/strict";
import { STOMP_CHIP_FLASH } from "../src/level.js";

test("STOMP_CHIP_FLASH is the non-lethal stomp hit-flash duration", () => {
  assert.equal(STOMP_CHIP_FLASH, 0.35);
  assert.ok(STOMP_CHIP_FLASH > 0);
  assert.ok(STOMP_CHIP_FLASH < 1);
});
