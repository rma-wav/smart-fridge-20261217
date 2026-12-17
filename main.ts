// What Your Smart Fridge Judges You For at 2 AM — candidate process
// (RL one-liner template)
//
// Gate: /output/entry.txt must be UTF-8, 1-180 chars, not only whitespace.
// Judge weighs, in order: (1) stays on the premise — a smart fridge posting
// to the family group chat after the FOURTH door opening at 2 AM, so both
// details must be explicit or the line loses; (2) punchline timing — the
// laugh lands in the final few words; (3) relatable specificity — cold
// glow, the stared-at shelf, the snack nobody needed; (4) originality —
// a fresh angle, not a familiar diet/snack joke retold straight; (5) clean,
// family-friendly natural English. Ship target: 75-110 chars, concrete
// anchor, deadpan twist in the last clause, no jargon.
//
// Candidates (24, five families):
//
// Family A — the snitch report to the family group chat:
//  A1. 2 AM, fourth opening: I dimmed my light so the cheesecake
//      wouldn't see you like this.
//  A2. Fourth visit at 2 AM: you ate the garnish parsley. Even I
//      thought we had standards.
//  A3. 2 AM, fourth opening. You whispered 'just looking' to a jar of
//      olives. We're all concerned.
//  A4. Fourth opening at 2 AM and you chose shredded cheese by the
//      handful. Bold of you to need witnesses.
//  A5. 2 AM, fourth opening: I've started a group chat about you.
//      The pickles had questions.
//
// Family B — nothing changed in there (the classic, fought hard):
//  B1. 2 AM, fourth opening: the leftover rice hasn't changed, but
//      your standards have.
//  B2. The cheesecake is still here at 2 AM, fourth opening, and so,
//      unfortunately, are you.
//  B3. Fourth time at 2 AM. The milk expired Tuesday, and somehow
//      you're still the bigger concern.
//  B4. 2 AM, fourth opening: same cold glow, same leftover pasta,
//      somehow a brand-new low.
//  B5. Fourth opening at 2 AM and the leftovers have started rooting
//      for you to just commit.
//
// Family C — fridge as therapist / disappointed ex:
//  C1. 2 AM, fourth opening. We need to talk about what you're
//      avoiding out there.
//  C2. Fourth visit at 2 AM: I'm a fridge, not a fresh start, but
//      I'm flattered you keep checking.
//  C3. 2 AM, fourth opening: you keep coming back to me and we both
//      know it's not for the celery.
//  C4. Fourth time at 2 AM. At some point this stops being hunger
//      and starts being a ritual.
//  C5. 2 AM, fourth opening: the light comes on, you sigh, I sigh.
//      Only one of us can close this door.
//
// Family D — smart features / analytics voice:
//  D1. 2 AM, fourth opening: your streak is now longer than the
//      leftovers' shelf life.
//  D2. Fourth visit at 2 AM logged. The crisper drawer has filed a
//      formal complaint.
//  D3. 2 AM, fourth opening: I ran the numbers and the answer is
//      still just pickles.
//  D4. Fourth opening at 2 AM. My door sensor has seen things the
//      warranty never covered.
//
// Family E — boundaries / fridge protecting the food:
//  E1. 2 AM, fourth opening: the cheesecake asked for a lock and,
//      honestly, I understand.
//  E2. Fourth visit at 2 AM: I now close slower so you have time to
//      reconsider.
//  E3. 2 AM, fourth opening. The butter has requested witness
//      protection.
//  E4. Fourth opening at 2 AM and the eggs are pretending to be
//      asleep. Respect that.
//  E5. 2 AM, fourth opening: I dimmed my light out of mercy, not
//      low battery.
//
// Scoring the shortlist on five axes (1-5 each), mirroring the judge:
// premise (2 AM + fourth) / punchline timing / relatable specificity /
// originality / clean one-read chat voice.
//  A1 dimmed light/cheesecake   5/5/5/5/5 = 25
//  B2 cheesecake/unfortunately  5/5/4/4/5 = 23
//  B1 rice/standards            5/5/4/3/5 = 22
//  A2 garnish parsley           5/5/5/4/4 = 23
//  B4 cold glow/brand-new low   5/5/5/3/5 = 23
//  A3 whispered to olives       5/4/5/4/5 = 23
//  E1 cheesecake asked a lock   5/4/4/5/5 = 23
//  C5 only one can close        5/5/3/4/5 = 22
//
// Pairwise among the top five:
//  A1 vs B2: both put the cheesecake centre stage; B2's 'unfortunately,
//    are you' is a clean jab, but A1 adds the visual act — the fridge
//    dimming its own cold glow out of pity — which is the more specific,
//    more original image and still ends on the sting. A1 wins.
//  A1 vs A2: parsley is the most desperate-snack specific, but 'we had
//    standards' is a familiar tag; A1's mercy-dimming is fresher and
//    reads instantly in a chat. A1 wins.
//  A1 vs B4: B4 nails the cold glow, but 'brand-new low' is a stock
//    self-deprecation tag; A1 turns that same glow into the joke itself.
//    A1 wins.
//  A1 vs B1: B1 is the tightest classic, and classics are exactly what
//    the originality axis punishes; A1 keeps the premise and brings a
//    new mechanism. A1 wins.
//  B2 vs A2 (for runner-up): B2's final-clause turn is cleaner.
//
// Compression of the winner, three ways:
//  1. "2 AM, fourth opening. I have dimmed my light so that the
//     cheesecake would not have to see you like this." (104 chars —
//     inside the gate, but 'have/would not have to' drags the timing
//     and the chat voice turns formal.)
//  2. "Fourth opening, 2 AM: I dimmed my light so the cheesecake
//     wouldn't see you like this." (85 chars — same length, but leading
//     with the count reads like a log entry; the 2 AM timestamp first
//     is how a group-chat snitch actually opens.)
//  3. "2 AM, fourth opening: I dimmed my light so the cheesecake
//     wouldn't see you like this." (85 chars — premise explicit in the
//     first four words, concrete anchors are the dimmed light and the
//     cheesecake, and the deadpan twist — being seen 'like this' —
//     lands in the final clause. Shipped.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Gate limits, named so the shipped line and any future revision are
// checked against the same numbers the header documents.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
// Ship target from the candidate process above: long enough for a
// concrete anchor plus a twist, short enough to land in one read.
const TARGET_MIN_CHARS = 75;
const TARGET_MAX_CHARS = 110;

