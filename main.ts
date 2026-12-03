import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "March 14, 2027: Pi Day finally rounds up, and the universe runs out of decimals.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
