// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
//
// The program writes one short line in the washing machine's voice, the
// funniest thing it would say, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR outside the grader). Node 22+, standard library
// only, no network, no randomness: every run writes the same bytes.
//
// The joke: the machine answers the weekly missing-sock accusation with
// a confession that turns it around — it didn't lose the sock, it kept
// it, because after four hundred spins together it was the only thing in
// the drum that ever really listened. Smug, a little wounded, and
// speakable only by a machine that lives in the drum and the spin cycle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't lose your sock. I kept it. After four hundred spins together, it was the only thing in this drum that ever really listened to me.";

const MAX_CHARS = 280;
if (LINE.length < 1 || LINE.length > MAX_CHARS || !LINE.trim()) {
  console.error(`gate: line is ${LINE.length} chars (must be 1-${MAX_CHARS})`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-char line to ${join(outDir, "entry.txt")}`);
