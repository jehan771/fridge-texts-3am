// The Fridge Texts at 3AM — one deterministic line, written to entry.txt.
// Angle: the fridge as diet witness — dry, slightly needy, oddly observant.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3am, day one of the diet, eating shredded cheese straight from the bag in my light. At least pretend you came to see me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
