// Late Line, Big Laugh — one short line excusing a late arrival:
// a stalled lift, six passengers, and an engineer who took forty
// minutes to admit he was stuck too.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I am late because the lift stalled between floors with six of us inside, and the engineer took forty minutes to admit he was stuck too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
