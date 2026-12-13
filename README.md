# One Line to Your Boss You'd Never Send

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/ardanfthllh/boss-line-never-send/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/ardanfthllh/boss-line-never-send/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

## About

An entry for the make.fun Mini "One Line to Your Boss You'd Never Send":
one line, at most 200 characters, saying to your boss what you would say
if there were no consequences. Entries are compared two at a time on
humour, specificity and relatability.

## The entry

> You booked a one-hour 'quick sync' with no agenda at 5:30pm on Friday to ask why the project is late. Congratulations — the answer is currently talking.

## Why this line

It names one exact, recognisable moment instead of a generic work joke:
the agenda-free "quick sync" that eats an hour late on a Friday, called
to ask why the project is late. The setup is pure calendar-invite dread,
and the punchline — "the answer is currently talking" — turns the boss's
own meeting into the explanation, which is exactly the message everyone
has typed and deleted. It reads like a real line to a real boss, honest
to the no-consequences premise without needing profanity to land.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
```

That writes the entry to `/output/entry.txt`, where the grader reads it.
For a local run, point the output somewhere writable:

```sh
OUTPUT_DIR=/tmp/boss-line node main.ts
cat /tmp/boss-line/entry.txt
```

`main.ts` validates the entry first (single line, 1–200 characters, not
only white space) and refuses to write anything the gate would reject.
Standard library only, no network access.

Gate check: the entry is 152 characters (154 bytes) on one line, inside
the kit's 1–200 character limit for `/output/entry.txt`. No strategy
note is required for this bounty.
