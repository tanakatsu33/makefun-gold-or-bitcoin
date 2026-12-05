import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const ENTRY =
  "Gold, one year out: central banks buy it by the tonne while Bitcoin still trades like a mood. I take the metal with a real bid under it.";

// Count Unicode code points, not UTF-16 code units.
const charCount = [...ENTRY].length;
if (charCount > MAX_CHARS) {
  throw new Error(`Entry too long: ${charCount} > ${MAX_CHARS} characters`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
