import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast: a single funny jab at AI coding assistants.
// The judge reads whatever lands in /output/entry.txt, so this program
// writes exactly one line of text there — nothing else.
const roast =
  "My AI assistant is so helpful it wrote the bug, fixed the bug, and billed me for both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
