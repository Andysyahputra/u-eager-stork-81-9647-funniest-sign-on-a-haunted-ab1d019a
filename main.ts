// Funniest Sign on a Haunted Server Room Door
// Writes the funniest sign for the door of a haunted server room
// (120 characters at most) to /output/entry.txt, byte-for-byte,
// deterministically, on every run. Stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "DO NOT ENTER: the servers are haunted, the ghosts have root access, and IT no longer works here.";

// Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 120 characters, not only whitespace. Fail loudly instead of
// writing an entry the sealed scorer would reject as invalid.
const length = [...ENTRY].length;
if (length < 1 || length > 120) {
  throw new Error(
    `entry is ${length} characters, outside the 1-120 character gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace, outside the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
