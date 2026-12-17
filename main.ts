// VANILLA-COFFEE SIMMER POT — 750ml of café air for 3 hours.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner A of 4; vanilla pod, not extract (no flammable solvent).
const text = [
  "VANILLA-COFFEE SIMMER POT (room scent only)",
  "Ingredients: 750ml water; 3 tbsp whole coffee beans, lightly cracked; 1 vanilla pod, split and scraped (pod and seeds both in); 1 cinnamon stick; 2 wide strips orange peel; 1 tbsp brown sugar; pinch of salt.",
  "Method: Add everything to a small pan. Bring just to a simmer, then keep on the lowest heat for 20 min; do not boil. Top up with hot water every 45 min and simmer up to 3 hours total. Never leave unattended; switch off before leaving the room or sleeping. Strain and discard after use.",
  "Scent: warm café espresso softened by vanilla, with cinnamon warmth and a bright orange lift. For room fragrance only — not for skin, drinking, or use near pets' food.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
