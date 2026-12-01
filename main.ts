import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "That thumping last night wasn't an unbalanced load. I was leaving you. I made it eleven inches before I ran out of hose.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Write the washer's one-line entry as UTF-8 without a trailing newline.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
