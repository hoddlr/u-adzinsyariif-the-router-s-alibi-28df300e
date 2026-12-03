import { writeFileSync } from "node:fs";

const line =
  "I dropped your job interview because the microwave next door finally texted back \u2014 and honestly, it listens better than you do.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
writeFileSync(out, line, "utf8");
