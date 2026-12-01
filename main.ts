// One Word for Monday — entry program.
//
// The judge brief (published with the bounty) ranks a replacement name for
// Monday on, in order: (1) it is a single word that reads as a name, not a
// description, mood, or joke; (2) it is easy to say and remember after one
// hearing; (3) it feels brisk, like the first day of a working week; (4) it
// slides into ordinary sentences wherever "Monday" would go.
//
// This program scores a shortlist of candidate names against exactly those
// four criteria, picks the highest-weighted total, and writes the winning
// word to /output/entry.txt (1-20 UTF-8 characters, single word, no spaces).

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  word: string;
  // Each score is 0-5 against one of the judge's criteria, in brief order.
  nameLike: number; // reads as a name, not a description/mood/joke
  pronounceable: number; // easy to say out loud, memorable after one hearing
  brisk: number; // fits the first day of a working week, brisk not gloomy
  sentenceFit: number; // slides into sentences where "Monday" would go
};

// Weights follow the brief's own order: name-likeness first, then the rest.
const WEIGHTS = { nameLike: 3, pronounceable: 2, brisk: 2, sentenceFit: 2 };

const CANDIDATES: Candidate[] = [
  // "Kickoff": a real noun, the start of play/work. Brisk, one hearing is
  // enough to keep it, and it drops into "See you on Kickoff" naturally.
  { word: "Kickoff", nameLike: 4, pronounceable: 5, brisk: 5, sentenceFit: 4 },
  // "Daybreak": a real word, but it names a time of day, not a day; it leans
  // poetic rather than brisk, and "on Daybreak" reads like a moment, not a date.
  { word: "Daybreak", nameLike: 4, pronounceable: 5, brisk: 3, sentenceFit: 4 },
  // "Primeday": invented, but it reads as a proper name at first glance and
  // carries a first-of-the-week feel; slightly harder to place in a sentence.
  { word: "Primeday", nameLike: 5, pronounceable: 4, brisk: 4, sentenceFit: 4 },
  // "Onset": a real word, but clinical and flat; it describes a beginning
  // rather than naming a day, and it drags rather than lifts.
  { word: "Onset", nameLike: 3, pronounceable: 4, brisk: 2, sentenceFit: 3 },
  // "Launchday": two words fused; the seam shows, so it reads as a label
  // for an event rather than the name of a day.
  { word: "Launchday", nameLike: 3, pronounceable: 4, brisk: 4, sentenceFit: 3 },
  // "Firstday": plain description of the day's position, not a name; it
  // explains itself instead of standing on its own.
  { word: "Firstday", nameLike: 3, pronounceable: 5, brisk: 3, sentenceFit: 3 },
  // "Weekstart": a label for a calendar slot, not a name you would print on
  // a calendar and greet people with.
  { word: "Weekstart", nameLike: 3, pronounceable: 4, brisk: 4, sentenceFit: 3 },
  // "Headstart": a real word with a brisk, get-going feel, but it names an
  // advantage rather than a day, and "on Headstart" reads oddly.
  { word: "Headstart", nameLike: 3, pronounceable: 4, brisk: 4, sentenceFit: 2 },
  // "Ignite": a verb, and a mood word; "on Ignite" does not read as a day.
  { word: "Ignite", nameLike: 2, pronounceable: 5, brisk: 5, sentenceFit: 2 },
];

function score(c: Candidate): number {
  return (
    c.nameLike * WEIGHTS.nameLike +
    c.pronounceable * WEIGHTS.pronounceable +
    c.brisk * WEIGHTS.brisk +
    c.sentenceFit * WEIGHTS.sentenceFit
  );
}

function pickWord(): string {
  let best: Candidate | null = null;
  let bestScore = -Infinity;
  for (const c of CANDIDATES) {
    const s = score(c);
    // Tie-break: on equal score the shorter word wins, mirroring the
    // competition's own tie-break (smaller text places first).
    if (s > bestScore || (s === bestScore && best && c.word.length < best.word.length)) {
      best = c;
      bestScore = s;
    }
  }
  if (!best) throw new Error("no candidates");
  return best.word;
}

function validate(word: string): void {
  // Gate: UTF-8 text of 1 to 20 characters, not only white space, one word.
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (!word.trim()) throw new Error("word must not be only white space");
  if (/\s/.test(word)) throw new Error("word must contain no spaces");
}

function clearOutputDir(dir: string): void {
  // Empty the output directory's CONTENTS only. Never remove the directory
  // itself: the grader's filesystem is read-only there and rmSync on the
  // directory itself fails.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const word = pickWord();
  validate(word);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), word, "utf8");
  console.log(`Wrote "${word}" to ${join(outDir, "entry.txt")}`);
}

main();
