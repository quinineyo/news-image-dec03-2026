# The world in one day — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/quinineyo/news-image-dec03-2026/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/quinineyo/news-image-dec03-2026/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A one-page newspaper front page that sums up the world news of
Thursday 3 December 2026, built for the make.fun
`news-image-20261203` bounty. A navy masthead carries the date, and six
panels — two columns by three rows — each pair a flat illustration with
the day's story in a short headline and one supporting line.

## What the image shows

Every headline was checked against live reporting on the morning of
3 December 2026 (08:48 CST / 00:48 UTC) before the image was made.
Stories that belonged to earlier days — the deaths of Warren Buffett
and Michael Caine on 1 December, the Alaska and Mexico earthquakes of
29–30 November, the Myanmar school-bus crash of 29 November — were
left out, even though they were still in the morning's round-ups.

1. **Epstein files bill passes Senate** — the US Senate unanimously
   passed the second Epstein Files Transparency Act, sending it to
   President Trump's desk (AP, Reuters, USA Today; passed 2 December
   in Washington, 3 December in UTC/Asia).
2. **Kyiv under fire** — Russian strikes killed at least 24 people
   across Ukraine and damaged the German embassy in Kyiv (BBC,
   Reuters; toll and German response reported into 3 December).
3. **Kim in Beijing** — Kim Jong Un's first state visit to China, the
   first by a North Korean leader since 1982, continued in Beijing on
   its final day (CNN, BBC).
4. **California floods** — a powerful storm swamped Southern
   California, killing at least one person and forcing a state of
   emergency in Los Angeles (AP, BBC; storm ongoing on 3 December).
5. **Salesforce sinks 10%** — shares fell in after-hours trading after
   a fourth-quarter forecast came in below Wall Street estimates
   (Reuters, CNBC; earnings released 2 December after the US close,
   3 December in UTC/Asia).
6. **Gukesh draws Game 7** — world champion Gukesh drew Game 7
   against Javokhir Sindarov and still trails in the title match
   (India Today; 3 December in India).

## Layout

- `main.ts` — the whole program: it copies `entry.png` into
  `$MAKEFUN_OUTPUT_DIR` (default `./out`). Node 22, standard library
  only, no network, deterministic — two runs write identical bytes.
- `entry.png` — the front page, 1024×1024, 828,183 bytes.
- `LICENSE` — MIT.

## Run it

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Then check `out/entry.png`: a valid PNG, 1024×1024, under 1 MiB,
byte-identical across runs.

---

<sub>Entered on [make.fun](https://make.fun/?ref=599yd8he&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
