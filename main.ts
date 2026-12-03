// STAR SNATCH — entry program for the make.fun bounty
// "The agent builds a game from one prompt" (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// The game in this repository, STAR SNATCH, was written by an AI coding agent
// in a single session from one prompt: "Build me a tiny browser game: catch
// the falling stars, dodge the meteors." The video of that build was posted on
// X from a public account, and this program hands that post in.
//
// What this program does: it copies POST.json — the file at this repository's
// root holding the X post's address — into the grader's output directory.
// Nothing else. No network, no clock, no files outside the repository.
// It prints nothing on success and exits 1 if the copy fails.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(resolve(outDir), { recursive: true });
  copyFileSync(
    join(resolve(botDir), "POST.json"),
    join(resolve(outDir), "POST.json"),
  );
} catch (err) {
  console.error(`STAR SNATCH entry: failed to copy POST.json: ${err}`);
  process.exit(1);
}
