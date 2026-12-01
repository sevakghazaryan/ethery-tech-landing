import { deviceSizes, imageSizes } from './src/utils/imageVariants.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'build',
  trailingSlash: true,
  // Static export: images are resized at build time (scripts/build-images.mjs,
  // run as "prebuild") and the custom loader points srcset at those copies.
  images: {
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.ts',
    deviceSizes,
    imageSizes,
    qualities: [75, 90, 100],
  },
};

export default nextConfig;
