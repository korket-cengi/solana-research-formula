// Daily Solana Research Formula — make.fun bounty entry.
// Writes the baked formula text to /output/entry.txt (UTF-8, 1-600 chars).
// Deterministic, stdlib only, no network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const formula = readFileSync(new URL("./formula.txt", import.meta.url), "utf8").trim();
const len = [...formula].length;
if (len < 1 || len > 600) {
  throw new Error(`formula must be 1-600 characters, got ${len}`);
}
if (!formula.trim()) throw new Error("formula must not be whitespace only");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote /output/entry.txt (${len} chars)`);
