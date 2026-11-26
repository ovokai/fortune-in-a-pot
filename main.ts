// Fortune in a Pot — writes one kind, funny fortune for a houseplant
// to /output/entry.txt (falling back to ./entry.txt when /output is
// not writable, e.g. when run locally outside the grader sandbox).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORTUNE =
  "You will outgrow this pot by spring, claim the whole sill, and forgive the human who finally learned your name.";

function writeFortune(): string {
  const targets = ["/output/entry.txt", join(process.cwd(), "entry.txt")];
  let lastError: unknown = null;
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, FORTUNE + "\n", "utf8");
      return target;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("could not write entry");
}

const written = writeFortune();
console.log(`wrote fortune (${FORTUNE.length} chars) to ${written}`);
