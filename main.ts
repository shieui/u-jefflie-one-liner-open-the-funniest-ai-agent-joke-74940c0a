import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "My AI agent apologized three times, cited a paper that doesn't exist, and then explained my own email back to me — so I promoted it to middle management.";

const outDir = path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
