import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { site } from "@/config/site";
import "./globals.css";

// Nunito полностью поддерживает кириллицу и казахские буквы: Ә Ғ Қ Ң Ө Ұ Ү І Һ
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
});

// завершающий "/" обязателен, чтобы og-image.png резолвился внутри /<repo>/
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/?$/, "/");
const title = "ALTYN URPAQ — детский сад в Алматы, мкр. Шабыт";
const description =
  "Детский сад «ALTYN URPAQ» (ТОО «ALD MUS») в Алматы, Ауэзовский район, мкр. Шабыт, 21. Дети 2–5 лет, 3 группы, пятиразовое питание, танцы, таэквондо, ИЗО и ментальная арифметика. Режим 08:00–18:30.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: site.name,
  keywords: ["детский сад", "Алматы", "Шабыт", "Ауэзовский район", "ALTYN URPAQ", "балабақша", "ALD MUS"],
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    alternateLocale: ["kk_KZ"],
    siteName: site.name,
    title,
    description,
    url: "./",
    images: [{ url: "og-image.png", width: 1200, height: 630, alt: "ALTYN URPAQ" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["og-image.png"] },
  robots: { index: true, follow: true },
  other: { "color-scheme": "light only", "supported-color-schemes": "light only" },
};

export const viewport: Viewport = {
  themeColor: "#FFF8E7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={nunito.variable} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
