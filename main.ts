import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Rename Jupiter to 'Gary'. It's huge, it's gassy, it's been hanging around the neighborhood for billions of years — every solar system has a Gary.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = new URL(`${outputDir}/entry.txt`, import.meta.url);

mkdirSync(new URL(".", outputFile), { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry.txt must contain 1–200 characters; found ${characterCount}.`,
  );
}
