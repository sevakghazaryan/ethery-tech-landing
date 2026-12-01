// Writes resized WebP copies of every raster image in public/images to
// public/_img (one per width in src/utils/imageVariants.mjs). Runs before
// `npm run build` (prebuild); unchanged images are skipped, so repeat builds
// are fast. Images are never enlarged: a width larger than the original gets
// the original size (the original bytes, when it is already WebP).
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { RASTER, allWidths, variantPath } from "../src/utils/imageVariants.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC_DIR = path.join(ROOT, "public", "images");
const QUALITY = 80;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])));
  return nested.flat();
}

const isFresh = async (out, srcMtime) => {
  try {
    return (await fs.stat(out)).mtimeMs >= srcMtime;
  } catch {
    return false;
  }
};

const files = (await walk(SRC_DIR)).filter((f) => RASTER.test(f));
let written = 0;
let skipped = 0;

for (const file of files) {
  const src = "/" + path.relative(path.join(ROOT, "public"), file).split(path.sep).join("/");
  const { mtimeMs } = await fs.stat(file);
  const { width: originalWidth } = await sharp(file).metadata();

  for (const width of allWidths) {
    const out = path.join(ROOT, "public", variantPath(src, width));
    if (await isFresh(out, mtimeMs)) {
      skipped++;
      continue;
    }
    await fs.mkdir(path.dirname(out), { recursive: true });
    if (width >= originalWidth && /\.webp$/i.test(file)) {
      await fs.copyFile(file, out);
    } else {
      await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(out);
    }
    written++;
  }
}

console.log(`build-images: ${files.length} images, ${written} variants written, ${skipped} up to date`);
