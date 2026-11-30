"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gallery } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { PlaceholderScene, Leaf, Flower, Bird, Mushroom } from "../decor/Forest";
import { ChevronIcon, CloseIcon } from "../decor/Icons";

type Item = { src?: string; alt: string; index: number };

// Раскладки ячеек (формы и позиции) для десктопа и мобильного
const DESKTOP_CELLS = [
  { area: "1 / 1 / 3 / 3", shape: "blob-a" },
  { area: "1 / 3 / 2 / 4", shape: "arch" },
  { area: "1 / 4 / 2 / 5", shape: "rounded-full" },
  { area: "1 / 5 / 2 / 6", shape: "leaf-shape" },
  { area: "2 / 3 / 3 / 4", shape: "leaf-shape-r" },
  { area: "2 / 4 / 3 / 5", shape: "blob-c" },
  { area: "2 / 5 / 3 / 6", shape: "egg" },
];
const MOBILE_CELLS = [
  { area: "1 / 1 / 3 / 2", shape: "blob-a" },
  { area: "1 / 2 / 2 / 3", shape: "rounded-full" },
  { area: "2 / 2 / 3 / 3", shape: "leaf-shape" },
  { area: "3 / 1 / 4 / 3", shape: "blob-d" },
];

function useIsDesktop() {
  const [desk, setDesk] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desk;
}

function Photo({ item, className = "" }: { item: Item; className?: string }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setOk(false);
  }, []);
  if (!item.src || !ok) return <PlaceholderScene index={item.index} className={`h-full w-full ${className}`} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={asset(item.src)} alt={item.alt} loading="lazy" decoding="async" onError={() => setOk(false)} className={`h-full w-full object-cover ${className}`} />
  );
}

