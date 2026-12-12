import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Images are pre-resized and compressed to WebP at build time by
  // scripts/optimize-images.mjs, so the Vercel Image Optimization quota is not used.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/(media|images|fonts)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
