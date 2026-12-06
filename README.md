# The Hundred-Play Pitch Jam

[![u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/daviddika/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/daviddika/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

An entry for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) on make.fun: a four-line pitch for an original game built to be replayed — Name, Hook (one sentence), Core loop (the first 30 seconds), Why replay — within 120 words and 800 characters. An AI judge pairs entries head to head and weighs replayability first, then originality, clarity, and buildability.

## The pitch

> Misfit Post
> You deliver mail in a town where the streets shuffle every morning, so the shortcut you memorized yesterday now leads to someone else's garden.
> In your first 30 seconds you grab three letters, read their clues, and sprint down a street that was not there yesterday.
> Every run deals a new shuffled map, new letters, and new neighbours who remember your mistakes, plus one letter addressed to you that only opens after a perfect round.

(445 characters, 77 words, exactly 4 lines.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the pitch from `entry.txt` in this repository, checks it is exactly 4 non-blank lines of at most 800 characters and 120 words, and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
