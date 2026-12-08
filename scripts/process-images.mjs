// Turns the hand-cropped photos in /raw into web-ready WebP files.
//
//   npm run images
//
// For every entry in src/data/artworks.ts:
//   1. rotate by EXIF, trim any leftover uniform border
//   2. gentle auto-levels (normalise) — colour is preserved
//   3. add 4% white padding on every side
//   4. write public/artworks/{slug}-{400,600,800,1200,1800}.webp
//   5. build a tiny 16px-wide blur placeholder (base64)
// Finally writes src/data/artwork-meta.json: slug -> { width, height, blurDataURL }
// so the masonry grid can reserve the exact space for each image (no layout shift).

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { artworks } from "../src/data/artworks.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RAW_DIR = path.join(root, "raw");
const OUT_DIR = path.join(root, "public", "artworks");
const META_FILE = path.join(root, "src", "data", "artwork-meta.json");

// 600 and 1800 are the main sizes; 400 / 800 / 1200 let srcset pick a closer
// match on phones (smaller downloads, better LCP).
const WIDTHS = [400, 600, 800, 1200, 1800];
const PADDING = 0.04;
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

async function prepare(file, crop) {
  const input = path.join(RAW_DIR, file);

  // Pass 1: orientation + optional crop + trim. Done as its own pass because
  // sharp applies operations in a fixed internal order, not the order chained.
  let rotated = await sharp(input).rotate().toBuffer();
  if (crop) rotated = await sharp(rotated).extract(crop).toBuffer();
  let trimmed;
  try {
    trimmed = await sharp(rotated).trim({ threshold: 12 }).toBuffer();
  } catch {
    trimmed = rotated; // nothing to trim
  }

  // Pass 2: gentle levels, then white padding.
  const { width, height } = await sharp(trimmed).metadata();
  const padX = Math.round(width * PADDING);
  const padY = Math.round(height * PADDING);
  const pad = Math.max(padX, padY);
  return sharp(trimmed)
    .normalise({ lower: 1, upper: 99 })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: WHITE })
    .flatten({ background: WHITE })
    .toColourspace("srgb")
    .toBuffer();
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const rawFiles = new Set(
    (await fs.readdir(RAW_DIR).catch(() => [])).filter((f) => !f.startsWith(".")),
  );

  const meta = {};
  let failed = 0;

  for (const art of artworks) {
    if (!rawFiles.has(art.file)) {
      console.warn(`⚠  ${art.slug}: raw/${art.file} not found — skipped`);
      failed++;
      continue;
    }
    rawFiles.delete(art.file);

    const base = await prepare(art.file, art.crop);
    let large;
    for (const w of WIDTHS) {
      const out = path.join(OUT_DIR, `${art.slug}-${w}.webp`);
      const info = await sharp(base)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: w > 1000 ? 82 : 78, effort: 5 })
        .toFile(out);
      if (w === Math.max(...WIDTHS)) large = info;
    }

    const blur = await sharp(base).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    meta[art.slug] = {
      width: large.width,
      height: large.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    console.log(`✓  ${art.slug.padEnd(20)} ${large.width}×${large.height}`);
  }

  for (const orphan of rawFiles) {
    console.warn(`⚠  raw/${orphan} has no entry in src/data/artworks.ts`);
  }

  await fs.writeFile(META_FILE, JSON.stringify(meta, null, 2) + "\n");
  console.log(`\nWrote ${Object.keys(meta).length} entries to src/data/artwork-meta.json`);
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
