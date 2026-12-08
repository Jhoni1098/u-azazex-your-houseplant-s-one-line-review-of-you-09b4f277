// Your Houseplant's One-Line Review of You
// Entry program: writes the plant's one-line performance review of its
// caretaker, in the plant's own voice, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 199 characters, a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "He waters me like a rumor, apologizes to my brown tips, and Googles 'why is my plant sad' at 2 a.m. I am still alive — that is the whole review.";

// The gate allows 1 to 199 characters and a single line: refuse to write
// anything that would fail it, instead of silently submitting an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 199 || REVIEW.includes("\n")) {
  throw new Error(`Review is ${REVIEW.length} characters; must be 1-199, one line.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
