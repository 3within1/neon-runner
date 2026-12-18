import { test } from "node:test";
import assert from "node:assert/strict";
import { formatSectorUplinkAnnounce } from "../src/story.js";

test("formatSectorUplinkAnnounce covers start, continue, and practice lines", () => {
  assert.equal(
    formatSectorUplinkAnnounce("start", {
      modeLabel: "Lockdown",
      sector: 3,
      name: "NEEDLE PATH",
      brief: "Guns online.",
    }),
    "Lockdown started. Sector 3: NEEDLE PATH. Guns online."
  );
  assert.equal(
    formatSectorUplinkAnnounce("continue", {
      sector: 4,
      name: "OVERCLOCK",
      brief: "Keep climbing.",
    }),
    "Uplink established. Sector 4: OVERCLOCK. Keep climbing."
  );
  assert.equal(
    formatSectorUplinkAnnounce("practice", {
      sector: 6,
      name: "REX CORE",
      brief: "Vault guardian online.",
    }),
    "Rex practice. Vault guardian online."
  );
});

test("formatSectorUplinkAnnounce defaults the start mode label to Run", () => {
  assert.equal(
    formatSectorUplinkAnnounce("start", {
      sector: 1,
      name: "ASCENDER",
      brief: "Climb.",
    }),
    "Run started. Sector 1: ASCENDER. Climb."
  );
});