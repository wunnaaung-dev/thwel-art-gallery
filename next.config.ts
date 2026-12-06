import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes everything to /out.
  // Cache Components and Partial Prefetching are not supported with static export.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
