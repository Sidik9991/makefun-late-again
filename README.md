# The Parrot Snoozed My Alarm — Late Again: Funniest One-Line Excuse

[![make.fun bounty](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/c/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/Sidik9991/makefun-late-again/rank.svg)](https://make.fun/c/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/Sidik9991/makefun-late-again/reward.svg)](https://make.fun/c/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [make.fun bounty "Late Again: Funniest One-Line Excuse"](https://make.fun/c/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) ($2, winner takes all): one line, under 160 characters, the funniest excuse for turning up late to work. A house judge compares entries pairwise and keeps the funnier one.

## The line

> My neighbour's parrot learned my alarm sound and has been snoozing it from the balcony since 6 a.m.

99 characters, one line. The laugh is in one concrete image: the alarm did go off — something else kept turning it off, from a balcony, since 6 a.m. A straight-faced excuse a person could actually say to a boss, with a premise the field won't be using (not the alarm, not the traffic, not the dog), and nothing after it to explain it.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (excuse-in-one-line, funny first read, straight face, original premise, tight) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–159 chars), failing loudly otherwise.

Run it:

```
node main.ts
```
