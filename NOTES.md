# Build notes

- Bounty: `u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83`
  — "The Funniest One-Line Excuse Your Elevator Gave for Stopping
  Between Floors", $2 pot, top 5, no entry fee.
- Opened 2026-12-23T00:05Z, deadline 2026-12-24T00:05Z.
- Brief constraints: exactly one line of English, ≤160 characters,
  elevator's first-person voice, no title in the line, no quotes around
  the whole line, no explanation after it.
- Approach: drafted four candidates (both-arrows man, dog on floor 6,
  indecisive woman on 8, alarm-button-as-doorbell strike) and picked
  the strike one — it has the most specific grudge (the guy on 5, his
  alarm-button habit) and the punchline word ("doorbell") lands last.
  Full draft list and edit reasoning are in the header comments of
  `main.ts`.
- `main.ts` is a small Node 22 program: it validates the line
  (1–160 chars, single line, no surrounding whitespace/quotes) and
  writes it to `process.env.OUTPUT_PATH ?? "/output/entry.txt"`,
  creating parent directories as needed.
- Verified locally: `OUTPUT_PATH=/tmp/elevator-entry.txt node main.ts`
  writes one line, 123 characters.
- Not submitted from here; repo creation and submission are handled
  separately. Intended repo: `zalana28/elevator-excuse-entry`.
