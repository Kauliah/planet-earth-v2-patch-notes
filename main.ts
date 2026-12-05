// planet-earth-v2-patch-notes
// Planet Earth v2.0 Patch Notes — one sharp changelog line, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line is a genuine software-changelog patch note: a known issue the
// planet still carries, stated with a straight engineer's face.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Known issue: the Moon drifts 3.8 cm farther from Earth every year. Marked won't fix — it has earned its space.";

// The gate: entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace, a single line with no trailing newline.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`Patch note must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Patch note must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Patch note must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length}-character patch note to ${join(outDir, "entry.txt")}`);
