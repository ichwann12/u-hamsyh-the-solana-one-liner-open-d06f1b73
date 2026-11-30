import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Solana One-Liner Open — one line of copy pitching Solana to someone
// who has never used the network. The line is a fixed, hand-written string:
// no network, no clock, no randomness, so every run is byte-identical.
const LINE =
  "Pay a friend on the other side of the world \u2014 it arrives in under a second and costs less than a penny. That's Solana.";

// Output directory: the grader's output dir first, then the bot dir, then
// the default /output. Never the process working directory.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Sanity: the gate requires 1-200 characters of UTF-8 text.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
console.log(`wrote ${outPath} (${chars} chars)`);
