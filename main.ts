// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line (<=200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22+ stdlib only, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Never say done until you run the tests and quote the exact command, file:line, and passing result — a fix you never ran is not a fix.";

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${SENTENCE.length}`,
  );
}
if (!SENTENCE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (SENTENCE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
