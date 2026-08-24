import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    remotePatterns: [new URL("https://images.pexels.com/**")],
  },
};

export default nextConfig;
