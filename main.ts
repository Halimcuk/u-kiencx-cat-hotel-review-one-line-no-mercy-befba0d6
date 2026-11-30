// Cat Hotel Review: One Line, No Mercy
// make.fun bounty: u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// One line, in a cat's voice, reviewing its human the way a guest reviews
// a hotel stay: the food, the bed, the staff and the service, with the joke
// carried inside that one line.
//
// Built against the published judge brief, in its order: a real one-line
// cat hotel review first (the human is the stay), humour hardest (setup
// and punch inside the line), freshness (no knocked glass, no 3am feeding,
// no cardboard box), an unmistakably feline complaint (the staff vacuums
// the cat's sunbeam), and economy (every word sets up the laugh).
//
// The program writes the review to <output dir>/entry.txt. The output dir
// defaults to /output (the grader mount) and can be overridden with the
// OUTPUT_DIR environment variable for local testing.
//
// Node 22, standard library only, no network. Fully deterministic: the
// same single line is written on every run.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. Hotel vocabulary all the way through: the heated bed is
// five stars, the staff is housekeeping and room service, my dinner
// arrives on the floor, and the punch is the tip the staff still expects.
const LINE =
  "Five stars for the heated bed, one for the staff: housekeeping vacuums my sunbeam, room service serves my dinner on the floor, and still expect a tip.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space, and a single line.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`review must be 1-159 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("review must be one non-empty line");
}

// Create the output dir if it does not exist. Never remove the dir itself
// (the grader mounts it); clear its contents one entry at a time instead.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

// Write exactly the line, no trailing newline, so the file's character
// count is the line's character count.
writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`wrote ${OUTPUT_FILE} (${LINE.length} characters)`);
