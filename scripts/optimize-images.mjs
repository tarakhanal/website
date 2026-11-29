// Shrinks oversized photos to web size so pages stay fast (and iPhone Safari
// doesn't run out of memory). Safe to run repeatedly: already-small images are
// skipped, and a file is only replaced when the result is smaller.
//
//   npm run optimize-images        -> optimise images in place (run locally after adding photos)
//   (prebuild)                     -> runs automatically on Vercel/CI builds only
//
// Folders: src/app/images and public/images. Max long edge: 1800px.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOTS = ['src/app/images', 'public/images'];
const MAX_EDGE = 1800;
const MAX_BYTES = 700 * 1024;
const EXT = /\.(jpe?g|png|webp)$/i;

if (process.argv.includes('--ci-only') && !process.env.VERCEL && !process.env.CI) {
  console.log('[optimize-images] skipped (not a Vercel/CI build). Run `npm run optimize-images` to optimise locally.');
  process.exit(0);
}

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (EXT.test(entry.name)) yield full;
  }
}

let checked = 0, optimised = 0, savedBytes = 0;

for (const root of ROOTS) {
  for await (const file of walk(root)) {
    checked++;
    const input = await readFile(file);
    const meta = await sharp(input).metadata();
    const longEdge = Math.max(meta.width || 0, meta.height || 0);
    const rotated = (meta.orientation || 1) > 1;
    if (longEdge <= MAX_EDGE && input.length <= MAX_BYTES && !rotated) continue;

    // .rotate() bakes in the phone's EXIF orientation so photos aren't sideways.
    let pipeline = sharp(input).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true });
    const ext = path.extname(file).toLowerCase();
    if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true });
    else if (ext === '.webp') pipeline = pipeline.webp({ quality: 80 });
    else pipeline = pipeline.jpeg({ quality: 80, mozjpeg: true });

    const output = await pipeline.toBuffer();
    if (output.length < input.length || rotated) {
      await writeFile(file, output);
      optimised++;
      savedBytes += input.length - output.length;
      console.log(`[optimize-images] ${file}: ${(input.length / 1e6).toFixed(1)} MB -> ${(output.length / 1e6).toFixed(2)} MB`);
    }
  }
}

console.log(`[optimize-images] checked ${checked}, optimised ${optimised}, saved ${(savedBytes / 1e6).toFixed(1)} MB`);
