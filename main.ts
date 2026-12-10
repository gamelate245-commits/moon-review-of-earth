// One Line: The Moon's Review of Earth — make.fun entry.
// The Moon reviews Earth after watching it for four billion years.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: concrete Moon-specific observation (the tides it pulls),
// a dry punchline, and a quotable sting — 131 characters, one line.
// Built from named halves so the setup/payoff structure is visible:
// SETUP = the Moon's four-billion-year labour (tides); PAYOFF = Earth's
// thank-you (a flag, footprints, and a species howling like it is owed rent).
const SETUP = "Four billion years pulling your tides, and all I get is";
const PAYOFF =
  "a flag, some footprints, and a species that howls at me like I owe it rent.";
const LINE = `${SETUP} ${PAYOFF}`;

// Gate: one line, 1–140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() !== LINE) {
  throw new Error(`entry must be 1–140 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
