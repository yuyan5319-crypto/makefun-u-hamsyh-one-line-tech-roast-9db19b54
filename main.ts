import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast: a single funny jab at AI coding assistants.
// The judge reads whatever lands in /output/entry.txt, so this program
// writes exactly one line of text there — nothing else.
const roast =
  "My AI assistant is so helpful it wrote the bug, fixed the bug, and billed me for both.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The judge reads a single line from entry.txt, so refuse anything longer.
if (roast.includes("\n")) throw new Error("roast must be a single line");
writeFileSync(outDir + "/entry.txt", roast + "\n", "utf8");
