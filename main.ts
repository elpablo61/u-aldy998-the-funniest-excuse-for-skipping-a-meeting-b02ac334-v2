// The Funniest Excuse for Skipping a Meeting — v2
// Writes the single-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The output directory is a grader mount point:
// never delete it, only write the file inside it.
// Entry: one deadpan scene — named neighbour, stuck lift, parking talk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Can't join — the lift stopped between floors with me and Pak RT inside, and he has chosen now to discuss my parking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
