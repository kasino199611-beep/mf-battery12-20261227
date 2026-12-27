import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My phone spent the night doomscrolling its own update notes and woke up at 12 percent.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n");
} catch {
  // Printing the line is the entry; /output is best-effort.
}
console.log(line);
