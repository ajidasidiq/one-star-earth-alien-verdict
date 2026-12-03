// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of Earth, filed by a disappointed
// alien tourist, to /output/entry.txt. No dependencies, no network, no input.
// Node 22.18+ (runs as plain TypeScript via type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The listing promised breathable air and an ocean view. " +
  "My neighbour revved his combustion engine at 3 in the morning, " +
  "the front desk called it local culture, and checkout charged me " +
  "for the oxygen \u2014 one star, would not reincarnate here.";

function main(): void {
  // Gate self-check: UTF-8 text, 1 to 250 characters, not only whitespace,
  // exactly two sentences.
  const chars = [...REVIEW].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`entry is ${chars} characters, must be 1-250`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const sentences = REVIEW.split(".").filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry has ${sentences.length} sentences, must be 2`);
  }
  // Gate: no exclamation marks — a one-star verdict stays deadpan.
  if (REVIEW.includes("!")) {
    throw new Error("entry must not contain '!'");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
