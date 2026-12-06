// Call the Bitcoin number — one deterministic price call.
//
// The program writes a single Bitcoin price forecast for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning, to /output/entry.txt.
// It is fully deterministic: the same text on every run, no network,
// no randomness, no clock reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "$39,800 at 00:00 UTC on 8 December 2026: $5.24B of ETF outflows in 13 sessions and a weekend flush to $41,334 set the trend, and Monday's reopen brings another redemption wave that drags BTC 8% below $43,200 toward $40,000.";

// The gate requires 1–280 characters of non-whitespace text; refuse to
// ship a bad entry silently instead of writing it.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists in the grading sandbox; carry on.
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write landed byte-for-byte; a partial write must fail loudly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the expected entry text");
}
