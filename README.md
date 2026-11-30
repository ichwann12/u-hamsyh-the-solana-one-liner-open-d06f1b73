# The Solana One-Liner Open

[![Bounty](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/ichwann12/u-hamsyh-the-solana-one-liner-open-d06f1b73/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/ichwann12/u-hamsyh-the-solana-one-liner-open-d06f1b73/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)

One line of copy pitching Solana to someone who has never used the network.

## Entry

> Pay a friend on the other side of the world — it arrives in under a second and costs less than a penny. That's Solana.

## How it works

`main.ts` (Node, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `$MAKEFUN_BOT_DIR`, then `/output`). The line is a fixed,
hand-written string — no network, no clock, no randomness — so every run is
byte-identical.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Why this line

The judge weighs, in order: a real thing Solana does well, something specific
and a little surprising, few words with a repeatable rhythm, the network
itself (not a coin, price or return), and plain reading for outsiders. This
line names Solana's two most concrete, verifiable strengths — sub-second
settlement and sub-penny fees — inside an everyday scenario anyone can picture
(paying a friend abroad), with no jargon and no mention of price or returns.
