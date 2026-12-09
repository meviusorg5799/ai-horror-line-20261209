// Two-Sentence AI Horror — entry program (Node 22 stdlib only).
// Reads the entry text from entry.txt beside this script and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// enforcing the competition gate: 1-280 characters, exactly two sentences.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

// Gate: 1-280 characters, not only whitespace.
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}

// Gate: the entry is one single-line text — no embedded newlines.
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line of text");
}

// Gate: exactly two sentences. Split on sentence-ending punctuation
// followed by whitespace, and require each sentence to end with
// terminal punctuation so a trailing fragment cannot slip through.
const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
}
for (const s of sentences) {
  if (!/[.!?]$/.test(s.trim())) {
    throw new Error(`sentence does not end with terminal punctuation: ${JSON.stringify(s)}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters, ${sentences.length} sentences`);
