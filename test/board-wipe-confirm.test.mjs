import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBoardWipeConfirmPrompt } from "../src/leaderboard.js";

test("formatBoardWipeConfirmPrompt warns that TOP RUNS wipe is local and irreversible", () => {
  const prompt = formatBoardWipeConfirmPrompt();
  assert.equal(prompt, "Wipe all local TOP RUNS on this device?");
  assert.match(prompt, /TOP RUNS/);
  assert.match(prompt, /local/i);
});
