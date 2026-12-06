// eth-tomorrow-entry — writes one short ETH forecast for tomorrow (7 Dec 2026)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH closes tomorrow near $1,420. The $600M liquidation flush on Dec 4-5 swept the $1,243 low and cleared leveraged longs, and ETH has since reclaimed the $1,312 pivot — forced selling is spent while dip buyers defend $1,284. With shorts crowded after a -19% week, a relief squeeze into the Fed decision lifts price back toward the $1,429 Dec 5 high. Wrong if ETH closes below $1,276: that breaks the pivot reclaim and reopens $1,245.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600) {
  throw new Error(`entry.txt must be 1-600 chars, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
