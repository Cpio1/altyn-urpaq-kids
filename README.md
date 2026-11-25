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
Положите `public/main-page.png`. Пока файла нет, показывается иллюстрация.

### Видео
Положите `public/main-page2.mp4` и укажите в `site.ts`: `video: "/main-page2.mp4"`.
Видео стартует без звука (браузеры запрещают автозвук), кнопка «Включить звук» включает его.

### Галерея
```ts
export const gallery = [
  { src: "/gallery/1.jpg", alt: { ru: "Прогулка", kz: "Серуен" } },
];
```
Пока массив пуст, показываются нарисованные заглушки с подписью, что это не настоящие фото.
Если фото больше, чем помещается на экран (7 на десктопе, 4 на телефоне), появляется пагинация.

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

basePath выбирается автоматически:
- `https://<user>.github.io/<repo>/` — basePath `/<repo>`;
- собственный домен — добавьте файл `public/CNAME` с доменом (например `altynurpaq.kz`), basePath станет пустым.
