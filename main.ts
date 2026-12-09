// Entry for "Best Excuse Wins" (make.fun).
// One original sentence: the funniest excuse for missing a deadline.
// The joke escalates a small, relatable event — a laptop updating itself
// at 2am — into something absurd: the machine spending the whole morning
// apologizing in 47 languages. The specific number is the tell; the
// deadpan delivery is the laugh. Sayable out loud, one breath.
// Gate: 1-140 characters, one sentence. This entry is 112 characters,
// verified by the check in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because my laptop updated itself at 2am and spent the morning apologizing in 47 languages.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
