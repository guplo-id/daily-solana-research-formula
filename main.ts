// THE DAILY SOLANA RESEARCH FORMULA — a practical AI workflow formula that
// automates daily Solana market research and alerting. The program is
// deterministic: every run writes the same formula text to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR when set, else /output). The text is
// 1-600 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `DAILY SOLANA RESEARCH — runs 07:00 UTC, 15 min.
1) PULL: Birdeye price+volume, Helius on-chain flows, SolanaFM validator health, LunarCrush sentiment, Dune TVL. Cache to SQLite; retry 3x, backoff 30s.
2) SCORE: alert only if BOTH: 24h volume +50% vs 7d median AND net inflow >$1M; or validator skip-rate >12%. Ignore moves <$100k.
3) ALERT: Telegram #sol-research, one msg per signal, dedupe token+signal 24h, quiet 23:00-06:00 UTC unless inflow >$5M.
4) LOG: alerts+outcomes to CSV; weekly review prunes dead signals.
FAIL: missing feed = last-good data + STALE tag; 3 failed runs = page on-call.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, FORMULA, { encoding: "utf-8" });
  console.log(`wrote ${FORMULA.length} chars to ${path}`);
}

main();
