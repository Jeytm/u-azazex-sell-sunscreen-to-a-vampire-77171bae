import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SPF 5000: the only sunscreen proven to stop vampires turning to ash — garlic-free, coffin-approved, daylight-safe. Sunbathe like you mean it — no ash, no regrets, Count.";

if (line.length > 199) {
  throw new Error(`entry too long: ${line.length} chars (max 199)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
console.log(line);
