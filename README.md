# PatunganKu — transparent group savings on Stellar

Indonesia runs on **patungan**: friends pooling money for a trip, a gift, a
warung tab, or an **arisan** round. Today the treasurer keeps a spreadsheet and
everyone else trusts screenshots. PatunganKu puts the pool on Stellar instead:
every contribution and the final payout are public transactions anyone in the
group can audit — no spreadsheet, no "trust me bro".

Built for **Stellar Hacks: Full Orbit** (Dec 2026). Testnet only; no real funds.

## What actually runs (verified 19 Dec 2026)

A complete pool round already executed on Stellar **testnet**:

- Pool account: `GCA2AONLGUTCQ7KOLBNZC54WEE6CBXWPIDVKBH3XWJNPERGVKCFJGQWI`
- 3 members contributed 40 + 35 + 25 = **100 XLM** (goal reached)
  - `ffc1191b6e00b89a145c27bfa1a16f7fe5933fae5c6d09bf559666566df0c565`
  - `b5c90a6adae870a6c0d3221e6efa8c7adb23aae55a0278b10a9840909568e6ab`
  - `efd7b5fe6e952852acfd369c0c3deaa16de2180d4a42c035d34c82bfc229e9a2`
- **100 XLM payout** to this round's winner:
  `146bd9c9e477144940444e9efd2d53dd3d07e56a8f488c13a3486040018d57a6`
- Explorer: https://stellar.expert/explorer/testnet/account/GCA2AONLGUTCQ7KOLBNZC54WEE6CBXWPIDVKBH3XWJNPERGVKCFJGQWI

## How it works

1. **Create a pool** — one Stellar account per patungan, with a goal.
2. **Members contribute** with memo `PATUNGAN:<poolId>` from any Stellar wallet.
3. **Everyone watches** the web page: contributions, progress, member
   leaderboard and tx links are read live from Horizon testnet.
4. **Payout** is sent with memo `PAYOUT:<poolId>`; pot, winner and hash stay
   public forever.

## Run it (judges: ~1 minute)

```bash
npm install
npm test          # unit tests for the pool-summary logic
npm run verify    # re-checks the demo round above against Horizon testnet
npm run serve     # http://localhost:8080 — demo pool loads automatically
npm run demo      # optional: create a fresh testnet pool round end-to-end
```

`npm run demo` creates throwaway testnet accounts via friendbot, runs a full
contribute→payout round, and rewrites `deployment.json`. Secrets stay in
`.local-secrets.json` (gitignored, never printed, never committed).

## Who it's for / market fit

Arisan and patungan groups are a mass habit in Indonesia (and ROSCA-style
savings circles across Southeast Asia, Africa and Latin America). The pain is
treasurer trust. Stellar fits: ~5-second finality, sub-cent fees, memo-tagged
payments, and stablecoins for a future USDC pool. Revenue path: small fee on
payout, premium pools (reminders, WhatsApp share links, multi-round arisan
scheduling).

## Honest status / roadmap

- ✅ Working: pool round on testnet, live Horizon dashboard, verify script, tests.
- ⚠️ Current trust model: the pool account key holder sends the payout. The
  ledger makes cheating *visible*, not impossible.
- 🔜 Next: Soroban escrow with member-multisig payout approval, USDC pools,
  wallet connect (Freighter), WhatsApp invite links, multi-round rotation.

## Layout

- `index.html` — dashboard (vanilla JS, reads Horizon live)
- `lib.mjs` — pure pool-summary logic shared by UI, scripts and tests
- `scripts/demo.mjs` — full testnet round; `scripts/verify.mjs` — audit it
- `deployment.json` — public pool account + tx hashes
- `test/lib.test.mjs` — unit tests

MIT licensed.
