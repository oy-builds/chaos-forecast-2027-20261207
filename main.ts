// The 2027 Chaos Forecast Open — entry program (Node 22).
// Writes one forecast line (<=140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By spring 2027, eggs are $14 a dozen and the food-bank queue wraps the block; a dad in it sighs, 'I used to donate here.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
