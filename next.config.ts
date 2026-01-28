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
        hostname: "logodix.com",
      },
      {
        protocol: "https",
        hostname: "d11o8pt3cttu38.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "e7.pngegg.com",
      },
      {
        protocol: "https",
        hostname: "www.citypng.com",
      },
    ],
  },
};

export default nextConfig;
