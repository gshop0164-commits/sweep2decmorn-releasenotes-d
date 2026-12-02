// Release notes from real life — variant D: the snooze button, v9.9.9.
// Writes one changelog line to <MAKEFUN_OUTPUT_DIR>/entry.txt after the 1-160 gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const snoozeNote =
  "v9.9.9 — Snooze pressed 6 times this morning. Bug #404: willpower not found. Workaround: none. Status: won't fix.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

// The gate is 1-160 characters. Validate with a helper so the limit is one
// named place instead of a magic number in the middle of the program.
function checkGate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `changelog line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("changelog line must not be blank");
  }
}

checkGate(snoozeNote);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.txt");
writeFileSync(dest, snoozeNote, "utf8");
const check = readFileSync(dest, "utf8");
if (check !== snoozeNote) {
  throw new Error("entry.txt mismatch after write");
}
console.log(`entry.txt written: ${check.length} characters`);
