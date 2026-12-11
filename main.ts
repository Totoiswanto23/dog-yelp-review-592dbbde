// A dog's one-line Yelp review of living with its owner.
// One specific household detail (the half-eaten slipper) carries the joke;
// the rating, the complaint and the reason to come back all fit in one line.
// Writes exactly one line (max 199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star: he ate half my slipper, then blamed ME for the chew marks. Five stars for the belly rubs, though. I'll be back — mostly for the snacks and the warm laundry pile.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${review.length} chars`);
