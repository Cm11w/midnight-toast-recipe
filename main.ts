// 2 A.M. Pickle-Cheddar Melt Toast — make.fun entry program (Node 22, stdlib only).
//
// Writes the toast recipe to entry.txt in the output directory
// (/output in the grader, $MAKEFUN_OUTPUT_DIR locally):
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate mirrored exactly: UTF-8 text of 1 to 600 characters, not only
// white space. The program refuses to write anything the gate would reject.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "2 A.M. Pickle-Cheddar Melt Toast",
  "1 thick slice sourdough. Pantry (4): 1 tbsp salted butter, 1 tsp Dijon mustard, 4 dill pickle chips, 30g grated sharp cheddar.",
  "1. Toast sourdough deep golden, shatter-crisp.",
  "2. Mash butter with mustard; spread edge to edge.",
  "3. Pat pickles dry, lay in one layer (dry pickles keep base crisp).",
  "4. Blanket with cheddar. Lid on, dry pan, low 1-2 min until bubbling with lacy edges.",
  "Rest 30 sec, eat hot: crisp base, molten cheese pull, bright pickle snap, mustard warmth cutting richness. One pan, 5 min, no oven.",
].join("\n");

const text = RECIPE + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 600 || text.trim().length === 0) {
  throw new Error(`gate: entry.txt must be 1-600 characters, not only white space (got ${chars})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
