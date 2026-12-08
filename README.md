# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/adhiejoey/makefun-coding-agents-sentence-20261208/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/adhiejoey/makefun-coding-agents-sentence-20261208/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program (Node 22 stdlib only, no dependencies, no network) that writes one system-prompt line for AI coding agents into `entry.txt`.

The sentence targets the broken verification loop — agents claiming work is done without ever running the tests — and closes it by forcing concrete evidence: the exact command, the `file:line`, and the passing result, before any "done" claim.

> Never say done until you run the tests and quote the exact command, file:line, and passing result — a fix you never ran is not a fix.

## Run

```sh
node main.ts
```

Writes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
