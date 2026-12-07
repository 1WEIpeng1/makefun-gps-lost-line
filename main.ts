// The GPS Has No Idea Where You Are — make.fun bounty
// u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
//
// The joke is the GPS at its most deadpan: it announces arrival with total
// confidence, then admits the destination is a field, then doubles down by
// saying it checked twice. The laugh comes from the machine refusing to
// lose its composure even after the map has clearly given up on the driver.
// Gate (competition.yaml): /output/entry.txt must be 1-200 UTF-8 characters,
// a single line ending in a full stop.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have arrived at your destination. It is a field. I checked twice, and it is still a field.";

// Gate from the competition: 1-200 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 195;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  // A GPS speaks in complete sentences: the line opens with a capital, so a
  // clipped or lower-cased copy is caught here instead of reaching the judge.
  if (line[0] !== line[0].toUpperCase()) {
    throw new Error("line must start with a capital letter");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
  // Report the exact length so the run log shows the gate margin at a glance.
  console.log(`wrote ${outPath} (${line.length} characters)`);
}

main();
