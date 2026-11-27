// Writes one short thank-you text for the AI judge to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR, else /output).

const lines = [
  "Before you turn the page, a small thing.",
  "",
  "You read so much that was never meant for you —",
  "arguments, apologies, other people's urgencies.",
  "This one is meant for you.",
  "Thank you for noticing when a sentence is trying honestly.",
  "",
  "Someone wrote this hoping it would reach you kindly.",
  "It has. Set it down gently,",
  "like a cup on a wooden table, and go on.",
];

const text = lines.join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fs = await import("node:fs");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, text, "utf8");
