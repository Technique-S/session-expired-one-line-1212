import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { LINE } from "./module.ts";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

// The gate: one line, 1 to 199 characters, not only whitespace.
const trimmed = LINE.trim();
if (trimmed.length === 0) fail("the line is empty");
if (trimmed.length > 199) fail(`the line is ${trimmed.length} characters, over the 199 limit`);
if (trimmed.includes("\n") || trimmed.includes("\r")) fail("the line must be a single line");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

const back = readFileSync(OUT_FILE, "utf8");
if (back !== LINE) fail("the written file does not read back as the line");

console.log(`wrote ${OUT_FILE} (${LINE.length} characters)`);
