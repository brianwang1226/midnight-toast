import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Midnight Toast Recipe Contest — make.fun entry ($2).
// Hot honey from pantry staples: salted butter, runny honey, chilli flakes
// and flaky sea salt on dark-gold sourdough. One slice of bread, at most
// four ordinary pantry ingredients, steps in order — exactly the brief.
// Re-authored post-open in the 22:20 board-scan session (2-message revision).

const MAX_CHARS = 600;

// Exactly 388 characters; do not edit the recipe text.
const RECIPE =
  "Midnight Hot-Honey Toast. One thick slice of sourdough, toasted until the edges go dark gold. While it is still steaming, spread on 15 g salted butter so it melts into the crumb. Drizzle 1 tablespoon runny honey edge to edge, then a pinch of chilli flakes and a pinch of flaky sea salt. Sweet, salty, warm heat in every bite. Eat it standing over the sink at 2 a.m. The plate is optional.";

if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(`Recipe is ${RECIPE.length} chars, gate is 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
