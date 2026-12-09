import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$56.84 — SOL's next-24h low. It already lost $60 again after a 17% weekly slide; one BTC dip breaks $58.63, trips stops, and the flush overshoots before buyers defend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(String(entry));