export function Gallery() {
  const { t, lang } = useLang();
  const isDesktop = useIsDesktop();
  const usePlaceholders = gallery.length === 0;

  const items: Item[] = usePlaceholders
    ? t.gallery.scenes.slice(0, 7).map((s, i) => ({ alt: `${s} — ${t.gallery.placeholder}`, index: i }))
    : gallery.map((g, i) => ({ src: g.src, alt: g.alt[lang], index: i }));

  const cells = isDesktop ? DESKTOP_CELLS : MOBILE_CELLS;
  const perPage = cells.length;
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const [page, setPage] = useState(0);
  const safePage = Math.min(page, pages - 1);
  // последняя страница «добирается» предыдущими фото, чтобы не было пустых ячеек
  const start = Math.max(0, Math.min(safePage * perPage, items.length - perPage));
  const visible = items.slice(start, start + perPage);

  const [open, setOpen] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  // свайп в лайтбоксе
  const touchX = useRef<number | null>(null);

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

        <Reveal className="relative mt-6 lg:mt-[3vh]">
          <Bird className="arc-fly absolute -top-8 right-[8%] w-9 lg:w-10" />
          <Leaf className="sway absolute -bottom-3 -left-1 z-10 w-5 lg:w-6" />
          <Flower className="sway-alt absolute -right-1 -bottom-4 z-10 w-6" color="#FFD43B" center="#FF9854" />
          <Mushroom className="absolute -bottom-3 left-[40%] z-10 hidden w-8 lg:block" />

          <ul
            className="grid h-[min(104vw,400px)] grid-cols-2 grid-rows-[1fr_1fr_0.9fr] gap-2.5 sm:h-[460px] lg:h-[min(52vh,440px)] lg:grid-cols-5 lg:grid-rows-2 lg:gap-3"
            aria-live="polite"
          >
            {visible.map((item, i) => {
              const cell = cells[i];
              return (
                <li key={`${start}-${i}`} style={{ gridArea: cell.area }} className="min-h-0 min-w-0">
                  <button
                    type="button"
                    onClick={() => show(item.index)}
                    aria-label={item.alt}
                    className={`group relative block h-full w-full overflow-hidden ${cell.shape} bg-moss shadow-[0_14px_26px_-20px_rgba(47,90,42,.8)] ring-4 ring-white transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1 hover:scale-[1.02]`}
                  >
                    <Photo item={item} className="transition-transform duration-700 group-hover:scale-110" />
                    {usePlaceholders && (
                      <span className="absolute inset-x-0 bottom-[12%] mx-auto w-max max-w-[86%] truncate rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-extrabold text-forest lg:text-xs">
                        {t.gallery.scenes[item.index]}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-4 flex flex-col items-center gap-2 lg:mt-[2.4vh]">
          {pages > 1 && (
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setPage((p) => (p - 1 + pages) % pages)} aria-label={t.ui.prev} className="btn-bouncy blob-b flex h-10 w-10 items-center justify-center bg-white text-forest shadow-sm">
                <ChevronIcon dir="left" className="h-5 w-5" />
              </button>
              <div className="flex gap-1.5">
                {Array.from({ length: pages }).map((_, p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    aria-label={`${t.ui.page} ${p + 1}`}
                    aria-current={p === safePage}
                    className={`h-3 rounded-full transition-all duration-500 ${p === safePage ? "w-8 bg-leaf" : "w-3 bg-moss hover:bg-leaf/60"}`}
                  />
                ))}
              </div>
              <button type="button" onClick={() => setPage((p) => (p + 1) % pages)} aria-label={t.ui.more} className="btn-bouncy blob-d flex h-10 w-10 items-center justify-center bg-leaf-dark text-white shadow-sm">
                <ChevronIcon className="h-5 w-5" />
              </button>
            </div>
          )}
          {usePlaceholders && <p className="max-w-lg text-center text-xs font-semibold text-cocoa/60 lg:text-sm">{t.gallery.placeholderNote}</p>}
        </div>
      </div>

      {/* Полноэкранный просмотр */}
      {open !== null &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[open].alt}
          className="lightbox-enter fixed inset-0 z-[60] flex items-center justify-center bg-[#1f2a1a]/85 p-3 backdrop-blur-sm sm:p-8"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <figure key={open} className="lightbox-img relative flex max-h-full w-full max-w-5xl flex-col items-center">
            <div className="blob-f overflow-hidden bg-moss ring-4 ring-white/90" style={{ maxHeight: "78svh" }}>
              {items[open].src ? (
                <Photo item={items[open]} className="max-h-[78svh] w-auto object-contain" />
              ) : (
                <div className="aspect-[4/3] w-[min(88vw,900px,104svh)]">
                  <PlaceholderScene index={items[open].index} className="h-full w-full" />
                </div>
              )}
            </div>
            <figcaption className="mt-3 rounded-full bg-cream px-4 py-1.5 text-center text-sm font-extrabold text-forest">
              {items[open].alt} · {open + 1}/{items.length}
            </figcaption>
          </figure>

          <button ref={closeBtn} type="button" onClick={close} aria-label={t.ui.close} className="btn-bouncy blob-b absolute top-3 right-3 flex h-12 w-12 items-center justify-center bg-cream text-forest sm:top-5 sm:right-5">
            <CloseIcon className="h-6 w-6" />
          </button>
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={t.ui.prev} className="btn-bouncy blob-a absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center bg-sun text-forest sm:top-1/2 sm:bottom-auto sm:left-5 sm:-translate-y-1/2">
                <ChevronIcon dir="left" className="h-6 w-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t.ui.next} className="btn-bouncy blob-c absolute right-4 bottom-4 flex h-12 w-12 items-center justify-center bg-sun text-forest sm:top-1/2 sm:right-5 sm:bottom-auto sm:-translate-y-1/2">
                <ChevronIcon className="h-6 w-6" />
              </button>
            </>
          )}
        </div>,
          document.body,
        )}
      <Wave color="#EEE4FC" />
    </section>
  );
}
