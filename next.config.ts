import type { NextConfig } from "next";

/**
 * basePath для GitHub Pages. Значение передаёт .github/workflows/deploy.yml
 * из actions/configure-pages (фактический адрес публикации в настройках Pages):
 *  - https://cpio1.github.io/altyn-urpaq-kids/ → NEXT_PUBLIC_BASE_PATH="/altyn-urpaq-kids"
 *  - собственный домен altyn-urpaq.edu.kz       → NEXT_PUBLIC_BASE_PATH="" (пусто)
 *
 * assetPrefix не задаём: basePath сам добавляет префикс к /_next/ (CSS, JS, шрифты),
 * а отдельный assetPrefix только создаёт риск рассинхронизации путей.
 * Файлы из public/ (фото, видео, документы) получают префикс через src/lib/asset.ts.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
  reactStrictMode: true,
};

export default nextConfig;
