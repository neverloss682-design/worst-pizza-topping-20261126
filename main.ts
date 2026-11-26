// The Worst Pizza Topping entry generator — make.fun
// "The Worst Pizza Topping" (u-motasimfuad-the-worst-pizza-topping-062c6893)
//
// Writes the funniest one-line case for the worst pizza topping to
// <output>/entry.txt. Output dir defaults to "/output" and can be overridden
// with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 144 characters, within the 1-200 gate. Reversal: pineapple's own
// lawyer called — even the pineapple wants off this pizza, filed for topping
// custody, and asked to be moved to a fruit salad in Ohio. Concrete detail.
const ENTRY =
  "Pineapple\u2019s lawyer called: even the pineapple wants off this pizza. It filed for topping custody and asked to be moved to a fruit salad in Ohio.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
