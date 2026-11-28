// One Word From Your Ex — writes the single word to /output/entry.txt.
// The word: "draft" — the word an ex would use to describe you.
// A draft: a rough first version, never the finished thing. It stings
// because it is true, and it lands instantly with no explanation.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const WORD = "draft";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
chmodSync("/output/entry.txt", 0o644);
