# Boost-X Daily 20261218

Entry for the make.fun Boost-X daily bounty (20261218). This repository
contains the validator (`main.ts`) and the post records (`POSTS.json`,
`POST_TEXTS.md`) for the four X posts submitted for this bounty.

Bounty page: https://make.fun/bounty/boost-x-daily-20261218-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/arifegy/boost-x-daily-20261218-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/arifegy/boost-x-daily-20261218-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)

## Validate

```sh
node main.ts
```

The validator checks that `POSTS.json` contains exactly four
`https://x.com/Arifegy2/status/<id>` URLs and that `POST_TEXTS.md`
contains the play code and mentions required by the bounty. It prints
an `OK` line and exits with code 0 when everything passes, or prints
`FAIL: <reason>` and exits with code 1 otherwise.

## Pool posts quoted

- https://x.com/makefunai/status/2131609664681083027
- https://x.com/makefunai/status/2131610038150340724
- https://x.com/makefunai/status/2131489503575740727
- https://x.com/makefunai/status/2131489818538557641

Floor post: https://x.com/makefunai/status/2130763312912814529
