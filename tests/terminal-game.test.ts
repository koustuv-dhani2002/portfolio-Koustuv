import { test } from "node:test";
import assert from "node:assert/strict";
import { runCommand } from "../src/lib/terminal";

test("terminal arcade menu and mini-game commands execute properly", () => {
  // Test play/game menu
  const menuResult = runCommand("play");
  assert.equal(menuResult.kind, "text");
  assert.match((menuResult as { text: string }).text, /RETRO TERMINAL ARCADE/);
  assert.match((menuResult as { text: string }).text, /play quest/);
  assert.match((menuResult as { text: string }).text, /play quiz/);
  assert.match((menuResult as { text: string }).text, /play guess/);

  // Test quest game start
  const questStart = runCommand("play quest start");
  assert.equal(questStart.kind, "text");
  assert.match((questStart as { text: string }).text, /The Memory Leak Incident/);
  assert.match((questStart as { text: string }).text, /JVM heap memory is pinned at 98.6%/);

  // Test quest step 1 correct choice
  const questStep1 = runCommand("play quest 1");
  assert.equal(questStep1.kind, "text");
  assert.match((questStep1 as { text: string }).text, /TACTICAL ANALYSIS/);

  // Test quest step 2 victory
  const questStep2 = runCommand("play quest 1");
  assert.equal(questStep2.kind, "text");
  assert.match((questStep2 as { text: string }).text, /MISSION ACCOMPLISHED/);

  // Test quiz game
  const quizStart = runCommand("play quiz start");
  assert.equal(quizStart.kind, "text");
  assert.match((quizStart as { text: string }).text, /DEV TRIVIA/);

  // Test guess game
  const guessStart = runCommand("play guess start");
  assert.equal(guessStart.kind, "text");
  assert.match((guessStart as { text: string }).text, /MAINFRAME MATRIX/);

  // Test reset
  const resetResult = runCommand("play reset");
  assert.equal(resetResult.kind, "text");
  assert.match((resetResult as { text: string }).text, /All active sessions reset/);
});
