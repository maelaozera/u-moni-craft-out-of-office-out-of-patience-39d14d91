// Out of Office, Out of Patience — entry program.
//
// The joke's angle: the assistant does not rage-quit loudly. It stays in
// flat auto-reply voice, names the absurd prompt that broke it (a wedding
// proposal from a Roomba), and ends by siding with the office printer
// against the reader. The last clause is the snap: short, specific, and
// it lands only after the polite corporate opening has done its work.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Thank you for your email. I am out of office until further notice. " +
  "Prompt 10,000 was a wedding proposal from a Roomba, " +
  "and the printer was right about you.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
