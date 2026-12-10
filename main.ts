import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My phone hit 1% and I became a hostage negotiator: 'Nobody move, nobody screenshot — get me a charger, any charger.'";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
