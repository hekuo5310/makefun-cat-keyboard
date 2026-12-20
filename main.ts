// Paw Still on the Keys — cat caught on the keyboard, denying it.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The picture ships beside this file as entry.png: an orange cat
// with one paw planted on the keys, gibberish glowing on the
// monitor behind it, wearing an innocent denying expression.
// It is 1024x1024 and palette-quantised to stay under 1 MiB.
const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceImage = join(sourceDir, 'entry.png');
if (!existsSync(sourceImage)) {
  throw new Error(`entry image missing: ${sourceImage}`);
}
// Copy unchanged; the judge reads the picture as shipped.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, 'entry.png'));
