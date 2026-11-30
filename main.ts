import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const joke = 'I paid out one quarter on the spin cycle and you called the repairman. Your jeans have been playing this machine for six years. Let them have their moment.';

// Write the washer's one-line entry as UTF-8 without a trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');
