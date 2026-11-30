// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-2300). Node 22, standard library only.
//
// The entry itself is the four quote posts on X, listed in POSTS.json at the
// repository root. This program only copies POSTS.json into the output
// directory, which is all the harness asks it to do: the house reads the
// posts' reposts, quotes and likes from X and scores them there.
//
// The grader runs `node /bot/main.ts` with a working directory that is not
// the repository, so the input path is resolved from this file's own URL
// instead of the current working directory. MAKEFUN_OUTPUT_DIR stands in for
// /output when the program is run outside the grader.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(repoDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}
