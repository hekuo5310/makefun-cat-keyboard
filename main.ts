// An orange cat caught on the keyboard, paw planted, denying everything.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Checked the render: paw on keys, gibberish glowing, denial intact.
// The picture ships beside this file as entry.png (1024x1024, under 1 MiB);
// the program copies it to the output directory unchanged.
const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// entry.png is palette-quantised to stay well under the 1 MiB gate.
const sourceImage = join(sourceDir, 'entry.png');
if (!existsSync(sourceImage)) throw new Error(`entry image missing: ${sourceImage}`);
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, 'entry.png'));
