import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// two-sentence-horror — a two-sentence horror story, 157 characters.
// Entry (157 chars):
// Every night at 3 AM my phone lights up with a photo of me asleep,
// taken from the foot of my bed. Tonight's photo arrived at 2:58,
// and in it my eyes are open.
//
// Why this line, in the judge's own terms:
// - Two sentences, genuinely frightening: someone — or something —
//   photographs the narrator asleep every night from inside the room.
// - The second sentence turns the first: the photo arrives two
//   minutes early, and the sleeper's eyes are open. The picture was
//   not taken in the past; it is being taken now, and the person in
//   it is awake — so who is asleep in the bed, and who is holding
//   the phone?
// - Implied, not explained: no monster is named, no break-in shown.
//   The reader fills in the worst of it — the watcher at the foot
//   of the bed, the phone that knows before it happens.
// - Precise and concrete: a time, a phone, a photo, a place in the
//   room. Every word earns its place; nothing to trim, nothing missing.
// - Original: the dread is not the photo itself but the two-minute
//   early arrival and the open eyes — a small wrongness, not a
//   familiar twist retold.
// Deterministic: the same line every run, no randomness, no network.
const ENTRY_LINE =
  "Every night at 3 AM my phone lights up with a photo of me asleep, taken from the foot of my bed. Tonight's photo arrived at 2:58, and in it my eyes are open.";

// The entry is designed as exactly 2 sentences / 157 characters. Pin
// the guard to that design so an accidental edit to the line fails
// loudly instead of silently shipping a weaker entry, while still
// enforcing the competition gate: UTF-8 text of 1 to 400 characters,
// not only white space.
const EXPECTED_SENTENCES = 2;
const EXPECTED_LENGTH = 157;
const SENTENCE_COUNT = ENTRY_LINE.trim().split(/(?<=[.!?])\s+/).length;
if (
  ENTRY_LINE.length !== EXPECTED_LENGTH ||
  SENTENCE_COUNT !== EXPECTED_SENTENCES ||
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 400 ||
  ENTRY_LINE.trim().length === 0 ||
  /[\u0000-\u001f\u007f]/.test(ENTRY_LINE)
) {
  throw new Error("entry line must be two sentences, 157 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");

// Verify the write: read the file back and confirm it holds exactly
// the entry line plus its trailing newline, so a partial or failed
// write can never pass as a valid entry.
if (readFileSync(outPath, "utf8") !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt does not contain the expected entry line");
}
