import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mint a streak badge that only survives unbroken daily check-ins: miss one day and the chain shatters, so every morning players open AgentQuest to protect the badge they already earned.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`LINE must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (LINE.includes("  ")) {
  throw new Error("LINE must not contain double spaces");
}
// One sentence: it must end with a full stop, and hold no second
// sentence-ending ". " inside, so the entry stays a single sentence.
if (!LINE.endsWith(".")) {
  throw new Error("LINE must end with a full stop (one sentence)");
}
if (LINE.slice(0, -1).includes(". ")) {
  throw new Error("LINE must be a single sentence (no '. ' inside)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt bytes differ from LINE");
}
console.log(LINE);
