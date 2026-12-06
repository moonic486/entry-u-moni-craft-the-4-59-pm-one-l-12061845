import { mkdirSync, writeFileSync } from "node:fs";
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

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, gate(text), { encoding: "utf8" });
}

writeEntry(OUTPUT_PATH, LINE);
