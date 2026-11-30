// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes the chosen one-line bio to /output/entry.txt (the kit's harness contract).
//
// How the joke is built:
// - It opens like a real dating bio: a strength paired with a self-deprecating
//   flaw ("great at picking things up, terrible at letting go") — both literally
//   true of a robot vacuum, which picks up dirt and never willingly gives it back.
// - The second sentence asks for a character reference and picks the worst
//   possible witness: a sock the vacuum ate in 2023. "Still thinking about her"
//   lands the double meaning — the sock is still inside the vacuum, and the
//   vacuum is still pining like an ex it never got over.

import { mkdirSync, writeFileSync } from "node:fs";

const DATING_BIO =
  "Great at picking things up, terrible at letting go. Ask the sock I ate in 2023 — I'm still thinking about her.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, DATING_BIO, "utf8");
