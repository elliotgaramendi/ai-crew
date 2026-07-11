import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.postimg.cc",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
  output: "standalone",
  reactCompiler: true,
  transpilePackages: ["three"],
};

export default nextConfig;
