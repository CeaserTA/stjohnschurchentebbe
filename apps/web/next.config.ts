import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@stjohns/ui", "@stjohns/shared"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/church-location",
        destination: "/visit",
        permanent: true,
      },
      {
        source: "/faqs",
        destination: "/visit",
        permanent: true,
      },
      {
        source: "/history",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/give",
        destination: "/giving",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
