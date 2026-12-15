import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-sized and compressed to WebP by scripts/optimize-images.mjs,
  // so skip the Vercel Image Optimization service (and its quota).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
