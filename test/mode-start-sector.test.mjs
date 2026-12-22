import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveModeStartSector } from "../src/state.js";

test("resolveModeStartSector sends Rex practice to the last sector", () => {
  assert.equal(
    resolveModeStartSector("normal", {
      practice: true,
      campaignSector: 2,
      lastSectorIndex: 6,
    }),
    6
  );
});

test("resolveModeStartSector always starts LOCKDOWN at sector 0", () => {
  assert.equal(
    resolveModeStartSector("lockdown", {
      practice: false,
      campaignSector: 4,
      lastSectorIndex: 6,
    }),
    0
  );
});

test("resolveModeStartSector uses the campaign cursor for JACK IN", () => {
  assert.equal(
    resolveModeStartSector("normal", {
      practice: false,
      campaignSector: 3,
      lastSectorIndex: 6,
    }),
    3
  );
});
