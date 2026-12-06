import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The whole entry: one line, said on the way out of the door on a Friday.
const LINE = "I'm out — the disk's at 91%, but the log rotation runs Sunday.";

function gate(text: string): string {
  const trimmed = text.replace(/\s+$/u, "");
  if (trimmed.length === 0) {
    throw new Error("entry is only white space");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`entry is ${trimmed.length} characters, over the ${MAX_CHARS} the gate allows`);
  }
  return trimmed;
}

// Publish the line atomically so a reader never sees a half-written entry.
function writeEntry(path: string, text: string): void {
  const body = gate(text);
  mkdirSync(dirname(path), { recursive: true });
  const staging = `${path}.${process.pid}.tmp`;
  writeFileSync(staging, body, { encoding: "utf8" });
  renameSync(staging, path);
}

writeEntry(OUTPUT_PATH, LINE);
