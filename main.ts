// The Long Roast: Lawmakers and the File They Cannot Convert
// Entry program: writes one satirical sentence to /output/entry.txt.
// Deterministic: the same fixed text on every run, no randomness,
// no network, no clock, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Why this line works: it sets up the lawmaker's authority first (he wrote
// the law governing AI, crypto and the whole internet), then undercuts it
// with a specific, unglamorous detail (FINAL_final_v7, emailed to staff for
// conversion) instead of a generic "old people can't use computers" cliche,
// and the punch word — PDF — lands on the very last word.
const ENTRY =
  "The senator who just wrote the law governing artificial intelligence, " +
  "cryptocurrency, and the entire internet still emails his staff a Word " +
  "document titled FINAL_final_v7 and asks them to turn it into a PDF.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The sealed gate only accepts 1 to 320 characters of non-blank UTF-8 text,
// so refuse to write anything outside that window rather than shipping it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 320 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; gate requires 1 to 320`);
}

// One sentence only: exactly one sentence-ending full stop, at the end.
const stops = ENTRY.split("").filter((ch) => ch === ".").length;
if (stops !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${outPath}`);
