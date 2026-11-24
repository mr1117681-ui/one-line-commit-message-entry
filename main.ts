import { writeFileSync, mkdirSync } from "node:fs";
const entry = "fix: remove the bug I added at 3 AM by adding a second bug that cancels the first one out";
if (entry.length > 200) throw new Error("entry too long");
if (entry.includes("\n")) throw new Error("entry must be one line");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
