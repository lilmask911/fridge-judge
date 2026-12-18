// Smart Fridge — one judgment, served cold at 2 AM.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRIDGE_JUDGMENT =
  'At 2 AM my fridge judged me for opening it three times, taking nothing, and whispering "just checking" like we were both in on the lie.';

function guardJudgment(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`fridge judgment must be 1-140 chars, got ${text.length}`);
  }
}

guardJudgment(FRIDGE_JUDGMENT);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FRIDGE_JUDGMENT + "\n", "utf8");
// The light stayed on. So did the judgment.
console.log(`fridge judgment filed (${FRIDGE_JUDGMENT.length} chars)`);
console.log(FRIDGE_JUDGMENT);
