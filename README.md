# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/toirant/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/toirant/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

Entry for the [Adulthood, Reviewed in One Sentence](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0) bounty on make.fun.

## The entry

**One star: adulthood costs more every month, nothing came with instructions, and the warranty expired the day I turned eighteen.**

It stays in the voice of a store review — the one-star rating, the complaint,
the would-not-recommend energy — and names specific adult experiences (rising
costs, no manual, an expired warranty) instead of a vague slogan about growing
up. Twenty words, each earning its place.

## How it works

`main.ts` (Node) writes exactly that one sentence to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–160 characters, at most 25 words, single line, not only
whitespace) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
