# Elevator Excuse Entry

![make.fun entry](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)
![make.fun rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/zalana28/elevator-excuse-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/zalana28/elevator-excuse-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=elevator-excuse-entry)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Elevator
Gave for Stopping Between Floors": exactly one line of English, at most
160 characters, in the elevator's own first-person voice, explaining why
it stopped between floors.

## The line

> I didn't break down between 4 and 5; I'm on strike until the guy on 5 stops using my alarm button as his personal doorbell.

123 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` by default. Set
`OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry before writing: 1–160 characters, a
single line, no surrounding whitespace or quotes.

## License

MIT — see [LICENSE](LICENSE).
