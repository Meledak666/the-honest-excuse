// The Honest Excuse — one line to the boss for a missed deadline.
// Judge weights: funny > honest > recognisable. Gate: 1-280 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I finished the easy 90% on Monday, then spent four days avoiding the honest 10% — that's the part that's late.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate violated: ${chars} chars (need 1-280)`);
  }
  if (text.trim().length === 0) throw new Error("gate violated: blank");
  if (text.includes("\n")) throw new Error("must be one line");
}

assertGate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
