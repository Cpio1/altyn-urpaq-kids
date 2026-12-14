"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gallery, hero, roomKeys, tourVideo, type GalleryPhoto, type RoomKey } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { useScrollLock, useSwipe } from "../Modal";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { Leaf, Flower, Bird, Mushroom } from "../decor/Forest";
import { ChevronIcon, CloseIcon, ExpandIcon, PauseIcon, PlayIcon, ShrinkIcon, SoundOnIcon } from "../decor/Icons";

/** Интервал слайд-шоу в окне помещения. */
const SLIDE_MS = 4000;

type Room = { key: RoomKey; photos: GalleryPhoto[]; cover: GalleryPhoto };

/** Помещения с фотографиями (пустые не показываются); обложка — всегда первое фото слайд-шоу. */
const ROOMS: Room[] = roomKeys.flatMap((key) => {
  const list = gallery.filter((g) => g.room === key);
  if (list.length === 0) return [];
  const cover = list.find((g) => g.cover) ?? list[0];
  return [{ key, cover, photos: [cover, ...list.filter((g) => g !== cover)] }];
});

/*
 * Карточки помещений в стиле «Сказочного леса»: фото-обложка в рамке
 * неправильной формы (облако, волна, капля, арка, клякса) с цветной «тенью»-кляксой,
 * лёгкий наклон и «шахматный» сдвиг по вертикали.
 * Портретные обложки 3:4 стоят в ячейке 3:4 — без растяжения и обрезки;
 * горизонтальные показываются целиком поверх размытой копии того же кадра.
 */
