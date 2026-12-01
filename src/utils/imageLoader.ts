import { RASTER, variantPath } from "./imageVariants.mjs";

// next/image loader for the static export: maps each requested width to the
// pre-built WebP copy (see imageVariants.mjs). SVGs and anything outside
// /images/ are served unchanged. In `next dev` the copies may not exist yet,
// so the original is used (the query only marks the width for next/image).
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  if (!src.startsWith("/images/") || !RASTER.test(src)) return src;
  return variantPath(src, width);
}
