/**
 * ЕДИНЫЙ КОНФИГ САЙТА ALTYN URPAQ
 * -------------------------------------------------------------
 * Здесь хранятся все данные садика, ссылки, фото, документы и карта.
 * Тексты интерфейса и переводы — в src/config/i18n.ts.
 * Пути к файлам указывайте от папки public, начиная со слеша:
 * "/main-page.png" → файл public/main-page.png
 */

export type Lang = "ru" | "kz";
export type Localized = Record<Lang, string>;

export const site = {
  name: "ALTYN URPAQ",
  legalName: "ТОО «ALD MUS»",

  phone: {
    display: "+7 700 101 22 10",
    href: "tel:+77001012210",
  },
  /** Дополнительный телефон */
  phone2: {
    display: "+7 777 187 42 48",
    href: "tel:+77771874248",
  },
  whatsapp: "https://wa.me/77001012210",
  instagram: {
    handle: "altyn_urpag_almaty",
    url: "https://www.instagram.com/altyn_urpag_almaty/",
  },

  hours: "08:00–18:30",
  ages: "2–5",
  groupsCount: 3,
  clubsCount: 4,
  mealsCount: 5,

  address: {
    ru: "г. Алматы, Ауэзовский район, мкр. Шабыт, дом 21",
    kz: "Алматы қ., Әуезов ауданы, Шабыт ш/а, 21 үй",
  } satisfies Localized,
};

/* ---------------------------------------------------------------
 * ГЛАВНЫЙ ЭКРАН
 * image — фото садика (public/main-page.png). Если файла нет,
 *         показывается иллюстрация-заглушка.
 * video — видео (например "/main-page2.mp4"). Пока null — видео
 *         не используется. После добавления файла в public укажите
 *         путь: video: "/main-page2.mp4"
 * ------------------------------------------------------------- */
export const hero = {
  image: "/main-page.png",
  video: null as string | null, // "/main-page2.mp4"
  videoPoster: "/main-page.png",
};

/* ---------------------------------------------------------------
 * ГАЛЕРЕЯ
 * Положите фото в public/gallery/ и перечислите их здесь:
 *   { src: "/gallery/1.jpg", alt: { ru: "Прогулка", kz: "Серуен" } },
 * Пока массив пустой — показываются нарисованные заглушки
 * (это не реальные фото садика).
 * ------------------------------------------------------------- */
export type GalleryPhoto = { src: string; alt: Localized };

export const gallery: GalleryPhoto[] = [
  // { src: "/gallery/1.jpg", alt: { ru: "Наша группа", kz: "Біздің топ" } },
];

/* ---------------------------------------------------------------
 * ДОКУМЕНТЫ
 * Добавьте ссылки на Google Drive, Облако Mail.ru и т.д.
 *   {
 *     title: { ru: "Устав", kz: "Жарғы" },
 *     url: "https://drive.google.com/...",
 *     provider: "google",          // "google" | "mailru" | "yandex" | "other"
 *   },
 * Пока массив пустой — раздел показывает аккуратную заглушку
 * без неработающих кнопок.
 * ------------------------------------------------------------- */
export type DocProvider = "google" | "mailru" | "yandex" | "other";
export type DocumentLink = { title: Localized; url: string; provider: DocProvider };

export const documents: DocumentLink[] = [];

/* ---------------------------------------------------------------
 * КАРТА 2GIS
 * embedUrl — ссылка для <iframe> (виджет карты 2GIS).
 *            Например: https://widgets.2gis.com/widget?type=firmsonmap&options=...
 * routeUrl — ссылка «Построить маршрут» / карточка организации в 2GIS,
 *            например https://2gis.kz/almaty/firm/...
 * Пока null — показывается иллюстрированная заглушка без кнопки.
 * ------------------------------------------------------------- */
export const map2gis = {
  embedUrl: null as string | null,
  routeUrl: null as string | null,
};

/** Якорные разделы (порядок = порядок в меню). Главная в меню не выводится. */
export const sectionIds = [
  "about",
  "groups",
  "nutrition",
  "clubs",
  "gallery",
  "documents",
  "contacts",
] as const;
export type SectionId = (typeof sectionIds)[number];
