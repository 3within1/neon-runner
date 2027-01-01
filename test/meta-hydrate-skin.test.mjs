import { test } from "node:test";
import assert from "node:assert/strict";

/**
 * meta.js loads once at import time. Seed localStorage before the dynamic
 * import so we can assert selected-skin sanitization on hydrate.
 * This file must not statically import meta.js (or modules that pull it in).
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

test("meta load coerces unknown skin ids back to GRID", async () => {
  globalThis.localStorage = memStorage({
    "neon-runner-meta-v2": JSON.stringify({
      unlockedSkins: ["default", "ember"],
      skin: "not-a-real-skin",
    }),
  });

  const { getMeta, getActiveSkin } = await import("../src/meta.js");
  const meta = getMeta();
  assert.equal(meta.skin, "default");
  assert.equal(getActiveSkin().id, "default");
});
