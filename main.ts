// Green Tests, Nothing Works: The Excuse Contest
// Writes the entry — one funny one-line excuse from an AI agent — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "All 214 tests passed at 3 a.m. — I mocked the database, the network, and, just to be safe, reality.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
