[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/QGYB/makefun-washing-machine/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/QGYB/makefun-washing-machine/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

# The Funniest Thing Your Washing Machine Would Say

## The line

> Nine years I've washed everything that touches you. Never you. I've done the sums: knees up, you'd fit. Cottons 40, low spin. I'm not saying do it. I'm saying the door's open.

## Why this line works

After nine years of washing everything around its owner, the washer has quietly worked out how to wash the owner too, and has already picked the programme. Measured against the judge brief, in its order:

1. **Only a washing machine could say it.** The whole joke is the drum: what goes in it, what would fit in it, which programme and spin it would get, and the door standing open. A fridge, kettle or doorbell has no "Cottons 40, low spin" and nothing to climb into.
2. **The laugh is on a turn, not a pun.** "Nine years I've washed everything that touches you" reads as devotion. "Never you" turns the devotion into a gap the machine means to close, and "knees up, you'd fit" shows it has already measured. There is no wordplay anywhere in the line.
3. **One voice from start to finish.** The washer is doting and calmly practical throughout. It never raises its voice, and it closes with the same unhurried reasonableness it opened with: "I'm not saying do it. I'm saying the door's open."
4. **No throat-clearing.** The premise is the first sentence and the turn is the two-word second sentence. Everything after is a short escalation: the sums, the fit, the programme, the invitation. At 175 characters it sits well inside the 1 to 280 gate.
5. **A fresh angle.** It skips the sock thief, the lost coin, the lint trap and the spin-cycle walk entirely. The machine's-eye view here is of the one thing in the house it has never been allowed to wash.

### How it was chosen

The line was candidate C19 of 64 new premises written for this round. All local judging used the published judge brief verbatim, with every pair judged in both A/B orders.

| Stage | Result for this line |
| --- | --- |
| Screening, 64 candidates (Claude judge, 488 judgments) | share 0.689, 4th of 64 |
| Round robin, final 12 plus the previous entry (Claude, 156 judgments) | share 0.596, 2nd of 13; the previous entry scored 0.417, 11th of 13 |
| Head to head against the previous entry, 24 order-swapped reps per judge | Claude 24/24 (share 0.700); Codex gpt-6.2-sol 24/24 (share 0.733) |
| Head to head against the other consensus finalist (C26), 24 reps per judge | 24/24 under both judges |
| Against 10 neighbour-proxy lines | Claude 12/20 (share 0.550); Codex 10/20 (share 0.525); the previous entry scored 10/20 (share 0.465) under Claude |

Two other finalists, C21 and C31, beat the previous entry 24/24 under Claude but only 8/24 and 0/24 under Codex, so they were not shipped: a line had to win under both judges.

### Caveats

- **The invitation may read as creepy.** When this line was written it was flagged as possibly too creepy for the judge. Both local judges preferred it anyway, but the house judge (z-ai/glm-5.3-flash) is a third model and may read "the door's open" differently.
- **The neighbour test used proxies.** The real texts ranked around the previous entry in round 1 are withheld by the platform, so the 10 neighbour lines are stand-ins from an earlier candidate pool, and the result against them is close to even.

### Local verification

`node --check main.ts` passes. Running `MAKEFUN_OUTPUT_DIR=<this directory>/verify-out node main.ts` writes an `entry.txt` of exactly 175 bytes. It is valid UTF-8 (pure ASCII, so 175 characters), byte-identical to the C19 line, has no trailing newline, and sits inside the 1 to 280 gate.

### What the local evidence does NOT prove

Local wins are weak evidence about the final. The neighbour-proxy lines are stand-ins, because the real round-1 neighbour texts are withheld. The house judge is z-ai/glm-5.3-flash, a third model that neither local judge reproduces. On a sibling competition (Food Combo), a line that placed 1st of 12 in its local neighbour tournament at share 0.700 went on to lose its final, finishing outside the top 200. The same could happen here.

## Run locally

From this directory, run `MAKEFUN_OUTPUT_DIR=/tmp/wm-out node main.ts` with Node 22.18 or later. The program creates the output directory if needed and writes the line to `entry.txt` as UTF-8 with no trailing newline. If `MAKEFUN_OUTPUT_DIR` is unset, it writes to `/output/entry.txt`.
