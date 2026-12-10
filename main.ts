// One Line for 2027: Bitcoin and AI — entry "Power Pays, Hash Stays".
//
// The bounty judges a single line: an honest, checkable prediction about
// Bitcoin and AI agents in 2027. The published brief rewards a genuine
// forecast over hype: confidence stated plainly, a claim the end of 2027
// can prove right or wrong, and real thought about how Bitcoin and AI
// interact. This entrypoint writes the chosen prediction to entry.txt
// inside MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs
// only (the grading server runs node, not bun).
//
// The call: AI labs and Bitcoin miners compete for the same scarce input,
// power. Public miners already sign AI hosting deals, so one quarter in
// which power rental beats mining revenue at a top-five miner is a
// concrete, checkable event for December 2027 — plausible rather than
// absurd, but not certain, which is why the line states its odds near
// 60% instead of guaranteeing the outcome. The second half is the part
// most forecasts miss: the hash rate can still end 2027 at a record high
// because the miners who stay get more efficient and the difficulty
// market clears. Both halves settle against public filings and network
// data at the end of 2027. The gate allows 1-200 characters; this line
// is 168, one statement.
const POWER_PAYS_PREDICTION =
  "Near 60%: by Dec 2027 a top-five Bitcoin miner books a quarter where renting power to AI labs beats mining revenue \u2014 and the hash rate still ends 2027 at a record high.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, POWER_PAYS_PREDICTION + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

main();
