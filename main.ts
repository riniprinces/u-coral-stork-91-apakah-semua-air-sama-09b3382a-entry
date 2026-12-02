// ============================================================================
// "Apakah semua air sama?" — make.fun one-line bounty entry
//
// The program answers in a single Indonesian line: no, not all water is the
// same — tears are salty, rain is fresh, tap water is chalky. Only the
// clarity is shared; every water lives a different fate.
//
// Output: /output/entry.txt (exactly one line, 1-140 chars, no trailing \n).
// Runtime: Node >= 22, standard library only, no dependencies.
// ============================================================================

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// --- the entry ---------------------------------------------------------------

const ENTRY =
  "Tidak \u2014 air mata asin, air hujan tawar, air keran kapur; yang sama hanya beningnya, nasibnya beda-beda.";

// --- configuration -----------------------------------------------------------

const OUTPUT_FILE = resolve("/output", "entry.txt");
const MAX_CHARS = 140;

// --- validation --------------------------------------------------------------

// The bounty gate counts characters, not bytes, and rejects anything that is
// not exactly one non-empty line. Check every rule before writing anything.
function assertGate(line: string): number {
  const length = [...line].length;

  if (length < 1) {
    throw new Error("entry is empty");
  }
  if (length > MAX_CHARS) {
    throw new Error(`entry is ${length} chars, over the ${MAX_CHARS} limit`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  return length;
}

// --- main --------------------------------------------------------------------

function main(): void {
  const length = assertGate(ENTRY);
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  // writeFileSync with no trailing newline: the gate counts every byte.
  writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8" });
  console.log(`entry written: ${length} chars -> ${OUTPUT_FILE}`);
}

main();
