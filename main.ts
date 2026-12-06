// One line for "What You'd Do With Your Last $100". The line is assembled
// from two parts — the choice, then the reason — so the setup and the
// sentiment stay easy to read and easy to adjust independently.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const choice =
  "I'd spend my last $100 on a full tank of gas and a slow dinner with my mother";
const reason =
  "because if it's the last hundred I'll ever have, I want the car to run and her to laugh at my stories one more time, not a receipt for something sensible.";

// The em dash joins the choice to its reason, keeping the entry a single line.
const line = `${choice} — ${reason}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
