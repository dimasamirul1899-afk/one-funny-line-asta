import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "My landlord calls the mold a 'living wall' but charged me a pet deposit when I named it.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
