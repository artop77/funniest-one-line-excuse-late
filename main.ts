import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "A pigeon stole my car keys and demands a ransom in breadcrumbs.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters, one line.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
