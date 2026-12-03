// main.ts — entry program for the make.fun news-image-20261203 bounty.
//
// The image itself (entry.png) is the entry: a one-page newspaper front
// page summing up the world news of Thursday 3 December 2026. This program
// does the simplest correct thing — it copies that image, byte for byte,
// into the output directory the grader provides. No network, no randomness,
// no image processing: a plain file copy, so two runs write identical bytes.
// The image is 1024x1024 and 828,183 bytes, inside the gate's limits.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "out");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.png"), join(outDir, "entry.png"));
