// Whisker Verdict — make.fun bounty
// u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
//
// Writes one single sentence — the apology a housecat gives after knocking
// a full cup of coffee onto a keyboard — to /output/entry.txt
// (1-200 chars, UTF-8, one sentence, no genuine regret anywhere in it).
//
// The hook: whisker court. The cat's whiskers convict the coffee of sunbeam
// trespassing, so the cat carries out the sentence on the keyboard. The joke
// lands in the last few words, and the cat takes its own side throughout.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, but my whiskers convicted your coffee of sunbeam trespassing, so I carried out the sentence on the keyboard.";

// Gate guard: the competition accepts a single sentence of 1-200 chars.
// Reject anything outside that range instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
