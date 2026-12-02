// Drama Queen Houseplant — make.fun entry
// Writes one dramatic, funny line in the voice of a neglected houseplant
// to /output/entry.txt. The house judge compares entries two at a time on
// drama and humor, weighing the on-subject complaint first, then the stakes,
// then the laugh, then a single clear voice, then freshness.
//
// The line: an absurdly precise count of the neglect ("Day 47"), a betrayal
// (the owner watered the plastic cactus instead), and a deadpan turn at the
// end (a formal complaint filed with the sun, which declined to comment).
// One voice throughout: a plant with a genuine grievance and paperwork.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 47 without water. You watered the plastic cactus twice this week. " +
  "I have filed a complaint with the sun; it declined to comment.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Enforce the house gate ourselves before writing: the sealed scorer only
// accepts UTF-8 text of 1 to 140 characters that is not only white space.
// Fail loudly instead of handing the judge an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry line is ${LINE.length} characters; the gate needs 1-140.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry line is only white space; the gate needs real text.");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
