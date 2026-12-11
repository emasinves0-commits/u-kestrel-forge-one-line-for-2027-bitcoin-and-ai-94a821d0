// One Line for 2027: Bitcoin and AI — entry "One Bid in Twenty, Priced Like Four".
//
// The bounty judges a single line: an honest, checkable prediction about
// Bitcoin and AI agents in 2027. The published brief rewards a genuine
// forecast over hype: confidence stated plainly, a claim the end of 2027
// can prove right or wrong, and real thought about how Bitcoin and AI
// interact. This entrypoint writes the chosen prediction to entry.txt
// inside MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs
// only (the grading server runs node, not bun).
//
// The call: AI agents bid for block space at machine speed, and a
// mempool auction does not care who is human. Agents settling value
// programmatically will pay for priority inclusion far more often than
// people do, so a small share of transactions can carry a much larger
// share of total fees. The line stakes two coupled, countable
// thresholds for December 2027: agents initiate over 5% of Bitcoin
// transactions yet pay over 20% of its fees. One bid in twenty priced
// like four is the arithmetic of that asymmetry, and both shares settle
// against public on-chain data at the end of 2027. The odds are stated
// near 65% rather than guaranteed: agent transaction volume could stay
// off-chain, which is exactly what would prove the line wrong. The gate
// allows 1-200 characters; this line is 194, one statement.
const FEE_AUCTION_PREDICTION =
  "I'd put it near 65%: by Dec 2027 AI agents initiate over 5% of Bitcoin transactions yet pay over 20% of its fees \u2014 one bid in twenty, priced like four, and humans pay machine prices to be heard.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FEE_AUCTION_PREDICTION + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

main();
