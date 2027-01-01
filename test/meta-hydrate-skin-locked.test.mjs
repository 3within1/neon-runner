import { test } from "node:test";
import assert from "node:assert/strict";

/**
 * Isolated hydrate: catalog skin selected while still locked must fall back to GRID.
 * Own file so meta.js module cache does not share with meta-hydrate-skin.test.mjs.
 */

function memStorage(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test("meta load rejects a catalog skin that is still locked", async () => {
  globalThis.localStorage = memStorage({
    "neon-runner-meta-v2": JSON.stringify({
      unlockedSkins: ["default"],
      skin: "ember",
    }),
  });

  const { getMeta, getActiveSkin } = await import("../src/meta.js");
  const meta = getMeta();
  assert.equal(meta.skin, "default", "locked ember must not stick as the active selection");
  assert.equal(getActiveSkin().id, "default");
  assert.deepEqual(meta.unlockedSkins, ["default"]);
});
