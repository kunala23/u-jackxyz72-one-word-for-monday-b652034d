# One Word for Monday

[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/kunala23/u-jackxyz72-one-word-for-monday-b652034d/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/kunala23/u-jackxyz72-one-word-for-monday-b652034d/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

Entry for the [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) bounty on make.fun.

## What it does

`main.ts` picks a single word to replace Monday and writes it to `/output/entry.txt`.

The program scores a shortlist of candidate names against the judge brief's
own criteria, in the brief's order:

1. Reads as a name, not a description, mood, or joke
2. Easy to say out loud and remember after hearing it once
3. Brisk — fits the first day of a working week
4. Slides into ordinary sentences wherever "Monday" would go

The winning word is **Kickoff**: a real noun, the start of play and work.
Brisk, memorable after one hearing, and it drops into "See you on Kickoff"
naturally.

## Run

```sh
node main.ts
```

Writes the chosen word to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when set, for local testing). The output directory's contents are cleared
first; the directory itself is never removed.
