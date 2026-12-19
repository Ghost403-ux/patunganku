// Pure, shared logic (browser + Node tests). No secrets, no network here.
export const HORIZON = "https://horizon-testnet.stellar.org";
export const EXPLORER_TX = (h) => `https://stellar.expert/explorer/testnet/tx/${h}`;
export const EXPLORER_ACCT = (a) => `https://stellar.expert/explorer/testnet/account/${a}`;
export const short = (a) => (a && a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a || "—");
export const fmtXlm = (n) => `${Number(n).toLocaleString("en-US", { maximumFractionDigits: 7 })} XLM`;

/**
 * Turn Horizon payment records for a pool account into a patungan summary.
 * Contributions = incoming native payments whose memo starts with PATUNGAN.
 * Payouts = outgoing native payments whose memo starts with PAYOUT.
 * Records need: {type, from, to, amount, asset_type, transaction_hash, created_at, memo?}
 * Horizon payment records don't carry memo; demo/verify scripts join memos from
 * transactions. The web UI fetches transactions and joins the same way.
 */
export function summarize(records, poolAccount, goalXlm = 100) {
  const members = new Map();
  let contributed = 0, paidOut = 0;
  const payouts = [], contributions = [];
  for (const r of records) {
    if (r.type !== "payment" || r.asset_type !== "native") continue;
    const amt = Number(r.amount);
    if (!Number.isFinite(amt) || amt <= 0) continue;
    const memo = String(r.memo || "");
    if (r.to === poolAccount && memo.startsWith("PATUNGAN")) {
      contributed += amt;
      const m = members.get(r.from) || { account: r.from, total: 0, count: 0 };
      m.total += amt; m.count += 1; members.set(r.from, m);
      contributions.push({ ...r, amount: amt });
    } else if (r.from === poolAccount && memo.startsWith("PAYOUT")) {
      paidOut += amt;
      payouts.push({ ...r, amount: amt });
    }
  }
  const leaderboard = [...members.values()].sort((a, b) => b.total - a.total);
  const goal = Number(goalXlm) > 0 ? Number(goalXlm) : 100;
  return {
    poolAccount, goal, contributed, paidOut,
    balanceInPool: contributed - paidOut,
    memberCount: leaderboard.length,
    progressPct: Math.min(100, (contributed / goal) * 100),
    leaderboard, contributions, payouts,
  };
}

export function validateAccountId(id) {
  return typeof id === "string" && /^G[A-Z2-7]{55}$/.test(id.trim());
}
