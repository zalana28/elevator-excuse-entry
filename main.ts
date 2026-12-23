// Elevator excuse entry — one line, first person, the machine talks.
//
// Draft candidates I worked through before picking:
//  1. "I stopped between 3 and 4 because the man from 7 pressed both
//     arrows again, and I refuse to reward a man who won't commit."
//     -> decent grudge, but "both arrows" needs a beat to parse and
//        the punchline lands soft; commitment joke is a bit generic.
//  2. "I'm not broken, I'm protesting: floor 6 keeps holding my doors
//     for his dog, and his dog has never once thanked me."
//     -> dog detail is cute, but the elevator sounds whiny rather
//        than petty, and "protesting" gives away the joke too early.
//  3. "I stopped between floors because the woman on 8 pressed 8,
//     then 7, then 8 again, and I need a moment to process that
//     betrayal."
//     -> "process that betrayal" is funny, but the setup is just
//        button-pressing, which every elevator joke already uses.
//  4. "I didn't break down between 4 and 5 — I'm on strike until the
//     tenant on 5 stops ringing my alarm button like it's a doorbell
//     for his takeout."
//     -> strongest bones: specific floors, a specific tenant, a
//        specific abuse (alarm button as doorbell), and the excuse
//        reframes a breakdown as a labour dispute. "for his takeout"
//        is extra garnish though; it explains a joke that already
//        landed, and it pushes the line toward the character limit.
//
// Edit reasoning for the final line:
//  - Keep the denial opening ("I didn't break down") because the
//    brief asks for an excuse, and a defensive machine is funnier
//    than a confessing one.
//  - "on strike" is the turn: it converts a malfunction into a
//    choice, which is the whole comic premise in two words.
//  - Cut "tenant" to "guy" — shorter, more contemptuous, and the
//    elevator clearly does not respect him enough for a formal noun.
//  - Cut "ringing ... like it's a doorbell for his takeout" down to
//    "using my alarm button as his personal doorbell": "personal"
//    carries the entitlement, and ending on "doorbell" puts the
//    silliest word last, where a punchline belongs.
//  - Semicolon instead of em dash: this elevator is deadpan, not
//    dramatic. Flat punctuation, petty content.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I didn't break down between 4 and 5; I'm on strike until the guy on 5 stops using my alarm button as his personal doorbell.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `entry must be 1-160 characters, got ${line.length}`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
  // Brief forbids wrapping the whole line in quotes; the elevator
  // speaks for itself, it is not being quoted by anyone.
  if (/^["'“”].*["'“”]$/.test(line)) {
    throw new Error("entry must not be wrapped in quotes");
  }
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
