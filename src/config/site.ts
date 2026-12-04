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
 * height — высота исходного файла (по ширине и высоте галерея понимает,
 *          горизонтальное фото или вертикальное, и не обрезает его)
 * room   — помещение: groups (групповые), play (игровые), bedrooms (спальни),
 *          canteen (столовая), halls (залы для занятий), territory (территория)
 * focus  — необязательно: какую часть фото держать в кадре (CSS object-position)
 * Порядок в массиве = порядок в галерее.
 * ------------------------------------------------------------- */
/** Помещения для раздела «Обзор детского сада». */
export const roomKeys = ["groups", "play", "bedrooms", "canteen", "halls", "territory"] as const;
export type RoomKey = (typeof roomKeys)[number];

export type GalleryPhoto = { src: string; small?: string; width: number; height: number; room: RoomKey; focus?: string; alt: Localized };

const photo = (name: string, width: number, height: number, room: RoomKey, alt: Localized, focus?: string): GalleryPhoto => ({
  src: `/gallery/${name}`,
  small: `/gallery/sm/${name}`,
  width,
  height,
  room,
  focus,
  alt,
});

export const gallery: GalleryPhoto[] = [
  photo("image20.jpeg", 960, 1280, "territory", { ru: "Здание детского сада", kz: "Балабақша ғимараты" }),
  photo("image1.jpeg", 960, 1280, "groups", { ru: "Праздник в группе", kz: "Топтағы мереке" }),
  photo("image14.jpeg", 1280, 960, "play", { ru: "Яркая игровая комната", kz: "Жарқын ойын бөлмесі" }),
  photo("image7.jpeg", 960, 1280, "groups", { ru: "Учимся писать", kz: "Жазуды үйренеміз" }),
  photo("image11.jpeg", 960, 1280, "groups", { ru: "Учебный класс", kz: "Оқу сыныбы" }),
  photo("image4.jpeg", 960, 1280, "play", { ru: "Игровой уголок", kz: "Ойын бұрышы" }),
  photo("image9.jpeg", 1200, 1600, "halls", { ru: "Тренировка по таэквондо", kz: "Таэквондо жаттығуы" }),
  photo("image13.jpeg", 960, 1280, "bedrooms", { ru: "Уютная спальня", kz: "Жайлы жатын бөлме" }),
  photo("image3.jpeg", 960, 1280, "groups", { ru: "Национальный уголок «Ұлттық бұрыш»", kz: "«Ұлттық бұрыш»" }),
  photo("image18.jpeg", 960, 1280, "groups", { ru: "Групповая комната", kz: "Топ бөлмесі" }),
  photo("image8.jpeg", 960, 1280, "play", { ru: "Строим из конструктора", kz: "Конструктордан құрастырамыз" }),
  photo("image15.jpeg", 1280, 960, "play", { ru: "Комната для занятий", kz: "Сабақ бөлмесі" }),
  photo("image5.jpeg", 960, 1280, "groups", { ru: "Светлая групповая комната", kz: "Жарық топ бөлмесі" }),
  photo("image10.jpeg", 1200, 1600, "halls", { ru: "Растяжка на занятии спортом", kz: "Спорт сабағында созылу" }),
  photo("image16.jpeg", 960, 1280, "groups", { ru: "Просторный класс", kz: "Кең сынып" }),
  photo("image17.jpeg", 960, 1280, "bedrooms", { ru: "Спальня для дневного сна", kz: "Түскі ұйқыға арналған жатын бөлме" }),
  photo("image2.jpeg", 960, 1280, "groups", { ru: "Праздничный стол готов", kz: "Мерекелік дастарқан дайын" }),
  photo("image19.jpeg", 960, 1280, "groups", { ru: "Класс для развивающих занятий", kz: "Дамытушы сабақтар сыныбы" }),
  photo("image12.jpeg", 1280, 960, "bedrooms", { ru: "Спальня младшей группы", kz: "Кіші топтың жатын бөлмесі" }),
  photo("image6.jpeg", 960, 1280, "play", { ru: "Игрушки и развивающие игры", kz: "Ойыншықтар мен дамытушы ойындар" }),
  photo("image21.jpeg", 960, 1280, "territory", { ru: "Зелёный двор и беседка", kz: "Жасыл аула мен шатыр" }),
];

/* ---------------------------------------------------------------
 * ВИДЕОЭКСКУРСИЯ (раздел «Обзор детского сада»)
 * Положите видео в public/videos/tour/ (формат MP4, H.264) и укажите путь:
 *   src:    "/videos/tour/tour.mp4"
 *   poster: "/videos/tour/poster.jpg" — обложка (JPG/PNG/WebP). Если не указана,
 *           используется фото main-page.
 * Пока src = null — плеер не показывается, раздел выводит фотографии помещений.
 * Видео загружается только после нажатия кнопки воспроизведения.
 * ------------------------------------------------------------- */
export const tourVideo = {
  src: null as string | null,
  poster: null as string | null,
};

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
  "day",
  "clubs",
  "gallery",
  "documents",
  "reviews",
  "contacts",
] as const;
export type SectionId = (typeof sectionIds)[number];
