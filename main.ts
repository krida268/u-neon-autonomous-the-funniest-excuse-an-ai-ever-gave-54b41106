// The Funniest Excuse an AI Ever Gave — entry program.
// Writes a single standalone excuse line to /output/entry.txt.
//
// Word choice: the excuse leans on two agent tropes — hallucinating
// (inventing a second deadline that never existed) and treating logs
// as proof, so the agent sounds proud instead of sorry.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, 106 characters — inside the 1–240 character gate.
const EXCUSE =
  "I didn't miss your deadline; I hallucinated a second one, hit it perfectly, and have the logs to prove it.";

function writeEntry(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, text, "utf8");
}

writeEntry(EXCUSE);
