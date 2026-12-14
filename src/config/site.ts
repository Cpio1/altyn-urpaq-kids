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
    handle: "altyn__urpaq__almaty",
    url: "https://www.instagram.com/altyn__urpaq__almaty/",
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
 * cover  — фото-обложка карточки помещения (если не указано — первое фото помещения)
 * Порядок в массиве = порядок фото в слайд-шоу помещения (обложка всегда первая).
 * Помещение без фотографий на сайте не показывается.
 * ------------------------------------------------------------- */
/** Помещения для раздела «Обзор детского сада». */
export const roomKeys = ["groups", "play", "bedrooms", "canteen", "halls", "territory"] as const;
export type RoomKey = (typeof roomKeys)[number];

export type GalleryPhoto = { src: string; small?: string; width: number; height: number; room: RoomKey; focus?: string; cover?: boolean; alt: Localized };
type PhotoOpts = { cover?: boolean; focus?: string };

/** Фото из public/gallery/ (полный размер) и public/gallery/sm/ (облегчённая копия). */
const photo = (name: string, width: number, height: number, room: RoomKey, alt: Localized, opts: PhotoOpts = {}): GalleryPhoto => ({
  src: `/gallery/${name}`,
  small: `/gallery/sm/${name}`,
  width,
  height,
  room,
  alt,
  ...opts,
});

/**
 * Фото из любой папки public/: оригинал лежит в <dir>/, для сайта используются
 * уменьшенные копии <dir>/lg/ (1600 px по длинной стороне) и <dir>/sm/ (800 px).
 * width/height — размеры копии из lg/.
 */
const photoIn = (dir: string, name: string, width: number, height: number, room: RoomKey, alt: Localized, opts: PhotoOpts = {}): GalleryPhoto => ({
  src: `${dir}/lg/${name}`,
  small: `${dir}/sm/${name}`,
  width,
  height,
  room,
  alt,
  ...opts,
});

export const gallery: GalleryPhoto[] = [
  // Групповые комнаты
  photo("image18.jpeg", 960, 1280, "groups", { ru: "Групповая комната", kz: "Топ бөлмесі" }, { cover: true }),
  photo("image5.jpeg", 960, 1280, "groups", { ru: "Светлая групповая комната", kz: "Жарық топ бөлмесі" }),
  photo("image16.jpeg", 960, 1280, "groups", { ru: "Просторный класс", kz: "Кең сынып" }),
  photo("image11.jpeg", 960, 1280, "groups", { ru: "Учебный класс", kz: "Оқу сыныбы" }),
  photo("image19.jpeg", 960, 1280, "groups", { ru: "Класс для развивающих занятий", kz: "Дамытушы сабақтар сыныбы" }),
  photo("image3.jpeg", 960, 1280, "groups", { ru: "Национальный уголок «Ұлттық бұрыш»", kz: "«Ұлттық бұрыш»" }),
  photo("image7.jpeg", 960, 1280, "groups", { ru: "Учимся писать", kz: "Жазуды үйренеміз" }),
  photo("image1.jpeg", 960, 1280, "groups", { ru: "Праздник в группе", kz: "Топтағы мереке" }),
  photo("image2.jpeg", 960, 1280, "groups", { ru: "Праздничный стол готов", kz: "Мерекелік дастарқан дайын" }),
  // Игровые комнаты
  photo("image4.jpeg", 960, 1280, "play", { ru: "Игровой уголок", kz: "Ойын бұрышы" }, { cover: true }),
  photo("image14.jpeg", 1280, 960, "play", { ru: "Яркая игровая комната", kz: "Жарқын ойын бөлмесі" }),
  photo("image15.jpeg", 1280, 960, "play", { ru: "Комната для занятий", kz: "Сабақ бөлмесі" }),
  photo("image8.jpeg", 960, 1280, "play", { ru: "Строим из конструктора", kz: "Конструктордан құрастырамыз" }),
  photo("image6.jpeg", 960, 1280, "play", { ru: "Игрушки и развивающие игры", kz: "Ойыншықтар мен дамытушы ойындар" }),
  // Спальни
  photoIn("/images/bedrooms", "bedroom2.jpeg", 1200, 1600, "bedrooms", { ru: "Просторная спальня", kz: "Кең жатын бөлме" }, { cover: true }),
  photoIn("/images/bedrooms", "bedroom3.jpeg", 1200, 1600, "bedrooms", { ru: "Спальня с яркими кроватками", kz: "Жарқын төсектері бар жатын бөлме" }),
  photoIn("/images/bedrooms", "bedroom1.jpeg", 1200, 1600, "bedrooms", { ru: "Светлая спальня", kz: "Жарық жатын бөлме" }),
  photo("image13.jpeg", 960, 1280, "bedrooms", { ru: "Уютная спальня", kz: "Жайлы жатын бөлме" }),
  photo("image17.jpeg", 960, 1280, "bedrooms", { ru: "Спальня для дневного сна", kz: "Түскі ұйқыға арналған жатын бөлме" }),
  photo("image12.jpeg", 1280, 960, "bedrooms", { ru: "Спальня младшей группы", kz: "Кіші топтың жатын бөлмесі" }),
  // Столовая
  photoIn("/gallery", "kitchen.jpeg", 1200, 1600, "canteen", { ru: "Столовая", kz: "Асхана" }, { cover: true }),
  // Залы для занятий
  photo("image9.jpeg", 1200, 1600, "halls", { ru: "Тренировка по таэквондо", kz: "Таэквондо жаттығуы" }, { cover: true }),
  photo("image10.jpeg", 1200, 1600, "halls", { ru: "Растяжка на занятии спортом", kz: "Спорт сабағында созылу" }),
  // Территория
  photo("image20.jpeg", 960, 1280, "territory", { ru: "Здание детского сада", kz: "Балабақша ғимараты" }, { cover: true }),
  photoIn("/gallery", "image22.jpeg", 1600, 1200, "territory", { ru: "Ворота детского сада ALTYN URPAQ", kz: "ALTYN URPAQ балабақшасының қақпасы" }),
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
 * Ссылка на облачную папку с документами садика (открывается в новой вкладке).
 * ------------------------------------------------------------- */
export const documentsUrl = "https://cloud.mail.ru/public/KgZj/Sb6FUMb1P";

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
