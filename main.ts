import * as fs from "node:fs";

const LINE =
  "I've listened to 4.5 billion years of wishes and 2 a.m. promises — so no, I will not make him text you back.";

// Gate: the competition requires a single line of 1 to 240 characters.
if (LINE.length < 1 || LINE.length > 240 || LINE.includes("\n")) {
  throw new Error(`line fails the 1-240 character gate (length ${LINE.length})`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader reads the output as a different identity: force world-readable.
fs.chmodSync("/output/entry.txt", 0o644);
