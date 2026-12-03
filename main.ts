import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One deterministic line, written byte-for-byte: the date and the joke
// are a single idea (Pi Day), so the program takes no input, reads no
// files, makes no network calls, and always writes the same 80 chars.
const line =
  "March 14, 2027: Pi Day finally rounds up, and the universe runs out of decimals.";

// The harness runs the entry with /output as its output directory; honor
// MAKEFUN_OUTPUT_DIR when the runner sets one, otherwise use /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
