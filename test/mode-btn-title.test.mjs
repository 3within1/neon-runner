import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatJackInModeTitle,
  resolveLockdownModeTitle,
  resolveRexPracticeModeTitle,
} from "../src/meta.js";

test("formatJackInModeTitle uses 1-based sector from the campaign cursor", () => {
  assert.equal(formatJackInModeTitle(0), "Start from sector 1");
  assert.equal(formatJackInModeTitle(5), "Start from sector 6");
});

test("resolveLockdownModeTitle flips unlock hint vs NG+ brief", () => {
  assert.equal(resolveLockdownModeTitle(false), "Unlock by clearing the grid once");
  assert.equal(resolveLockdownModeTitle(true), "Harder NG+ run");
});

test("resolveRexPracticeModeTitle flips unlock hint vs drill brief", () => {
  assert.equal(resolveRexPracticeModeTitle(false), "Unlock by reaching REX CORE");
  assert.equal(resolveRexPracticeModeTitle(true), "Drill the Cyber-Rex arena");
});
