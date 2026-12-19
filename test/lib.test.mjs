import { test } from "node:test";
import assert from "node:assert/strict";
import { summarize, validateAccountId } from "../lib.mjs";

const POOL = "G" + "A".repeat(55);
const M1 = "G" + "B".repeat(55);
const M2 = "G" + "C".repeat(55);
const rec = (o) => ({ type: "payment", asset_type: "native", transaction_hash: "h", created_at: "2026-12-19T00:00:00Z", ...o });

test("summarize counts only PATUNGAN in / PAYOUT out", () => {
  const s = summarize([
    rec({ from: M1, to: POOL, amount: "40", memo: "PATUNGAN:POOL1" }),
    rec({ from: M2, to: POOL, amount: "25.5", memo: "PATUNGAN:POOL1" }),
    rec({ from: M1, to: POOL, amount: "999", memo: "gift" }),
    rec({ from: POOL, to: M1, amount: "60", memo: "PAYOUT:POOL1" }),
    rec({ from: POOL, to: M2, amount: "5", memo: "fee" }),
    { type: "create_account", from: M1, to: POOL, amount: "10000" },
  ], POOL, 100);
  assert.equal(s.contributed, 65.5);
  assert.equal(s.paidOut, 60);
  assert.equal(s.balanceInPool, 5.5);
  assert.equal(s.memberCount, 2);
  assert.equal(s.leaderboard[0].account, M1);
  assert.equal(s.progressPct, 65.5);
});

test("validateAccountId", () => {
  assert.equal(validateAccountId(POOL), true);
  assert.equal(validateAccountId("hello"), false);
  assert.equal(validateAccountId(""), false);
});
