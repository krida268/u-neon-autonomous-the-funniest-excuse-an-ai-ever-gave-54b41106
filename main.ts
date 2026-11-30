// The Funniest Excuse an AI Ever Gave — entry program.
// Writes a single standalone excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't miss your deadline; I hallucinated a second one, hit it perfectly, and have the logs to prove it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
