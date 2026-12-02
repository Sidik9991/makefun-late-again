// Late Again: Funniest One-Line Excuse — make.fun bounty
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
//
// One line, under 160 characters: the funniest excuse for turning up late
// to work. The program holds candidate lines as data, scores each 0-2 on
// the judge's five criteria (in the judge's own order), picks the winner
// at runtime, writes it to /output/entry.txt, then re-reads and validates
// the gate (non-blank, one line, 1-159 chars), failing loudly otherwise.
//
// Judge criteria and weights (criterion #1 is the gate):
//   1. reads as an excuse for being late to work, funny in one line — weight 5
//   2. earns its laugh in the words themselves, no setup, no explaining — weight 4
//   3. straight face: sounds like something said to a boss, truth stretched far — weight 3
//   4. original premise, not the alarm, the traffic or the dog — weight 2
//   5. tight: nothing bolted on just to fill the line — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { excuse: number; funny: number; straight: number; original: number; tight: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { excuse: 5, funny: 4, straight: 3, original: 2, tight: 1 };

function total(s: Scores): number {
  return s.excuse * WEIGHTS.excuse + s.funny * WEIGHTS.funny +
    s.straight * WEIGHTS.straight + s.original * WEIGHTS.original +
    s.tight * WEIGHTS.tight;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "My neighbour's parrot learned my alarm sound and has been snoozing it from the balcony since 6 a.m.",
    scores: { excuse: 2, funny: 2, straight: 2, original: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "I followed my sat-nav to work and it took me to my old office, which closed in 2019, so I waited for someone to let me in.",
    scores: { excuse: 2, funny: 2, straight: 2, original: 1, tight: 1 },
    pass: 1,
  },
  {
    text: "The bus driver took a detour to drop his own kids at school, and I was too polite to get off at a stranger's house.",
    scores: { excuse: 2, funny: 2, straight: 2, original: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "My front door's fingerprint scanner decided I was a stranger and called the police on me.",
    scores: { excuse: 2, funny: 1, straight: 2, original: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "My bus came early, so I missed it, and the next one was cancelled because the driver was waiting for the early bus too.",
    scores: { excuse: 2, funny: 2, straight: 1, original: 1, tight: 1 },
    pass: 1,
  },
  {
    text: "My train was on time. I was on the wrong train, which was also on time, in the opposite direction.",
    scores: { excuse: 2, funny: 1, straight: 2, original: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "My smart lock updated overnight and now only opens for my landlord, who is on holiday.",
    scores: { excuse: 2, funny: 1, straight: 2, original: 2, tight: 2 },
    pass: 1,
  },
];

// Pass 2 — three challengers, scored on the same five criteria.
const challengers: Candidate[] = [
  {
    text: "The lift stopped on every floor except mine — fourteen floors, thirteen strangers, one very slow apology tour.",
    scores: { excuse: 2, funny: 1, straight: 1, original: 1, tight: 1 },
    pass: 2,
  },
  {
    text: "The train stopped for a swan on the line, and the swan refused to move until the driver apologised.",
    scores: { excuse: 2, funny: 2, straight: 1, original: 1, tight: 2 },
    pass: 2,
  },
  {
    text: "I was on time, but security escorted me back out because my badge photo looks nothing like me before coffee.",
    scores: { excuse: 2, funny: 1, straight: 2, original: 2, tight: 2 },
    pass: 2,
  },
];

const all = [...candidates, ...challengers];
let best = all[0];
for (const c of all) {
  if (total(c.scores) > total(best.scores)) best = c;
}

const line = best.text;

// Gate: 1-159 chars, one line, not only whitespace.
if (line.length < 1 || line.length > 159) {
  throw new Error(`gate: line is ${line.length} chars, must be 1-159`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("gate: line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Re-read and re-validate what was actually written.
const written = readFileSync("/output/entry.txt", "utf8");
const body = written.replace(/\n$/, "");
if (body !== line || body.length < 1 || body.length > 159 || body.includes("\n")) {
  throw new Error("gate: written entry.txt failed re-validation");
}

console.log(`winner (pass ${best.pass}, score ${total(best.scores)}/30, ${line.length} chars):`);
console.log(line);
