/**
 * Добавляет basePath к пути файла из public/.
 * Нужен для <img>, <video>, <source>: на GitHub Pages сайт может жить по адресу
 * /<repo>/, а на собственном домене — от корня.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");

export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
