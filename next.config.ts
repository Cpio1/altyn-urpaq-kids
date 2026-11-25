import type { NextConfig } from "next";

/**
 * basePath для GitHub Pages.
 *  - https://<user>.github.io/<repo>/  → NEXT_PUBLIC_BASE_PATH="/<repo>"
 *  - собственный домен (CNAME)         → NEXT_PUBLIC_BASE_PATH="" (пусто)
 * Значение выставляется автоматически в .github/workflows/deploy.yml.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
};

export default nextConfig;
