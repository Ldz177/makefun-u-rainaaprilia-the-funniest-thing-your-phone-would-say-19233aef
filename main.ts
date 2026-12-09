import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The funniest thing my phone would say, if it could talk.
// Deterministic: one fixed line, no randomness, no clock, no environment
// input except the output path override below.
const LINE =
  "I pocket-dialled your boss yesterday and stayed on the line for six minutes — honestly, it was the most honest conversation you've had all week.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
