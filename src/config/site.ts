/**
 * ЕДИНЫЙ КОНФИГ САЙТА ALTYN URPAQ
 * -------------------------------------------------------------
 * Здесь хранятся все данные садика, ссылки, фото, документы и карта.
 * Тексты интерфейса и переводы — в src/config/i18n.ts.
 * Пути к файлам указывайте от папки public, начиная со слеша:
 * "/gallery/main-page.jpeg" → файл public/gallery/main-page.jpeg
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
 * image      — фото садика для десктопа (public/gallery/main-page.jpeg)
 * imageSmall — облегчённая копия того же фото для телефонов
 * video      — видео (например "/gallery/main-page2.mp4"). Пока null —
 *              видео не используется. После добавления файла в public
 *              укажите путь — появится кнопка включения/выключения звука.
 * ------------------------------------------------------------- */
export const hero = {
  image: "/gallery/main-page.jpeg",
  imageSmall: "/gallery/sm/main-page.jpeg",
  imageWidth: 960,
  video: null as string | null, // "/gallery/main-page2.mp4"
  videoPoster: "/gallery/main-page.jpeg",
};

/* ---------------------------------------------------------------
 * ГАЛЕРЕЯ
 * src    — фото в полном размере (десктоп и полноэкранный просмотр)
 * small  — облегчённая копия 600×800 для телефонов (public/gallery/sm/)
 * width  — ширина исходного файла в пикселях
 * focus  — необязательно: какую часть фото держать в кадре (CSS object-position)
 * Порядок в массиве = порядок в галерее.
 * ------------------------------------------------------------- */
export type GalleryPhoto = { src: string; small?: string; width: number; focus?: string; alt: Localized };

const photo = (name: string, width: number, alt: Localized, focus?: string): GalleryPhoto => ({
  src: `/gallery/${name}`,
  small: `/gallery/sm/${name}`,
  width,
  focus,
  alt,
});

export const gallery: GalleryPhoto[] = [
  photo("image1.jpeg", 960, { ru: "Праздник в группе", kz: "Топтағы мереке" }),
  photo("image7.jpeg", 960, { ru: "Учимся писать", kz: "Жазуды үйренеміз" }),
  photo("image4.jpeg", 960, { ru: "Игровой уголок", kz: "Ойын бұрышы" }),
  photo("image9.jpeg", 1200, { ru: "Тренировка по таэквондо", kz: "Таэквондо жаттығуы" }),
  photo("image3.jpeg", 960, { ru: "Национальный уголок «Ұлттық бұрыш»", kz: "«Ұлттық бұрыш»" }),
  photo("image8.jpeg", 960, { ru: "Строим из конструктора", kz: "Конструктордан құрастырамыз" }),
  photo("image5.jpeg", 960, { ru: "Светлая групповая комната", kz: "Жарық топ бөлмесі" }),
  photo("image10.jpeg", 1200, { ru: "Растяжка на занятии спортом", kz: "Спорт сабағында созылу" }),
  photo("image2.jpeg", 960, { ru: "Праздничный стол готов", kz: "Мерекелік дастарқан дайын" }),
  photo("image6.jpeg", 960, { ru: "Игрушки и развивающие игры", kz: "Ойыншықтар мен дамытушы ойындар" }),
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
