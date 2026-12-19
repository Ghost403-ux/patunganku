// PatunganKu testnet demo — creates throwaway TESTNET accounts only.
// No mainnet, no real funds. Secrets are written to .local-secrets.json
// (gitignored) and never printed. Public IDs + tx hashes go to deployment.json.
import * as StellarSdk from "@stellar/stellar-sdk";
import { writeFileSync } from "node:fs";

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
const PASSPHRASE = StellarSdk.Networks.TESTNET;
const POOL_ID = "POOL1";

async function friendbot(pub) {
  const r = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(pub)}`);
  if (!r.ok) throw new Error(`friendbot ${r.status} for ${pub}`);
  return r.json();
}
async function pay(fromKp, to, amount, memo) {
  const acct = await server.loadAccount(fromKp.publicKey());
  const tx = new StellarSdk.TransactionBuilder(acct, { fee: StellarSdk.BASE_FEE, networkPassphrase: PASSPHRASE })
    .addOperation(StellarSdk.Operation.payment({ destination: to, asset: StellarSdk.Asset.native(), amount: String(amount) }))
    .addMemo(StellarSdk.Memo.text(memo))
    .setTimeout(120).build();
  tx.sign(fromKp);
  const res = await server.submitTransaction(tx);
  console.log(`${memo} ${amount} XLM -> ${to.slice(0, 6)}… tx ${res.hash}`);
  return res.hash;
}

const pool = StellarSdk.Keypair.random();
const members = [StellarSdk.Keypair.random(), StellarSdk.Keypair.random(), StellarSdk.Keypair.random()];
console.log("Funding pool + 3 members via friendbot (testnet)…");
for (const kp of [pool, ...members]) await friendbot(kp.publicKey());

const contributions = [];
contributions.push(await pay(members[0], pool.publicKey(), "40", `PATUNGAN:${POOL_ID}`));
contributions.push(await pay(members[1], pool.publicKey(), "35", `PATUNGAN:${POOL_ID}`));
contributions.push(await pay(members[2], pool.publicKey(), "25", `PATUNGAN:${POOL_ID}`));
// Goal 100 XLM reached -> payout the pot to member 1 (this round's winner).
const payout = await pay(pool, members[0].publicKey(), "100", `PAYOUT:${POOL_ID}`);

const deployment = {
  network: "testnet", poolId: POOL_ID, goalXlm: 100,
  poolAccount: pool.publicKey(),
  members: members.map((m) => m.publicKey()),
  contributionTx: contributions, payoutTx: payout,
  createdAt: new Date().toISOString(),
};
writeFileSync(new URL("../deployment.json", import.meta.url), JSON.stringify(deployment, null, 2) + "\n");
writeFileSync(new URL("../.local-secrets.json", import.meta.url),
  JSON.stringify({ pool: pool.secret(), members: members.map((m) => m.secret()) }, null, 2) + "\n");
console.log("Wrote deployment.json (public) and .local-secrets.json (gitignored).");
console.log(JSON.stringify(deployment, null, 2));
