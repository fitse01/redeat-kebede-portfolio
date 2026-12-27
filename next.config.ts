import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 builds plain HTML/CSS/JS into `out/` for hosts that only serve
 * files (e.g. Hostinger shared hosting). Static exports don't support Cache
 * Components, Partial Prefetching or the built-in image optimizer, so they are
 * switched off in that mode only; the Vercel build is unchanged.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // In export mode only .tsx routes are built: robots.ts and sitemap.ts are
  // skipped and scripts/export-static.mjs writes robots.txt and sitemap.xml.
  ...(staticExport ? { output: "export" as const, pageExtensions: ["tsx"] } : {}),
  // Same URLs on Vercel and Hostinger (Apache serves folders as /path/).
  trailingSlash: true,
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  images: {
    unoptimized: staticExport,
    // Sample project covers are served from Unsplash's CDN
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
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
