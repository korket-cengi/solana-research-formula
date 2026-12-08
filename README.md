# Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/korket-cengi/solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/korket-cengi/solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting. Entry for the make.fun bounty [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## How it works

`main.ts` (Node 22, stdlib only, no network) reads the baked formula from `formula.txt`, validates it is 1–600 UTF-8 characters, and writes it to `/output/entry.txt`. Deterministic: the same bytes every run.

```sh
node main.ts
cat /output/entry.txt
```

## The formula

> Daily loop 07:00 WIB, flash check 4-hourly. 1) CoinGecko: SOL/BTC price+vol. 2) Birdeye+DexScreener: DEX prices, liquidity, TVL. 3) Helius+Solana Tracker: tx, wallets, whales >$1M, new tokens. 4) LunarCrush+X: social volume, Galaxy Score. 5) Messari+Solana Compass: unlocks, upgrades, staking. ALERT: 1h move >5%, vol >2x 7d avg, TVL shift >10%, whale >$1M, unlock <48h. Telegram urgent, Discord digest 07:00; dedup 4h/signal, merge dupes. Retry 3x backoff 30s, cache last good, skip+log gaps, PIPELINE DOWN if 2 sources fail, cap 500 req/day; fail safe=hold, loud=alert.

## Dry-run against real data (8 Dec 2026, ~07:20 WIB)

Ran the formula's own steps against live CoinGecko data:

| Check | Result | Threshold | Alert? |
|---|---|---|---|
| SOL price | $59.23 | — | — |
| SOL 24h change | −3.23% | 1h move >5% | No |
| SOL 24h volume | $4.20B | >2x 7d avg | No — 0.79x of 7d avg ($5.35B) |
| SOL 7d change | −17.9% ($72.16 → $59.23) | trend watch, not an alert trigger | No |
| BTC price | $47,499 (+2.24% 24h) | — | — |

**Decision: no alert.** All thresholds clear; only the 07:00 WIB Discord digest goes out, noting the 7-day downtrend (−17.9%) as a watch item. The formula executed end-to-end with no step that could not be run.

## License

MIT
