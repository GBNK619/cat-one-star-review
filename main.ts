// One-star review written by the cat: writes the director-chosen line
// to entry.txt, exactly as given.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const review =
  "One star. The human opened the food bag three seconds late and the bowl was only 94 percent full.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");

// Read-back validation: the file on disk must equal the line and stay
// inside the 1 to 130 character gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== review) {
  throw new Error("entry.txt does not match the review line");
}
if (written.length < 1 || written.length > 130) {
  throw new Error(`entry.txt length ${written.length} is outside 1-130 chars`);
}
console.log(`wrote entry.txt (${review.length} chars)`);
