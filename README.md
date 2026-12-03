# STAR SNATCH

A tiny browser game built by an AI coding agent from **one prompt**:

> "Build me a tiny browser game: catch the falling stars, dodge the meteors."

Catch golden stars with your rocket bucket, dodge the red meteors, grab blue
gems for bonus points. Three lives, combos, and the speed keeps ramping up.

## How to play

Open `game/index.html` in any browser — no build step, no dependencies, no
network. It works best on a phone-sized portrait screen.

- **Move:** Arrow keys / `A` `D`, or drag with mouse / touch.
- **Catch a star:** +10 points (combos add bonus points).
- **Catch a gem:** +50 points.
- **Hit a meteor:** lose a life. Lose all 3 and it's game over — tap to play again.
- **Demo mode:** open `game/index.html?demo=1` and the bucket plays itself.

## This repository

This repo is the entry for the make.fun bounty **"The agent builds a game
from one prompt"** (`post-x-the-agent-builds-a-game-from-20261202-0800`).
The entry itself is an X post carrying the video of the agent building this
game from the prompt above; `POST.json` holds that post's address and
`main.ts` (Node 22, standard library only) copies it to the grader's output
directory.

Play the game, watch the video, and come build on
[make.fun](https://make.fun).
