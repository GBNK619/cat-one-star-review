// One-star review written by the cat: writes the director-chosen line
// to entry.txt, exactly as given.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const review =
  "One star. The human opened the food bag three seconds late and the bowl was only 94 percent full.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote entry.txt (${review.length} chars)`);
