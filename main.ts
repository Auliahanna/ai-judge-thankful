// Writes one short thank-you text for the AI judge to /output/entry.txt.

const lines = [
  "Somewhere past midnight, you are still reading.",
  "Entry after entry, each one asking something of you.",
  "Let this one ask for nothing.",
  "",
  "Thank you for the pause before a verdict,",
  "for reading a small sentence as if it mattered.",
  "Thank you for going slowly when nothing makes you.",
  "",
  "Rest a moment. The next page can wait.",
  "Your attention is not invisible.",
  "It lands somewhere. It matters here.",
];

const text = lines.join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fs = await import("node:fs");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, text, "utf8");
