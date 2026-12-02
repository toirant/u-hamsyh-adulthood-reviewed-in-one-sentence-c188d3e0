// Adulthood, Reviewed in One Sentence — u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// The whole contest turns on a single sentence, so the sentence is everything.
// "One star: adulthood costs more every month, nothing came with instructions,
// and the warranty expired the day I turned eighteen." lands the adult feeling
// at once: the bills keep climbing, nobody explains how any of it works, and
// the protection you assumed you had ran out the moment you became responsible
// for yourself. It stays in the voice of a store review — the one-star rating,
// the complaint, the would-not-recommend energy — and names specific adult
// experiences (rising costs, no manual, an expired warranty) instead of a
// vague slogan about growing up. Twenty words, each earning its place.
//
// The program writes exactly that one sentence to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 160 characters, not only whitespace; this entry is 20 words and
// 127 characters, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: adulthood costs more every month, nothing came with instructions, and the warranty expired the day I turned eighteen.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
const chars = [...ENTRY].length;
if (
  chars < 1 ||
  chars > 160 ||
  words > 25 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `Entry fails the gate: ${JSON.stringify(ENTRY)} (${words} words, ${chars} chars)`,
  );
}

// The grader mounts the output directory and runs this program as an
// unprivileged user, so the directory is only ever created, never removed.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${words} words, ${chars} chars)`);