const SHAPES = ["frame-cloud", "frame-wave", "frame-drop", "frame-arch", "frame-blob", "frame-wave"];
const BLOBS = ["blob-a", "blob-c", "blob-e", "blob-b", "blob-f", "blob-d"];
const TILT = [-2, 1.5, -1, 2, -1.5, 1];
const LIFT = ["lg:translate-y-0", "lg:translate-y-[6%]", "lg:translate-y-[1%]", "lg:translate-y-[7%]", "lg:translate-y-0", "lg:translate-y-[5%]"];
const LIFT_MOBILE = ["translate-y-0", "translate-y-[5%]"];
const ROOM_COLOR: Record<RoomKey, string> = {
  groups: "bg-sun",
  play: "bg-peach",
  bedrooms: "bg-lilac",
  canteen: "bg-rose",
  halls: "bg-sky",
  territory: "bg-moss",
};
// число колонок на десктопе зависит от числа помещений (классы — статические для Tailwind)
const LG_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** Фото без искажений: портретное — заполняет рамку 3:4, горизонтальное — целиком на размытой подложке. */
function CoverImage({ p, alt, sizes }: { p: GalleryPhoto; alt: string; sizes: string }) {
  const small = asset(p.small ?? p.src);
  const srcSet = p.small ? `${small} ${p.width > p.height ? 800 : 600}w, ${asset(p.src)} ${p.width}w` : undefined;
  if (p.width > p.height)
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={small} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-80 blur-lg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={small} srcSet={srcSet} sizes={sizes} width={p.width} height={p.height} alt={alt} loading="lazy" decoding="async" className="relative h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,.25)] transition-transform duration-700 group-hover:scale-105" />
      </>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={small}
      srcSet={srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={p.focus ? { objectPosition: p.focus } : undefined}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

/**
 * Видеоэкскурсия: красивая обложка с кнопкой воспроизведения.
 * Сам файл видео начинает загружаться только после нажатия (до этого — лишь обложка).
 * Управление звуком и полноэкранный режим — штатные кнопки плеера + своя кнопка «во весь экран».
 */
function TourPlayer({ src, poster }: { src: string; poster: string }) {
  const { t } = useLang();
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="relative">
      <div aria-hidden className="blob-a morph absolute -inset-[3%] translate-x-[2%] translate-y-[3%] bg-sun/70" />
      <div className="relative aspect-video w-full overflow-hidden rounded-[2.4rem] bg-forest shadow-[0_24px_40px_-26px_rgba(47,90,42,.9)] ring-[6px] ring-white">
        {started ? (
          <video
            ref={ref}
            src={asset(src)}
            poster={asset(poster)}
            controls
            autoPlay
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            aria-label={t.gallery.tour}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          <button type="button" onClick={() => setStarted(true)} aria-label={t.gallery.playTour} className="group absolute inset-0 block h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(poster)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-forest/70 via-forest/10 to-transparent" />
            <span className="pulse-ring blob-b absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-sun text-forest shadow-xl transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-110 lg:h-24 lg:w-24">
              <svg aria-hidden viewBox="0 0 24 24" className="ml-1 h-9 w-9 lg:h-11 lg:w-11" fill="currentColor">
                <path d="M8 5.5v13a1 1 0 001.5.9l10-6.5a1 1 0 000-1.7l-10-6.5A1 1 0 008 5.5z" />
              </svg>
            </span>
            <span className="absolute inset-x-4 bottom-4 mx-auto flex w-max max-w-[92%] items-center gap-2 rounded-full bg-cream/95 px-4 py-1.5 text-sm font-extrabold text-forest shadow lg:bottom-5 lg:text-base">
              <SoundOnIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{t.gallery.playTour}</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

type FsDocument = Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void };
const fsElement = () => {
  const d = document as FsDocument;
  return document.fullscreenElement ?? d.webkitFullscreenElement ?? null;
};
const exitFs = () => {
  const d = document as FsDocument;
  if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
  else d.webkitExitFullscreen?.();
};

/**
 * Окно помещения: слайд-шоу (каждые 4 секунды), стрелки, счётчик, точки,
 * полноэкранный режим и свайп на телефоне. Клавиши: ← → — листать, Esc — закрыть.
 * При prefers-reduced-motion слайд-шоу не запускается само — только по кнопке.
 */
function RoomViewer({ room, onClose }: { room: Room; onClose: () => void }) {
  const { t, lang } = useLang();
  const { photos } = room;
  const n = photos.length;
  const name = t.gallery.rooms[room.key];
  const color = ROOM_COLOR[room.key];

  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(() => n > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // полноэкранный просмотр: окно разворачивается на весь экран браузера и, где это
  // разрешено, переходит в системный полноэкранный режим (на iPhone его нет — остаётся первый вариант)
  const [fs, setFs] = useState(false);
  const fsRef = useRef(false);
  fsRef.current = fs;
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useScrollLock(true);
  const go = useCallback((d: number) => setIdx((i) => (i + d + n) % n), [n]);
  const swipe = useSwipe(() => go(1), () => go(-1));

  // автоматическое слайд-шоу; ручное переключение перезапускает отсчёт
  useEffect(() => {
    if (!playing || n < 2) return;
    const id = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [idx, playing, go, n]);

  // соседние фото подгружаются заранее — переключение без задержки
  useEffect(() => {
    if (n < 2) return;
    for (const d of [1, -1]) {
      const img = new Image();
      img.src = asset(photos[(idx + d + n) % n].src);
    }
  }, [idx, n, photos]);

  // фокус, клавиатура, полноэкранный режим
  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !fsElement()) {
        if (fsRef.current) setFs(false);
        else closeRef.current();
      }
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    // выход из системного полноэкранного режима (Esc, жест) сворачивает и окно
    const onFs = () => {
      if (!fsElement()) setFs(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
      if (fsElement()) exitFs();
      last?.focus?.({ preventScroll: true });
    };
  }, [go]);

  const toggleFs = () => {
    if (fs) {
      setFs(false);
      if (fsElement()) exitFs();
      return;
    }
    setFs(true);
    const d = document as FsDocument;
    const el = panel.current as FsElement | null;
    if (!el || !(document.fullscreenEnabled || d.webkitFullscreenEnabled)) return;
    try {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else el.webkitRequestFullscreen?.();
    } catch {
      /* остаётся развёрнутое окно */
    }
  };

  const p = photos[idx];
  const alt = p.alt[lang];
  const ctrl = "btn-bouncy flex h-11 w-11 shrink-0 items-center justify-center shadow-md";

  const arrows = (cls: string) =>
    n > 1 && (
      <>
        <button type="button" onClick={() => go(-1)} aria-label={t.ui.prev} className={`${ctrl} blob-a bg-sun text-forest ${cls}`}>
          <ChevronIcon dir="left" className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t.ui.next} className={`${ctrl} blob-c bg-sun text-forest ${cls}`}>
          <ChevronIcon className="h-6 w-6" />
        </button>
      </>
    );

  return createPortal(
    <div
      className={`lightbox-enter fixed inset-0 z-[70] flex items-center justify-center bg-[#1f2a1a]/80 backdrop-blur-sm ${fs ? "" : "p-2 sm:p-6"}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={`${name} · ${n} ${t.gallery.photo}`}
        className={
          fs
            ? "relative flex h-full w-full flex-col bg-[#1f2a1a] p-3 sm:p-5"
            : "modal-pop relative flex max-h-full w-full max-w-5xl flex-col rounded-[2rem_2.8rem_2.2rem_3rem] bg-cream p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:p-5"
        }
      >
        {!fs && (
          <>
            <Leaf className="sway pointer-events-none absolute -top-2 left-6 z-10 h-7 w-6" color="#65B849" />
            <Flower className="sway pointer-events-none absolute -right-1 -bottom-3 z-10 hidden h-9 w-7 sm:block" color="#FF9854" center="#FFD43B" />
          </>
        )}

        {/* заголовок: помещение и счётчик */}
        <div className={`flex min-w-0 items-center gap-2.5 sm:gap-3 sm:pr-14 pr-28`}>
          <span aria-hidden className={`blob-c h-7 w-7 shrink-0 ${color} ring-[3px] ring-white sm:h-9 sm:w-9`} />
          <h3 className={`min-w-0 truncate text-lg font-black sm:text-2xl ${fs ? "text-white" : "text-forest"}`}>{name}</h3>
          <span aria-live={playing ? "off" : "polite"} className="pebble shrink-0 bg-white px-3 py-1 text-sm font-black text-forest tabular-nums shadow-sm">
            {idx + 1} / {n}
          </span>
        </div>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.ui.close}
          className={`${ctrl} blob-b absolute top-2 right-2 z-20 bg-white text-forest sm:top-4 sm:right-4`}
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {/* сцена: фото целиком (object-contain) на размытой копии того же кадра */}
        <div
          {...swipe}
          className={`relative mt-3 touch-pan-y overflow-hidden rounded-[1.4rem_2rem_1.6rem_2.2rem] bg-forest select-none ${
            fs ? "min-h-0 flex-1" : "h-[min(62svh,40rem)] ring-[5px] ring-white sm:h-[min(64svh,44rem)]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={`bg-${idx}`} src={asset(p.small ?? p.src)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={idx} src={asset(p.src)} alt={alt} decoding="async" draggable={false} className="lightbox-img relative h-full w-full object-contain" />

          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between px-3 sm:flex [&>*]:pointer-events-auto">{arrows("")}</div>

          {playing && n > 1 && (
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-white/25">
              <div key={idx} className="slide-timer h-full bg-sun" style={{ ["--slide-ms" as string]: `${SLIDE_MS}ms` }} />
            </div>
          )}
        </div>

        {/* подпись и управление */}
        <div className="mt-3 flex items-center gap-2 sm:gap-3">
          {n > 1 && (
            <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? t.gallery.pause : t.gallery.play} aria-pressed={playing} className={`${ctrl} blob-d bg-leaf-dark text-white`}>
              {playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}
            </button>
          )}
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
            <p className={`max-w-full truncate text-center text-sm font-extrabold sm:text-base ${fs ? "text-white" : "text-forest"}`}>{alt}</p>
            {n > 1 && n <= 12 && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {photos.map((ph, i) => (
                  <button
                    key={ph.src}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`${i + 1} / ${n}`}
                    aria-current={i === idx}
                    className={`h-2.5 rounded-full transition-all duration-500 ${i === idx ? "w-7 bg-leaf" : "w-2.5 bg-moss hover:bg-leaf/60"}`}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-2 sm:hidden">{arrows("")}</div>
          <button type="button" onClick={toggleFs} aria-label={fs ? t.gallery.exitFullscreen : t.gallery.fullscreen} className={`${ctrl} blob-f hidden bg-sky text-forest sm:flex`}>
            {fs ? <ShrinkIcon className="h-5 w-5" /> : <ExpandIcon className="h-5 w-5" />}
          </button>
        </div>
        <button type="button" onClick={toggleFs} aria-label={fs ? t.gallery.exitFullscreen : t.gallery.fullscreen} className={`${ctrl} blob-f absolute top-2 right-15 z-20 bg-sky text-forest sm:hidden`}>
          {fs ? <ShrinkIcon className="h-5 w-5" /> : <ExpandIcon className="h-5 w-5" />}
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function Gallery() {
  const { t } = useLang();
  const hasTour = Boolean(tourVideo.src);
  const [openKey, setOpenKey] = useState<RoomKey | null>(null);
  const openRoom = ROOMS.find((r) => r.key === openKey) ?? null;
  const n = ROOMS.length;
  // десктоп: высота карточки ≤ 34svh (ширина ≤ 25.5svh) — раздел целиком помещается в экран
  const gridStyle = { ["--gmax" as string]: `calc(${n * 25.5}svh + ${(n - 1) * 1.5}rem)` };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section section-screen bg-[#DEF3FD] py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "5%", left: "12%", w: "66px", color: "#ffffff" },
          { top: "9%", left: "80%", w: "56px", color: "#FFDFAE", slow: true },
          { top: "88%", left: "70%", w: "48px", color: "#A3DA86", hideMobile: true },
        ]}
      />
      <div aria-hidden className="dots pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto w-full max-w-6xl px-4 lg:px-8">
        <SectionTitle id="gallery-title" title={t.gallery.title} lead={t.gallery.lead} accent="#65C7F7" />

        {n > 0 && (
          <div className={hasTour ? "mt-6 grid items-center gap-8 lg:mt-[3vh] lg:grid-cols-[1.25fr_1fr] lg:gap-10" : "mt-7 lg:mt-[3.5vh]"}>
            {hasTour && tourVideo.src && <TourPlayer src={tourVideo.src} poster={tourVideo.poster ?? hero.image} />}

            <Reveal className="relative">
              <Bird className="arc-fly absolute -top-9 right-[8%] w-9 lg:w-10" />
              <Leaf className="sway absolute -bottom-2 -left-1 z-10 w-5 lg:w-6" />
              <Flower className="sway-alt absolute -right-1 -bottom-3 z-10 w-6" color="#FFD43B" center="#FF9854" />
              <Mushroom className="absolute -bottom-3 left-[46%] z-10 hidden w-8 lg:block" />

              <ul
                style={gridStyle}
                className={`mx-auto grid w-full max-w-md grid-cols-2 gap-x-5 gap-y-7 pb-5 sm:max-w-2xl sm:grid-cols-3 sm:gap-x-7 ${
                  hasTour ? "lg:max-w-none lg:grid-cols-3 lg:gap-x-5 lg:gap-y-6" : `${LG_COLS[n]} lg:max-w-[var(--gmax)] lg:gap-x-6 lg:pb-[3vh]`
                }`}
              >
                {ROOMS.map((r, i) => {
                  const name = t.gallery.rooms[r.key];
                  const count = `${r.photos.length} ${t.gallery.photo}`;
                  return (
                    <li key={r.key} className={`gal-in min-w-0 ${LIFT_MOBILE[i % 2]} sm:translate-y-0 ${hasTour ? "" : LIFT[i % LIFT.length]}`} style={{ animationDelay: `${i * 80}ms` }}>
                      <button
                        type="button"
                        onClick={() => setOpenKey(r.key)}
                        aria-haspopup="dialog"
                        aria-label={`${name}: ${count}. ${t.gallery.open}`}
                        className="group relative block w-full transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
                      >
                        <div className="relative" style={{ rotate: `${TILT[i % TILT.length]}deg` }}>
                          {/* цветная клякса-«тень» за фото */}
                          <div aria-hidden className={`${BLOBS[i % BLOBS.length]} ${ROOM_COLOR[r.key]} absolute -inset-[4%] translate-x-[5%] translate-y-[5%] transition-transform duration-500 group-hover:translate-x-[7%] group-hover:translate-y-[7%]`} />
                          <div className="shape-shadow relative">
                            <div className={`frame ${SHAPES[i % SHAPES.length]} aspect-[3/4] w-full`}>
                              <div className={`frame-in ${SHAPES[i % SHAPES.length]} relative bg-moss`}>
                                <CoverImage p={r.cover} alt="" sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 50vw" />
                              </div>
                            </div>
                          </div>
                          <span aria-hidden className="pebble absolute -top-2 -right-1 bg-white px-2.5 py-1 text-xs font-black whitespace-nowrap text-forest shadow-md">
                            {count}
                          </span>
                        </div>
                        <span
                          className={`relative mx-auto -mt-3 block w-fit max-w-full rounded-full ${ROOM_COLOR[r.key]} px-3 py-1.5 text-center text-[0.8rem] leading-tight font-black text-forest shadow-[0_8px_16px_-10px_rgba(47,90,42,.9)] ring-[3px] ring-white sm:text-sm lg:text-[clamp(0.78rem,1.75vh,0.95rem)]`}
                        >
                          {name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        )}

        {n > 0 && <p className="mx-auto mt-3 w-fit max-w-full rounded-full bg-white/75 px-4 py-1.5 text-center text-sm font-extrabold text-forest/80 lg:mt-[1.5vh]">{t.gallery.hint}</p>}
      </div>

      {openRoom && <RoomViewer room={openRoom} onClose={() => setOpenKey(null)} />}
      <Wave color="#EEE4FC" />
    </section>
  );
}
