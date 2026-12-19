# DoraHacks submission draft — Stellar Hacks: Full Orbit
Deadline: 29 Dec 2026 20:00 UTC = 30 Dec 2026 03:00 WIB. Submit early.

**Project name:** PatunganKu
**Tagline:** Transparent group savings (patungan/arisan) on Stellar — every contribution and payout publicly auditable.

**Description (paste):**
Indonesia runs on patungan — friends pooling money for trips, gifts, warung tabs and arisan rounds — but the treasurer's spreadsheet is a trust black box. PatunganKu puts the pool on Stellar: members contribute with memo PATUNGAN:<poolId>, anyone watches live progress/member leaderboard/tx links read from Horizon, and the payout goes out with memo PAYOUT:<poolId>. A full round already ran on testnet: 3 members contributed 100 XLM and 100 XLM was paid to the winner (pool GCA2AONLGUTCQ7KOLBNZC54WEE6CBXWPIDVKBH3XWJNPERGVKCFJGQWI; payout tx 146bd9c9e477144940444e9efd2d53dd3d07e56a8f488c13a3486040018d57a6). Judges can verify in one minute: npm install && npm test && npm run verify && npm run serve. Honest status: payout is sent by the pool key holder (cheating is visible, not yet impossible); roadmap is Soroban escrow with member-multisig approval, USDC pools, Freighter connect and WhatsApp invite links.

**Repo:** <public GitHub URL — Paduka creates/pushes>
**Live demo:** optional — deploy index.html+lib.mjs+deployment.json to any static host, or judges run npm run serve.
**Demo video:** optional but recommended — 60–90s screen record: open page, show 100% goal, members, click a tx to explorer, run npm run verify.

## Steps that need Paduka (account/wallet/identity — his taps)
1. GitHub: create public repo `patunganku`, push this folder (commands in parent report). No secrets in repo (.local-secrets.json gitignored — verify before push).
2. DoraHacks account: register/login at dorahacks.io, join Stellar Hacks: Full Orbit, create BUIDL with text above + repo URL.
3. Payout wallet: prepare a Stellar mainnet wallet address for XLM prize (only if wins; never share seed phrase).
4. If wins: Didit ID+selfie check and W-8BEN tax form within 14 days (per official rules summaries) — Paduka personally.
5. Optional demo video upload (YouTube unlisted) and paste link.
