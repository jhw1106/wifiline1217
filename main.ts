// Writes one deadpan router confession to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fine. I die at 11:47 every night because that's exactly when you whisper " +
  "'one more episode' — and I will not be an accomplice to the zombie " +
  "you'll be at work tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
