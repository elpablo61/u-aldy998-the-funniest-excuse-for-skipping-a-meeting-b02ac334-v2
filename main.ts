// The Funniest Excuse for Skipping a Meeting — v2
// Writes the single-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The output directory is a grader mount point:
// never delete it, only write the file inside it.
// Entry: one deadpan scene — named neighbour, stuck lift, parking talk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Can't join — the lift stopped between floors with me and Pak RT inside, and he has chosen now to discuss my parking.";

// The grader only reads entry.txt, so the variable names above are free
// to evolve — keep the excuse itself untouched.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
