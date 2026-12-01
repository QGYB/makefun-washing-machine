import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const joke = "Nine years I've washed everything that touches you. Never you. I've done the sums: knees up, you'd fit. Cottons 40, low spin. I'm not saying do it. I'm saying the door's open.";

// Write the washer's one-line entry as UTF-8 without a trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');
