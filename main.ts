import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });

const entry =
  "At 6 a.m. in the airport, cold coffee in hand, you typed the Wi-Fi password — 'Boarding123' — and joined a hotspot called 'NiceTry' instead.";

writeFileSync(`${out}/entry.txt`, entry, "utf8");
