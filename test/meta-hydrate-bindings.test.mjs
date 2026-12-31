import { test } from "node:test";
import assert from "node:assert/strict";

/**
 * meta.js loads once at import time. Seed localStorage before the dynamic
 * import so we can assert binding sanitization of corrupted saves.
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

test("meta load keeps exclusive-rebind empties and rejects non-string binding junk", async () => {
  globalThis.localStorage = memStorage({
    "neon-runner-meta-v2": JSON.stringify({
      bindings: {
        jump: "",
        dash: "Space",
        left: 7,
        mute: false,
        ghost: "KeyG",
      },
    }),
  });

  const { getMeta, DEFAULT_BINDINGS } = await import("../src/meta.js");
  const meta = getMeta();
  assert.equal(meta.bindings.jump, "", "empty jump from exclusive rebind persists");
  assert.equal(meta.bindings.dash, "Space");
  assert.equal(meta.bindings.left, DEFAULT_BINDINGS.left, "non-string left falls back");
  assert.equal(meta.bindings.mute, DEFAULT_BINDINGS.mute, "non-string mute falls back");
  assert.equal(meta.bindings.right, DEFAULT_BINDINGS.right);
  assert.equal(meta.bindings.pause, DEFAULT_BINDINGS.pause);
  assert.equal("ghost" in meta.bindings, false, "unknown keys are stripped");
});
