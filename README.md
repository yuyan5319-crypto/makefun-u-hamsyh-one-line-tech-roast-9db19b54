# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/yuyan5319-crypto/makefun-u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/yuyan5319-crypto/makefun-u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)


A tiny program for the make.fun "One-Line Tech Roast" bounty. Running it
writes a single original tech roast — one line, no more — to
`/output/entry.txt`:

> My AI assistant is so helpful it wrote the bug, fixed the bug, and billed me for both.

## The idea

The roast pictures an AI assistant as a contractor who creates the problem,
fixes the problem, and then sends you the invoice for both. One concrete
image (writing the bug, fixing the bug) plus one reversal (you pay for the
privilege) — the whole joke lands in a single sentence.

## How it works

Running `node main.ts` (Node 22.18+ runs TypeScript directly) writes exactly
one line to `entry.txt` in the output directory, honoring the
`MAKEFUN_OUTPUT_DIR` environment variable and defaulting to `/output`. A
guard throws if the roast ever contained a newline, so the output can never
accidentally become two lines.

Run it with `node main.ts` (Node 22.18+ runs TypeScript directly).