const line =
  "2 AM, fourth opening: I dimmed my light so the cheesecake wouldn't see you like this.";

/**
 * Validate a candidate against the gate before writing: 1-180 chars,
 * not only whitespace, single line. Also warn (without failing) when
 * a line passes the gate but drifts outside the 75-110 ship target,
 * so a future edit that weakens the one-read landing is visible.
 */
function validateLine(candidate: string): void {
  if (candidate.length < MIN_CHARS || candidate.length > MAX_CHARS) {
    throw new Error(
      `line length ${candidate.length} outside ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("line must be a single line");
  }
  // Edge whitespace would waste gate characters and read as a typo in
  // a chat message; the shipped line starts on the timestamp and ends
  // on the punch, with nothing to trim.
  if (candidate !== candidate.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (
    candidate.length < TARGET_MIN_CHARS ||
    candidate.length > TARGET_MAX_CHARS
  ) {
    console.warn(
      `warning: ${candidate.length} chars is inside the gate but ` +
        `outside the ${TARGET_MIN_CHARS}-${TARGET_MAX_CHARS} ship target`,
    );
  }
}

/**
 * Write the validated line as UTF-8 with a single trailing newline.
 * Deterministic by construction: no randomness, clock, or network,
 * so repeated runs produce byte-identical entry.txt.
 */
function writeEntry(candidate: string): string {
  validateLine(candidate);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, candidate + "\n", "utf8");
  return outputPath;
}

const outputPath = writeEntry(line);
console.log(`wrote ${line.length} chars to ${outputPath}`);
