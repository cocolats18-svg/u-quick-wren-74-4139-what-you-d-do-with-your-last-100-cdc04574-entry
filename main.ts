import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "I'd spend my last $100 on a full tank of gas and a slow dinner with my mother — because if it's the last hundred I'll ever have, I want the car to run and her to laugh at my stories one more time, not a receipt for something sensible.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
