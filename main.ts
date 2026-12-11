import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

// The grader reads outputs as another user, so files under /output must be
// world-readable. umask 022 makes what we create 0644/0755; the explicit
// chmod below covers a stricter inherited umask. Never chmod /output itself.
process.umask(0o022);

// One brutally honest "Restart Required to Install Updates" popup line.
// The grader checks /output/entry.txt is UTF-8 text of 1-199 chars.
const line =
  "Restart required to install updates. Your 40 unsaved tabs and the presentation due in 10 minutes will be closed without saving. The update, however, is very important. Restart now?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
