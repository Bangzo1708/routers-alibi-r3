// The Router's Alibi — ronde 3
// Writes one funny line, in the voice of a WiFi router, to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saw the call was with your boss, so I did what any router would do: I faked my own death and blamed the weather.";

function main(): void {
  // The router's alibi, exactly as chosen: it names the worst possible
  // moment (a call with your boss), then swerves — instead of a technical
  // excuse it confesses to faking its own death and blaming the weather.
  const outDir =
    process.argv[2] || process.env.OUTPUT_DIR || "/output";

  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry is ${LINE.length} chars, must be 1-140`);
  }
  if (!LINE.trim()) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Round-trip check: what landed on disk must be the chosen line, byte
  // for byte, so a silent write failure can never ship a wrong entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the chosen line");
  }
  if (Buffer.byteLength(written, "utf8") > 140) {
    throw new Error("entry exceeds 140 bytes");
  }
}

main();
