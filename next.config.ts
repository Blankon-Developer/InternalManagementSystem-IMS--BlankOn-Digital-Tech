import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // basePath memastikan seluruh routing Next.js dan asset bundles (_next/static)
  // berjalan di bawah path /internal ketika digabung dalam 1 domain www.blankon.tech
  basePath: "/internal",
  trailingSlash: true,
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'recharts',
      'date-fns',
    ],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "avatar.vercel.sh",
      },
      {
        protocol: "https",
        hostname: "www.blankon.tech",
      },
      {
        protocol: "https",
        hostname: "assets.vercel.com",
      },
    ],
  },
  output: "export",
};

export default nextConfig;
