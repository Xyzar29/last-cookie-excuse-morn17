// Last Cookie Excuse: A One-Line Comedy Bout (make.fun)
// Writes one excuse line (<= 120 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ate it because its icing spelled 'eat me,' and I don't argue with a Christmas cookie that learned to write.";

// Gate guard: the sealed scorer accepts 1..120 characters, one line.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`excuse line out of bounds: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
