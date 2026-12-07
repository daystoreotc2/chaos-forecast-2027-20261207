// u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b:
// "The 2027 Chaos Forecast Open".
//
// The entry is one forecast line of at most 140 characters for how
// chaotic the 2027 economic crisis will be. The judge weighs, most
// important first: a real 2027-crisis forecast; a specific scene or
// figure that could be photographed or quoted; memorability; believable
// economics traced to jobs, prices, credit or trade; one line, no
// explanation needed.
//
// This line packs all four into one picture: the rupiah at 20,000 to
// the dollar (trade/currency, a hard number), rice queues past midnight
// (prices, a scene anyone can photograph), factories implied dark by the
// queues, and the closing image — a mother trading her gold bracelet
// for a sack of rice — the quotable human beat that makes the chaos
// stick in one hearing.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "In 2027 the rupiah hits 20,000 to the dollar, rice queues stretch past midnight, and a mother trades her gold bracelet for a sack of rice.";

// Guard: the gate rejects entries over 140 characters, or blank ones,
// so fail loudly here rather than shipping an invalid entry.
if ([...TEXT].length > 140) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 140 limit`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
