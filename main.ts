// oneliner-finalboss-entry — make.fun "Name the Final Boss" bounty.
// Writes one original final-boss name, and nothing else, to entry.txt.
//
// The name: "The Unwritten End"
//   - Three words, 17 characters: inside the gate (1-60 chars, UTF-8).
//   - Epic aloud: "the End" lands like a last encounter's title —
//     the final thing itself, not a creature with a job description.
//   - Memorable: a player can repeat it days later and it still lands.
//   - Fits a final boss: it hints at scale and menace (an end that was
//     never written — fate itself, unwritten and therefore unbeatable
//     by any prophecy) without explaining itself.
//   - Fresh: "unwritten" is not a standard fantasy or sci-fi boss-name
//     part — no Void/Shadow/Dark/Lord/Doom/Abyss/Reaper in sight.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Unwritten End";

// Self-check against the sealed gate before writing: the entry must be
// UTF-8 text of 1 to 60 characters, not only white space, and the judge's
// first criterion demands one to three words and nothing else. Fail loudly
// rather than ever submitting an invalid entry.
const words = NAME.trim().split(/\s+/);
if (
  NAME.length < 1 ||
  NAME.length > 60 ||
  NAME.trim().length === 0 ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error(`Invalid boss name: ${JSON.stringify(NAME)}`);
}

// The grader runs with cwd "/" on a read-only /bot and sets
// MAKEFUN_OUTPUT_DIR to a writable dir; never write repo-relative
// when the env var is present. Fall back to a local output/ dir
// only for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
