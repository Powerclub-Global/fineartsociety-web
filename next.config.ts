import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/contact", destination: "/inquire", permanent: true },
      { source: "/Index", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
