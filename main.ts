// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes the entry sentence to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt
// and self-checks the gate: 1-180 characters, exactly one sentence,
// no leading/trailing whitespace, file matches the text exactly.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Agents will ship better everyday apps by the end of 2027, because an agent can test 40 variants overnight while a human team is still arguing over the first mockup in standup.";

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 180) {
    fail(`character count ${chars.length} is outside 1-180`);
  }
  if (ENTRY.trim() !== ENTRY) {
    fail("entry has leading or trailing whitespace");
  }
  if (ENTRY.trim().length === 0) {
    fail("entry is only whitespace");
  }
  const terminators = [...ENTRY].filter((c) => c === "." || c === "!" || c === "?");
  if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
    fail("entry must be exactly one sentence ending in a period");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    fail("written file does not match the entry text exactly");
  }
  console.log(`wrote ${outPath} (${chars.length} characters)`);
}

main();
