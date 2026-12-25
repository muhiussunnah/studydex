import type { NextConfig } from "next";
import slugRedirects from "./src/config/slug-redirects.json";

const nextConfig: NextConfig = {
  // The Cloudflare build (OpenNext) packs the standalone output into a Worker.
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Fail hard on type errors (spec: zero TS errors),
  // but do not let a lint config hiccup block the production build. Lint is
  // still enforced locally / in CI via `npm run lint`.
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  // 301s from the old mechanically-truncated slugs to the clean word-boundary
  // slugs, for the handful of pages that were already live when we renamed them.
  async redirects() {
    // Real 301 (not Next's default 308) for permanent moves and merged duplicates.
    return slugRedirects.map((r) => ({
      source: r.source,
      destination: r.destination,
      statusCode: r.permanent ? 301 : 302,
    }));
  },
  async headers() {
    return [
      {
        // Long-lived immutable caching for build assets (on Cloudflare: public/_headers).
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

// Optional bundle analysis (dev/CI only — @next/bundle-analyzer is a devDependency
// and is never required during the production build).
let config: NextConfig = nextConfig;
if (process.env.ANALYZE === "true") {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const withBundleAnalyzer = require("@next/bundle-analyzer")({ enabled: true });
  config = withBundleAnalyzer(nextConfig);
}

export default config;
