import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@nytout/shared", "@nytout/db"],
};

export default nextConfig;
