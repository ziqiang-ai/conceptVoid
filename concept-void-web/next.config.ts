import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = dirname(fileURLToPath(import.meta.url));
const distDir = process.env.NEXT_DIST_DIR;

const nextConfig: NextConfig = {
  typedRoutes: true,
  ...(distDir ? { distDir } : {}),
  turbopack: {
    root: appDir,
  },
};

export default nextConfig;

