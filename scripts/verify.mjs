// Verify deployment.json against Horizon testnet (read-only).
import { readFileSync } from "node:fs";
import { summarize, HORIZON } from "../lib.mjs";

const d = JSON.parse(readFileSync(new URL("../deployment.json", import.meta.url), "utf8"));
const hashes = [...d.contributionTx, d.payoutTx];
const records = [];
for (const h of hashes) {
  const tx = await (await fetch(`${HORIZON}/transactions/${h}`)).json();
  if (!tx.hash) throw new Error(`tx not found: ${h}`);
  const ops = await (await fetch(`${HORIZON}/transactions/${h}/operations?limit=10`)).json();
  for (const op of ops._embedded.records) records.push({ ...op, memo: tx.memo || "" });
  console.log(`OK ${h} memo=${tx.memo} ledger=${tx.ledger}`);
}
const s = summarize(records, d.poolAccount, d.goalXlm);
console.log(JSON.stringify({ contributed: s.contributed, paidOut: s.paidOut, members: s.memberCount, progressPct: s.progressPct }, null, 2));
if (s.contributed !== 100 || s.paidOut !== 100 || s.memberCount !== 3) {
  console.error("MISMATCH"); process.exit(1);
}
console.log("VERIFIED: 3 members contributed 100 XLM, 100 XLM paid out on testnet.");
