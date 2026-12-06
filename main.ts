// One Emoji for the Market Today — Sunday 6 Dec 2026.
// Extreme fear after a brutal weekend flush, with only a tentative
// Sunday bounce to peek at: one glyph, no words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🫣";

function validate(value: string): string {
  if (value.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/\s/u.test(value)) {
    throw new Error("entry must contain no whitespace");
  }
  if (/[\p{L}\p{N}]/u.test(value)) {
    throw new Error("entry must contain no words or digits");
  }
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  const graphemes = [...segmenter.segment(value)];
  if (graphemes.length !== 1) {
    throw new Error(`entry must be exactly one grapheme, got ${graphemes.length}`);
  }
  if (!/\p{Extended_Pictographic}/u.test(value)) {
    throw new Error("entry must be an emoji");
  }
  return value;
}

function main(): void {
  const entry = validate(EMOJI);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file is the single emoji and nothing else.
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

main();
