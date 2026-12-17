import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats for photography in /public/images.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  experimental: {
    // Tree-shake icon and animation imports.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: '/inter-junior-workspace', destination: '/programs/junior-skill-hut', permanent: true },
      { source: '/programs/cash-on-campus/detail', destination: '/programs/cash-on-campus', permanent: true },
    ];
  },

};

export default nextConfig;
