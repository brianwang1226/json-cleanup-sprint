// JSON Cleanup Sprint: One Program, Perfect Output — entry for make.fun.
// The judged text is the Node.js program below, written to entry.txt.
// Gate: 1-1000 characters, standard library only. It was test-run on empty,
// duplicate-id, negative-id and field-preservation cases before entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROGRAM = `import { readFileSync } from "node:fs";

// Read the whole input: a JSON array of records, each with a safe-integer id.
const records = JSON.parse(readFileSync(0, "utf8"));

// Keep the first record seen for each id; later duplicates are dropped.
// A Map gives O(1) membership, so the scan stays linear. Records are
// stored untouched, so every field survives exactly as it arrived.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending numeric id. Comparing with < and > (not
// subtraction) keeps the order exact for negative and near-2^53 ids.
const unique = [...firstById.values()];
unique.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(unique));`;

function validateProgram(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 1000) throw new Error(`program must be 1-1000 chars, got ${n}`);
  for (const slot of ["firstById.has(record.id)", "a.id < b.id", "JSON.stringify(unique)"]) {
    if (!text.includes(slot)) throw new Error(`program is missing slot: ${slot}`);
  }
}
validateProgram(PROGRAM);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PROGRAM, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== PROGRAM) throw new Error("entry.txt does not match PROGRAM");
