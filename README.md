# NEON VOID

[![make.fun 路 best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/GITLXR/neon-void-arcade-game/rank.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/GITLXR/neon-void-arcade-game/reward.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)

Fly a lone interceptor through the Eclipse Belt. Three drone formations share the sky: Wraiths peel off in arcs, Mantises weave across your path, and armored Bastions fire paired shots. Clear every drone to advance. Each wave brings more ships and higher speeds, and every fifth wave has elite armor.

| Action | Control |
| --- | --- |
| Start | Enter or left click |
| Move | Arrow keys, WASD, or move the mouse |
| Fire | Hold Space or the left mouse button |
| Pause / resume | P |
| Mute / unmute effects | M |
| Restart after game over | Enter or left click |

You start with three ships. Every fourth kill releases a pickup. Fly over it to activate spread shot, shield, or rapid fire for nine seconds. The bottom of the flight display shows remaining power-up time.

## Run locally

From the workspace root, run `node serve.ts` with Node 22.18 or later, then open `http://localhost:8080`. All art is drawn on canvas and the oscillator effects are synthesized in the browser.

For repeatable stills, append `?shot=start&seed=1`, `?shot=play&seed=1`, or `?shot=end&seed=1` to the local address. Open the address without a query for the animated title and a fresh game.
