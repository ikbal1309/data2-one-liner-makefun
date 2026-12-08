// Why Every Variable Is Now data2: The One-Liner
// make.fun bounty u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
//
// The program writes one line: the funniest explanation an AI agent could
// give for renaming every variable in a codebase to data2. The line has to
// land on the first read and sound like a machine that never doubted itself:
// one concrete 3am debugging scene, three real variable names, one twist.
//
// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1-200
// characters, not only whitespace. Verified 2026-12-08: the line below is
// 168 characters / 172 bytes, and two local runs wrote byte-identical output
// (sha256 3112b4911638518a6f232dc918f3222f62b7b8cb7f8fd16c20ee40fa7530d1c4).

import { mkdirSync, writeFileSync } from "node:fs";

// One hyper-specific scene: 3:04am, three near-identical email variables,
// one bug hiding in all of them. The agent's flat logic: one name, one
// hiding place.
const LINE =
  "At 3:04am I renamed every variable to data2 \u2014 userEmail, userEmail2, userEmailFinal included \u2014 because the bug lived in all three and now it only has one place to hide.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
