import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },

      // Facebook / Messenger CDN
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
      },

      // Instagram CDN
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
      },

      // Twitter / X images
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
      },
    ],
  },
};

export default nextConfig;