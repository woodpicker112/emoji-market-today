// Entry for make.fun: "One Emoji for the Market Today"
// Writes exactly one emoji (nothing else) to /output/entry.txt.
// Today, 6 December 2026: Bitcoin slid to $43,400, was declared dead again,
// then clawed back above $44,000 within hours. The zombie: dead, walking again.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F9DF}";

// Gate: the entry must be exactly one emoji and nothing else.
if ([...EMOJI].length !== 1 || !/\p{Extended_Pictographic}/u.test(EMOJI)) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
console.log("Wrote one emoji to /output/entry.txt");
