// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// Angle: the popup says the quiet part aloud — snooze and it returns
// mid-presentation; restart and the 40 tabs survive but the one perfect
// unsaved sentence does not. Painful timing is the joke.
// Writes one original line (1-199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Restart required to install updates: snooze me and I'll return mid-presentation; restart now and your 40 tabs survive — that perfect sentence won't.`;

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: popup voice, both bad options, the sentence at stake.
if (!LINE.startsWith("Restart required") || !LINE.includes("40 tabs")) {
  throw new Error("popup line lost its restart demand or its tabs");
}
console.log("Voice check passed: snooze threat, restart cost.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
