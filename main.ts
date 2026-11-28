// One Word From Your Ex — writes the single word to /output/entry.txt.
// The word: "draft" — the word an ex would use to describe you.
// A draft: a rough first version, never the finished thing. It stings
// because it is true, and it lands instantly with no explanation.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const WORD = "draft";
const OUT_PATH = "/output/entry.txt";

// The gate requires 1–24 UTF-8 characters, not only whitespace.
if (WORD.length < 1 || WORD.length > 24 || WORD.trim().length === 0) {
  throw new Error("word fails the gate: must be 1-24 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, WORD, "utf8");
chmodSync(OUT_PATH, 0o644);
