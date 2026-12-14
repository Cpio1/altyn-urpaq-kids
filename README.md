# ALTYN URPAQ — лендинг детского сада

Next.js 16 + TypeScript + Tailwind CSS 4, статический экспорт для GitHub Pages.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статический сайт в папке out/
```

## Где что менять

| Что | Файл |
| --- | --- |
| Телефон, WhatsApp, Instagram, адрес, режим | `src/config/site.ts` → `site` |
| Фото / видео главного экрана | `src/config/site.ts` → `hero` |
| Фотографии галереи | `src/config/site.ts` → `gallery` (файлы в `public/gallery/`) |
| Документы (Google Drive, Облако Mail.ru…) | `src/config/site.ts` → `documents` |
| Карта и маршрут 2GIS | `src/config/site.ts` → `map2gis` |
| Все тексты RU / KZ | `src/config/i18n.ts` |

### Фото главного экрана
Фото главного экрана — `public/gallery/main-page.jpeg` (облегчённая копия для телефонов — `public/gallery/sm/main-page.jpeg`).

### Видео
Положите `public/gallery/main-page2.mp4` и укажите в `site.ts`: `video: "/gallery/main-page2.mp4"`.
Видео стартует без звука (браузеры запрещают автозвук), кнопка «Включить звук» включает его.

### Галерея
```ts
export const gallery = [
  photo("image1.jpeg", 960, 1280, { ru: "Прогулка", kz: "Серуен" }), // имя, ширина, высота, подпись
];
```
Фото лежат в `public/gallery/`, облегчённые копии (600×800 / 800×600) — в `public/gallery/sm/`.
Для каждого фото укажите ширину и высоту — горизонтальные фото показываются целиком, без обрезки.
По нажатию фото открывается на весь экран (стрелки, клавиатура, свайп).
Если фото больше, чем помещается на экран (5 на десктопе, 4 на планшете, 4 на телефоне), появляется пагинация.

### Меню питания
Файл `src/data/menu.ts`: недели хранятся отдельно (`week1`, `week2`). Чтобы добавить 3-ю неделю,
скопируйте `week2`, поменяйте номер, название и блюда и допишите в `menuWeeks`.
`portion: null` — выход порции не показывается (пока не уточнён).

### Наш день
Файл `src/config/schedule.ts`: пункты распорядка; `time: null` — время не показывается.

### Кружки: фото и видео
Положите файлы (JPG, JPEG, PNG, WebP, MP4) в `public/images/activities/<кружок>/`
и впишите их имена в `src/config/clubs.ts`. Пока списки пустые — в окне кружка заглушка.

### Видеоэкскурсия
Положите MP4 в `public/videos/tour/` и укажите путь в `tourVideo` (`src/config/site.ts`).
Пока `src: null` — плеер не показывается, раздел «Обзор детского сада» выводит фото помещений.

### Отзывы родителей
`src/config/reviews.ts`: ссылка на актуальные истории Instagram и массив настоящих отзывов
(только с согласия авторов). Пока массив пуст — показывается только кнопка Instagram.

### Запись в детский сад
Форма открывает WhatsApp (+7 700 101 22 10) с готовым сообщением. Данные нигде не сохраняются.

### Документы
```ts
export const documents = [
  { title: { ru: "Устав", kz: "Жарғы" }, url: "https://drive.google.com/...", provider: "google" },
];
```

### 2GIS
В 2GIS: «Поделиться» → «Виджет карты», скопируйте ссылку из `src` iframe в `embedUrl`,
а ссылку на карточку организации — в `routeUrl` (появится кнопка «Маршрут в 2GIS»).

## Деплой на GitHub Pages

1. Запушьте проект в ветку `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` соберёт и опубликует сайт.

basePath выбирается автоматически по фактическому адресу публикации
(шаг `actions/configure-pages` читает настройки Settings → Pages → Custom domain):
- домен не указан → `https://<user>.github.io/<repo>/`, basePath `/<repo>`;
- указан собственный домен (`altyn-urpaq.edu.kz`) → basePath пустой, ресурсы грузятся от корня.

Файл `public/CNAME` на выбор basePath не влияет. При деплое через GitHub Actions
домен задаётся только в настройках Pages.

**После включения или отключения собственного домена в настройках Pages
перезапустите деплой**: Actions → Deploy to GitHub Pages → Run workflow.
Само изменение настроек сайт не пересобирает.
