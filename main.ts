import { mkdirSync, writeFileSync } from "node:fs";

// One office joke, written to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace.
const JOKE =
  "Facilities replaced our dead office plant with a plastic one \u2014 it's the only thing here that's grown all year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
