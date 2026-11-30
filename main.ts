// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes the chosen one-line bio to /output/entry.txt (the kit's harness contract).

import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "Great at picking things up, terrible at letting go. Ask the sock I ate in 2023 — I'm still thinking about her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
