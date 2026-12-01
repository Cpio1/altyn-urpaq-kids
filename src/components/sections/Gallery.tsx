"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gallery } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { Leaf, Flower, Bird, Mushroom } from "../decor/Forest";
import { ChevronIcon, CloseIcon } from "../decor/Icons";

type Item = { src: string; small?: string; width: number; focus?: string; alt: string; index: number };

/*
 * Все фото садика портретные (3:4), поэтому ячейки тоже 3:4 —
 * фото не растягиваются и почти не обрезаются (object-cover в той же пропорции).
 * Формы мягкие (.ph-*), чтобы скругления не задевали лица по краям.
 * Лёгкий наклон и «шахматный» сдвиг по вертикали дают живую композицию.
 */
const SHAPES = ["ph-1", "ph-2", "ph-3", "ph-4", "ph-5"];
const TILT = [-2, 1.5, -1, 2, -1.5];
// сдвиг вниз (в % высоты ячейки) для десктопа / планшета и для телефона
const LIFT_DESKTOP = [0, 7, 2, 8, 0];
const LIFT_MOBILE = [0, 7, 0, 7];

/** Сколько колонок (и фото на странице): телефон — 2×2, планшет — 4, десктоп — 5. */
function useColumns() {
  const [cols, setCols] = useState(5);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const on = () => setCols(lg.matches ? 5 : sm.matches ? 4 : 2);
    on();
    lg.addEventListener("change", on);
    sm.addEventListener("change", on);
    return () => {
      lg.removeEventListener("change", on);
      sm.removeEventListener("change", on);
    };
  }, []);
  return cols;
}

export function Gallery() {
  const { t, lang } = useLang();
  const cols = useColumns();

  const items: Item[] = gallery.map((g, i) => ({ src: g.src, small: g.small, width: g.width, focus: g.focus, alt: g.alt[lang], index: i }));

  // телефон: 4 фото (2×2), планшет и десктоп: один ряд
  const perPage = cols === 2 ? 4 : cols;
  const lifts = cols === 2 ? LIFT_MOBILE : LIFT_DESKTOP;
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
            className="mx-auto grid w-full max-w-[46svh] grid-cols-2 gap-3 pb-4 sm:max-w-none sm:grid-cols-4 sm:gap-4 sm:pb-6 lg:max-w-[calc(54svh*3.6)] lg:grid-cols-5 lg:gap-5 lg:pb-7"
            aria-live="polite"
          >
            {visible.map((item, i) => (
              <li
                key={`${start}-${item.index}`}
                className="gal-in min-w-0"
                style={{ translate: `0 ${lifts[i % lifts.length]}%`, animationDelay: `${i * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => show(item.index)}
                  aria-label={item.alt}
                  style={{ rotate: `${TILT[(item.index + i) % TILT.length]}deg` }}
                  className={`group relative block aspect-[3/4] w-full overflow-hidden ${SHAPES[item.index % SHAPES.length]} bg-moss shadow-[0_16px_28px_-18px_rgba(47,90,42,.85)] ring-4 ring-white transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 hover:scale-[1.03] focus-visible:-translate-y-1.5`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(item.src)}
                    srcSet={item.small ? `${asset(item.small)} 600w, ${asset(item.src)} ${item.width}w` : undefined}
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 25vw, 50vw"
                    width={item.width}
                    height={Math.round((item.width * 4) / 3)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={item.focus ? { objectPosition: item.focus } : undefined}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-[7%] mx-auto hidden w-max max-w-[86%] translate-y-2 truncate rounded-full bg-cream/95 px-3 py-1 text-xs font-extrabold text-forest opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:block">
                    {item.alt}
                  </span>
                </button>
              </li>
            ))}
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(items[open].src)}
              alt={items[open].alt}
              decoding="async"
              className="block h-auto max-h-[78svh] w-auto max-w-full rounded-[2rem] bg-moss object-contain ring-4 ring-white/90"
            />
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
