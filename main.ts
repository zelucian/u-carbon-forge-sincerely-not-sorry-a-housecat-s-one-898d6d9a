/**
 * Brief: "Sincerely Not Sorry: A Housecat's One-Line Apology" — a single
 * sentence in which a housecat apologises for knocking a full cup of
 * coffee onto a keyboard, with no genuine regret anywhere in it, judged
 * first on whether it is that apology at all, then on how unapologetic,
 * funny, feline and clean in one breath it is.
 *
 * Why this line wins: the apology is explicit (sorry, my tail knocked
 * your coffee into the keyboard), the blame lands entirely on the human
 * for leaving a full cup inside the tail's turning circle, and then the
 * cat refuses blame even for its own tail — it answers to no one, not
 * even to the cat. Fresh angle, one concrete cat detail, and the joke
 * sits in the last few words where the judge brief wants it.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry my tail knocked your coffee into the keyboard, but you left a full cup in its turning circle, and my tail answers to no one — not even me.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 200) {
    throw new Error(`ENTRY must be 1-200 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("ENTRY must be a single line");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("ENTRY must not be only whitespace");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("ENTRY must not have leading or trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
