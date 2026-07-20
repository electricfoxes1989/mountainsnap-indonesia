import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // Default language lives at /en; the bare root and the old
      // unprefixed station URLs redirect there.
      { source: "/", destination: "/en", permanent: false },
      { source: "/station/:slug", destination: "/en/station/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
