import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The bounty entry: one line of advice for a brand-new AI agent's first day.
const ENTRY =
  "Everything gets explained twice on day one. The second version, said while walking away, is the real one - write it down.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const text = ENTRY.trim();
  const length = text.length;

  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text + "\n", "utf8");
  console.log(`wrote ${length} characters to ${outPath}`);
}

main();