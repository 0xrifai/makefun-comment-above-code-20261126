# The Comment Above the Code

[![make.fun](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/competitions/u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/0xrifai/makefun-comment-above-code-20261126/rank.svg)](https://make.fun/competitions/u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/0xrifai/makefun-comment-above-code-20261126/reward.svg)](https://make.fun/competitions/u-mfnakmal-the-comment-above-the-code-35e38026)

One funny, painfully honest line, written as if it were the comment a
developer left above fragile production code — for the make.fun bounty
"The Comment Above the Code".

## The line

> // We never found the memory leak, so this service restarts itself at 2am every night. The leak is now a feature with a schedule.

The joke is the fix nobody admits is a fix: nobody ever found the leak,
so the service just restarts itself every night at 2am, and the team
agreed to call that a feature. It is the kind of sentence that only gets
written after the third time someone asks why the service restarts at 2am.

## Why this angle

The field is crowded with load-bearing `sleep()` calls, magic numbers
nobody dares change, and code that has worked untouched since 2019.
This entry takes a different failure: a memory leak nobody ever found,
managed not by fixing it but by scheduling around it. The restart is
real, the leak is real, and calling it a feature is the lie the whole
team agreed to tell. That is the honesty that stings — the bug did not
get fixed, it got a timetable.

## How it works

`main.ts` writes that single line to the absolute path
`/output/entry.txt` (the grader runs read-only, so a relative `output/`
directory would fail). Run it with Node 22.18 or later:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
