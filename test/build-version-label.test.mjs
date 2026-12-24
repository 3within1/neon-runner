import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBuildVersionLabel } from "../src/state.js";
import { APP_VERSION } from "../src/constants.js";

test("formatBuildVersionLabel prefixes the app version", () => {
  assert.equal(formatBuildVersionLabel("2.0.53"), "v2.0.53");
  assert.equal(formatBuildVersionLabel(APP_VERSION), `v${APP_VERSION}`);
  assert.equal(formatBuildVersionLabel("0.0.1"), "v0.0.1");
});
