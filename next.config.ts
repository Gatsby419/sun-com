import type { NextConfig } from "next";

const accountApiOrigin = process.env.ACCOUNT_API_ORIGIN?.trim().replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(accountApiOrigin && {
    env: { NEXT_PUBLIC_API_URL: "/api" },
    async rewrites() {
      return [
        {
          source: "/api/:path*",
          destination: `${accountApiOrigin}/api/:path*`,
        },
      ];
    },
  }),
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
