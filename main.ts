// Entry for: Self-Incriminating Bug Lines: The Long Comedy Jam
// Gate: writes UTF-8 text to /output/entry.txt, 1-200 characters, non-blank.
// The program is fully deterministic: same output on every run, no input,
// no randomness, no network, no clock dependence.
// Craft notes: the line is framed as a bug-report subject, so the alarm
// word up front promises a software failure; the confession buried in
// the second half quietly moves the blame onto the reporter.
// Everyone has hovered over a destructive button and wondered whether
// the warning was serious, so no technical knowledge is needed to get
// the joke: the app did exactly what the button said it would do.
// The turn is saved for the final three words, where curiosity, not
// any defect in the software, turns out to be the root cause.
// Length check: the line stays well under the 200-character gate and
// reads in one breath, like a real subject line filed in a panic.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BUG: App deleted my whole document after I clicked Discard Changes to see if it was bluffing";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf-8");
