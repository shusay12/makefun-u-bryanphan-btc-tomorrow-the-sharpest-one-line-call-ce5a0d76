// BTC Tomorrow: The Sharpest One-Line Call
// make.fun bounty u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// A tiny deterministic program: it writes exactly one sentence — an exact
// BTC/USD closing-price call for Friday 11 December 2026 plus the single
// catalyst behind it — to /output/entry.txt (or $OUTPUT_PATH when set).
// Node 22+ standard library only. No network, no randomness, no env reads
// other than the output-path override used for local testing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The call, anchored on the live market on Thu 10 Dec 2026: BTC ~$50,122
// (CoinMarketCap, 00:29 UTC), up ~6% in 24h after reclaiming $50,000, with
// the 401(k) crypto-access rule cited as the driver of fresh spot ETF flows.
// One sentence, one exact close, one specific catalyst, no hedging.
const ENTRY =
  "BTC closes Friday at $52,750, holding above $51,000 as the 401(k) crypto-access rule unleashes fresh spot ETF inflows.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
