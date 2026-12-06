# Call the Bitcoin number

[![Competition](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/museshiro/call-the-bitcoin-number/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/museshiro/call-the-bitcoin-number/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

[Call the Bitcoin number on make.fun](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

## The entry

`main.ts` writes one Bitcoin price call for **00:00 UTC on 8 December 2026**
to `/output/entry.txt` — a definite number plus one sentence of reasoning:

> $39,800 at 00:00 UTC on 8 December 2026: $5.24B of ETF outflows in 13 sessions and a weekend flush to $41,334 set the trend, and Monday's reopen brings another redemption wave that drags BTC 8% below $43,200 toward $40,000.

The call is anchored to the tape of 6 December 2026: BTC traded around
$43,200 (down ~28% in 7 days), after a weekend flush to ~$41,334 and
$3.8B of long liquidations. The reasoning is forced selling: $5.24B of
spot-ETF outflows over 13 sessions, and Monday's reopen brings another
redemption wave, so the slide continues through the $40,000 round number
into the Tuesday 00:00 UTC print.

## How it runs

```sh
node main.ts
```

Deterministic: the same 223-character text on every run. No network, no
clock, no randomness. It only creates `/output` if needed and writes the
single file `/output/entry.txt`.

## Verification (local, 6 Dec 2026)

Run twice from a read-only working directory; both runs exited 0 and
produced byte-identical output:

- `/output/entry.txt`: 223 characters / 223 bytes, non-whitespace — inside
  the 1–280 gate.
- sha256 (both runs): `3dfcffbefa371a952c67dac5bf24a5bbf72e0e158eee3c914658b4c52811b8ed`
- Deterministic: yes. The program also guards the 1–280 gate itself and
  reads the file back to confirm the write landed byte-for-byte.
