import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny, painfully honest line, written as the comment a
// developer left above fragile production code. The angle here is the
// fix nobody admits is a fix: the leak was never found, so the service
// just restarts itself on a schedule and everyone agreed to call that
// a feature.
const LINE =
  "// We never found the memory leak, so this service restarts itself at 2am every night. The leak is now a feature with a schedule.";

// The gate allows 1–200 characters, so fail loudly instead of shipping
// a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// The grader runs this program read-only, so the output goes to the
// absolute path /output/entry.txt, never a relative output/ directory.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
