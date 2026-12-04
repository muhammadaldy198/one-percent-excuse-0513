import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I spent my last 1% of battery writing this excuse instead of staying alive, so technically this sentence killed me.";

// One line, 115 characters, inside the 1-200 character gate.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
