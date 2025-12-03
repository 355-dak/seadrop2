import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // distDir: "build", // This replaces --dist-dir
  // output: "export", // This replaces --output
  output: process.env.VERCEL ? "standalone" : undefined,

  eslint: {
    // Disable ESLint during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Disable TypeScript errors during builds
    ignoreBuildErrors: true,
  },
  /* your other config options here */
};

export default nextConfig;
