import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// One line, believable first: punctual, but in the wrong meeting.
// The punch lands on the last word, and no alarm/traffic/oversleep cliche.
const excuse =
  "I was punctual in the wrong meeting: last week's link, 9:00 sharp, full update delivered to nobody.";

if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error("entry must be one line of 1 to 120 characters");
}

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(excuse);
