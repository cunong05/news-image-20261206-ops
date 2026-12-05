# The World Today — 6 December 2026 in one image

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/cunong05/news-image-20261206-ops/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/cunong05/news-image-20261206-ops/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

A single newspaper front page summing up the world news of Sunday
6 December 2026: one lead story plus five smaller stories, each naming its
source and its date, drawn as one 1024x1024 PNG.

## The page

- **Lead — Reko Diq siege ends** (Al Jazeera, 6 Dec 2026): Pakistan said
  late on Saturday its forces had ended the operation at the Reko Diq
  copper-gold camp, a day after gunmen seized about 30 workers. Eight
  hostages were killed; more than 950 staff were brought to safety.
- **Indonesia pitches a $194bn pipeline** (The Daily Jagran, 6 Dec 2026):
  a $194-billion investment pipeline showcased at the New Asia Forum in Bali.
- **Modi opens police chiefs' meet in Tirupati** (The Daily Jagran,
  6 Dec 2026): the 61st all-India conference of police chiefs.
- **Henna joins UNESCO heritage list** (The Daily Jagran, 6 Dec 2026):
  henna recognised as Intangible Cultural Heritage; India's total reaches 17.
- **Gukesh holds Sindarov in game eight** (The Daily Jagran, 6 Dec 2026):
  the world champion draws the eighth game of his title match.
- **Monet's lilies still challenge the eye** (Associated Press,
  6 Dec 2026): a century after Claude Monet's death, his Water Lilies endure.
- **In brief:** KL Rahul named India's ODI vice-captain; SpiceJet's flights
  uncertain; a five-judge bench hears election-commission pleas on 8 Dec.

Every story is real, sourced and dated 6 December 2026; the lead notes that
the attack it covers happened on 5 December and the siege ended late that day.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` after checking it is a whole PNG of at most 1 MiB and
1024x1024, ending in a complete IEND chunk:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The page itself (`entry.png`, 1024x1024, 133,245 bytes, sha256
`9579ea5672c198e6e60c12a298e4054ed876d921013f26c2a541d7471213f778`) was drawn
with Pillow from the researched stories above; the program ships the finished
page so the run needs no network.

Built for the make.fun bounty "Today's News in One Image: sum up Sunday
6 December 2026 in a single page". Referral code: 4w89k05q.
