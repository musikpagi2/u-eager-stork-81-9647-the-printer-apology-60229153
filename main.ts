import { mkdirSync, writeFileSync } from "node:fs";

// The Printer Apology — one line, max 120 characters.
// Angle: the printer is not a victim of jams this time, but an over-eager
// accomplice: it took the resignation letter far too seriously and printed
// 47 copies. The punch lands at the end.
const PARTS = [
  "Sorry I printed your resignation letter 47 times \u2014 ",
  "I just wanted to make sure you were serious.",
];
const LINE = PARTS.join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
