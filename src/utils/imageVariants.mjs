// Responsive image variants for the static export.
//
// `next build` with `output: "export"` cannot resize images on a server, so
// scripts/build-images.mjs writes resized WebP copies of every raster image in
// public/images to public/_img before each build, and src/utils/imageLoader.ts
// points next/image's srcset at them. Browsers then download the smallest copy
// that is sharp on their screen. The originals stay in public/images (Open Graph
// and structured data use them).

/** Widths next/image may request; build-images.mjs writes one file per width. */
export const deviceSizes = [640, 828, 1080, 1200, 1600];
export const imageSizes = [128, 256, 384];
export const allWidths = [...imageSizes, ...deviceSizes];

export const RASTER = /\.(webp|png|jpe?g)$/i;

/** "/images/products/items/et_net_100.webp", 640 -> "/_img/products/items/et_net_100-640.webp" */
export const variantPath = (src, width) =>
  `/_img/${src.slice("/images/".length).replace(RASTER, "").replace(/\s+/g, "-")}-${width}.webp`;
