// Daily Solana Research Formula — make.fun bounty entry.
// Writes the baked formula text to /output/entry.txt (UTF-8, 1-600 chars).
// Deterministic, stdlib only, no network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

function assertFormulaLength(formula: string, min: number, max: number): void {
  const len = [...formula].length;
  if (len < min || len > max) {
    throw new Error(`formula must be ${min}-${max} characters, got ${len}`);
  }
}

const formula = readFileSync(new URL("./formula.txt", import.meta.url), "utf8").trim();
assertFormulaLength(formula, 1, 600);
const len = [...formula].length;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote /output/entry.txt (${len} chars)`);
