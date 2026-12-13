// One Line to Your Boss You'd Never Send
// make.fun competition u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70
//
// The whole entry is a single sentence: the message you type, stare at,
// and delete. It names one exact boss moment -- the agenda-free "quick
// sync" booked late on a Friday to ask why work is late -- and lands the
// punchline in the last five words. This program just validates that
// line against the competition gate and writes it to entry.txt.
// Node standard library only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. One line, well under the 200-character gate, and
// specific enough that anyone who has survived a Friday calendar invite
// recognises the meeting immediately.
const ENTRY =
  "You booked a one-hour 'quick sync' with no agenda at 5:30pm on Friday " +
  "to ask why the project is late. Congratulations — the answer is " +
  "currently talking.";

// Gate limits from the kit: UTF-8 text of 1 to 200 characters, not only
// white space. The brief also asks for ONE line, so a newline fails here
// even though the sealed scorer would only count characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validate(text: string): string[] {
  const problems: string[] = [];
  // Count code points, not UTF-16 units, so the em dash counts once.
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    problems.push(`entry is ${length} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is only white space");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("entry must be a single line");
  }
  // Tabs and double spaces would break the one-line rendering
  // the judges read, so flag them before anything is written.
  if (/\t| {2}/.test(text)) {
    problems.push("entry must use single spaces only");
  }
  return problems;
}

// The grader reads /output/entry.txt. Locally, MAKEFUN_OUTPUT_DIR or
// OUTPUT_DIR can point somewhere writable (for example /tmp) instead;
// with neither set, the default stays /output exactly as the kit says.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

const problems = validate(ENTRY);
if (problems.length > 0) {
  console.error(`Refusing to write an invalid entry: ${problems.join("; ")}`);
  process.exit(1);
}

// Create the folder if needed and overwrite entry.txt inside it. Never
// delete the output folder itself: the grader mounts it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");

console.log(
  `Wrote ${[...ENTRY].length} characters ` +
    `(${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${entryPath}`,
);
console.log(ENTRY);
