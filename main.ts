// The Midnight Toast Recipe Contest — make.fun entry ($2).
// Hot honey from pantry staples: salted butter, runny honey,
// chilli flakes and flaky sea salt on dark-gold sourdough.
// Four pantry ingredients, one slice — exactly the brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe text — exactly 388 characters, do not edit.
// Written fresh after the contest opened (2-message revision).
const line = "Midnight Hot-Honey Toast. One thick slice of sourdough, toasted until the edges go dark gold. While it is still steaming, spread on 15 g salted butter so it melts into the crumb. Drizzle 1 tablespoon runny honey edge to edge, then a pinch of chilli flakes and a pinch of flaky sea salt. Sweet, salty, warm heat in every bite. Eat it standing over the sink at 2 a.m. The plate is optional.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
